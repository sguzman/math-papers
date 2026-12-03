import {readFileSync,writeFileSync} from "node:fs";
function filterCatalogue(){
  const root=document.getElementById("catalogue");
  const cards=Array.from(root.querySelectorAll("article[data-project]"));
  const search=document.getElementById("search"),project=document.getElementById("project"),genre=document.getElementById("genre"),count=document.getElementById("count"),empty=document.getElementById("no-matches");
  if(!search||!project||!genre||!count||!empty)return;
  function filter(){
    const q=search.value.trim().toLowerCase();
    let n=0;
    for(const card of cards){
      const match=(!project.value||card.dataset.project===project.value)&&(!genre.value||card.dataset.genre===genre.value)&&(!q||card.dataset.search.includes(q));
      card.hidden=!match;
      if(match)n++;
    }
    count.textContent=n+" of "+cards.length+" manuscripts";
    empty.hidden=n!==0||cards.length===0;
  }
  search.addEventListener("input",filter);
  project.addEventListener("change",filter);
  genre.addEventListener("change",filter);
  for(const control of [search,project,genre])control.disabled=false;
  filter();
}
function renderSite(template,publications,forthcoming,filterScript){
  const esc=v=>String(v??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  const labels={"research-paper":"Research paper","research-note":"Research note","negative-result":"Negative result","computational-report":"Computational report"};
  const reviews={"unreviewed":"Not independently reviewed","independently-reviewed":"Independently reviewed","peer-reviewed":"Peer reviewed"};
  const deep={"not-assessed":"Not assessed","partial":"Partial","completed":"Completed (stated scope)"};
  const lean={"not-assessed":"Not assessed","none":"No formalization recorded","supporting":"Supporting results","partial":"Partial coverage","full":"Full stated claim coverage"};
  const replay={"not-run":"Not run","historical-pass":"Historical pass","fresh-pass":"Fresh pass","fresh-fail":"Fresh failure","pending":"Pending"};
  const anchor=(name,url,cl="")=>`<a${cl?` class="${cl}"`:""} href="${esc(url)}">${esc(name)}</a>`;
  const item=(k,v)=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`;
  const opt=(v,t)=>`<option value="${esc(v)}">${esc(t)}</option>`;
  const filters=`<label>Search manuscripts<input type="search" id="search" placeholder="Title, author, topic" disabled></label><label>Project<select id="project" disabled>${opt("","All projects")}${[...new Set(publications.map(p=>p.project))].sort().map(p=>opt(p,p)).join("")}</select></label><label>Type<select id="genre" disabled>${opt("","All types")}${Object.entries(labels).map(([k,v])=>opt(k,v)).join("")}</select></label>`;
  const cards=[...publications].sort((a,b)=>Number(!!b.featured)-Number(!!a.featured)||b.release_date.localeCompare(a.release_date)||a.title.localeCompare(b.title)).map(p=>{
    const v=p.verification,search=[p.title,p.abstract,p.project,...p.authors,...(p.keywords||[])].join(" ").toLowerCase();
    const statuses=[`Deep audit: ${deep[v.deep_status]}`,`Lean: ${lean[v.lean_coverage]}`,`Replay: ${replay[v.lean_replay]}`].map(t=>`<span class="verification-label">${esc(t)}</span>`).join("");
    const details=[["Review",reviews[p.review_status]],["Review evidence",p.review_evidence],["Deep verification",v.deep_summary],["Lean coverage and replay",v.lean_summary],["Evidence / verification",p.evidence],["Limitations",p.limitations],["AI assistance",p.ai_disclosure],["Rights",p.rights],["PDF SHA-256",p.sha256]].map(([k,t])=>item(k,t)).join("");
    const evidence=(v.deep_evidence_url?`<dt>Deep audit record</dt><dd>${anchor("View evidence",v.deep_evidence_url)}</dd>`:"")+(v.lean_evidence_url?`<dt>Lean replay evidence</dt><dd>${anchor("View evidence",v.lean_evidence_url)}<p class="quiet">${esc(v.lean_checked_on)} · ${esc(v.lean_source_commit)}</p></dd>`:"");
    return `<article class="paper" id="${esc(p.id)}" data-project="${esc(p.project)}" data-genre="${esc(p.genre)}" data-search="${esc(search)}"><p class="eyebrow">${esc(p.project)} / ${esc(labels[p.genre])}</p><h3>${esc(p.title)}</h3><p class="metadata">${esc(p.authors.join(", "))} · ${esc(p.release_date)} · ${esc(p.version)} · ${esc(reviews[p.review_status])}</p><p class="abstract">${esc(p.abstract)}</p><div class="verification-status">${statuses}</div><div class="links">${anchor("Read PDF",p.pdf,"pdf")}${anchor("Source revision ↗",p.source_url)}</div><details><summary>Evidence, limitations &amp; citation</summary><dl>${details}${evidence}</dl><pre>${esc(p.bibtex)}</pre></details></article>`;
  }).join("\n");
  const stages={prospective:"Prospective manuscript",planned:"Planned manuscript",draft:"Draft in progress"};
  const future=forthcoming.map(p=>`<article class="paper" id="forthcoming-${esc(p.id)}"><p class="eyebrow">${esc(p.project)} / ${esc(stages[p.stage])}${p.readiness==="gated"?" / Verification pending":""}</p><h3>${esc(p.working_title)}</h3><p class="abstract">${esc(p.description)}</p><p class="metadata">Remaining work: ${esc(p.remaining_work)}</p><p class="metadata">Publication intent: ${p.publication_intent==="intended"?"Intended, subject to admission":"Conditional; not committed"}</p>${anchor("Upstream research record ↗",p.source_url)}</article>`).join("\n");
  const countFor=project=>publications.filter(p=>p.project===project).length;
  const values={COUNT:`${publications.length} of ${publications.length} manuscripts`,FILTERS:filters,PAPERS:(cards||'<p class="empty">No manuscripts published yet.</p>')+'<p id="no-matches" class="empty" hidden>No manuscripts match these filters.</p>',FORTHCOMING_COUNT:`${forthcoming.length} prospective works`,FORTHCOMING:future||'<p class="empty">No forthcoming work listed.</p>',FILTER_SCRIPT:filterScript,LEMORA_SUMMARY:`${countFor("Lemora")} published preprints; other source families in preparation.`,ZETRAL_SUMMARY:`${countFor("Zetral")} published preprints from 24 canonical upstream manuscripts.`};
  return template.replace(/@@([A-Z_]+)@@/g,(_,key)=>{if(!(key in values))throw Error("Unknown template token "+key);return values[key];});
}
const template=readFileSync("scripts/site-template.html","utf8");
const pubs=JSON.parse(readFileSync("docs/data/publications.json","utf8")).publications;
const future=JSON.parse(readFileSync("docs/data/forthcoming.json","utf8")).entries;
const html=renderSite(template,pubs,future,"("+filterCatalogue.toString()+")();");
for(const path of ["docs/index.html","docs/publications.html"]){if(process.argv.includes("--check")){if(readFileSync(path,"utf8")!==html)throw Error(path+" out of sync; run node scripts/render-site.mjs");}else writeFileSync(path,html);}
console.log("Static catalogue: "+pubs.length+" publications and "+future.length+" prospective works; "+(process.argv.includes("--check")?"checked":"generated")+".");
