#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
out="$root/build/editorial"
mkdir -p "$out"
failed=0
while IFS=$'\t' read -r id repo commit path blob; do
  set +e
  bash "$root/scripts/build-one-editorial-pdf.sh" "$id" "$repo" "$commit" "$path" "$blob"
  status=$?
  set -e
  if (( status != 0 )); then
    echo "FAIL $id ($status)" >&2
    failed=1
  else
    echo "PASS $id"
  fi
done < <(node -e 'for(const p of require(process.argv[1])) console.log([p.id,p.repository,p.commit,p.path,p.blob].join("\t"))' "$root/intake/editorial-build-pins.json")
exit "$failed"
