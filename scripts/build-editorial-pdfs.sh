#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
out="$root/build/editorial"
mkdir -p "$out"
node -e 'for(const p of require(process.argv[1])) console.log([p.id,p.repository,p.commit,p.path,p.blob].join("\t"))' "$root/intake/editorial-build-pins.json" |
while IFS=$'\t' read -r id repo commit path blob; do
  [[ "$id" =~ ^[a-z0-9-]+$ && "$repo" =~ ^sguzman/(zetral|integrax|lemora)$ && "$commit" =~ ^[0-9a-f]{40}$ && "$blob" =~ ^[0-9a-f]{40}$ && "$path" =~ ^[a-zA-Z0-9/_-]+\.tex$ ]]
  dir="$out/$id"
  mkdir -p "$dir"
  curl --fail --silent --show-error --location --retry 2 --max-time 90 "https://raw.githubusercontent.com/$repo/$commit/$path" -o "$dir/manuscript.tex"
  test "$(git hash-object "$dir/manuscript.tex")" = "$blob"
  printf '%s\n' "$repo $commit $path $blob" > "$dir/source.txt"
  (
    cd "$dir"
    export SOURCE_DATE_EPOCH=1796169600
    export FORCE_SOURCE_DATE=1
    pdflatex -no-shell-escape -halt-on-error -interaction=nonstopmode manuscript.tex > pass1.log
    pdflatex -no-shell-escape -halt-on-error -interaction=nonstopmode manuscript.tex > pass2.log
    if grep -E 'undefined references|Citation .* undefined|Reference .* undefined|Overfull \\hbox|Overfull \\vbox' manuscript.log; then
      echo "Editorial layout/reference gate failed for $id" >&2
      exit 1
    fi
    sha256sum manuscript.tex manuscript.pdf > SHA256SUMS
    pdfinfo manuscript.pdf > pdfinfo.txt
    pdftotext -layout manuscript.pdf manuscript.txt
    pdftoppm -r 100 -png manuscript.pdf page
    pdflatex --version > toolchain.txt
    cat source.txt SHA256SUMS pdfinfo.txt
  )
done
