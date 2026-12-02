import {readFileSync,existsSync} from "node:fs";
import {resolve,relative} from "node:path";
import {createHash} from "node:crypto";
const root=resolve("docs"), data=JSON.parse(readFileSync(resolve(root,"data/publications.json"),"utf8"));
const errors=[], ids=new Set(), paths=new Set();
const check=(condition,message)=>{if(!condition)errors.push(message);};
check(data.schema_version===1&&Array.isArray(data.publications),"Invalid catalogue schema");
const fields=["id","title","project","genre","release_date","version","abstract","review_status","review_evidence","evidence","limitations","ai_disclosure","rights","source_url","pdf","sha256","bibtex"];
const genres=["research-paper","research-note","negative-result","computational-report"],reviews=["unreviewed","independently-reviewed","peer-reviewed"];
for(const p of data.publications||[]){const label=p.id||"(missing id)";for(const k of fields)check(typeof p[k]==="string"&&p[k].trim(),label+": missing "+k);
check(typeof p.id==="string"&&/^[a-z0-9-]+$/.test(p.id)&&!ids.has(p.id),label+": invalid or duplicate id");ids.add(p.id);
check(Array.isArray(p.authors)&&p.authors.length>0&&p.authors.every(a=>typeof a==="string"&&a.trim()),label+": invalid authors");
check(genres.includes(p.genre)&&reviews.includes(p.review_status),label+": invalid genre/review status");
check(/^\d{4}-\d{2}-\d{2}$/.test(p.release_date)&&!Number.isNaN(Date.parse(p.release_date))&&new Date(p.release_date).toISOString().slice(0,10)===p.release_date,label+": invalid release date");
check(/^https:\/\/github\.com\/[^/]+\/[^/]+\/(blob|tree|commit)\/[a-f0-9]{40}(\/.*)?$/.test(p.source_url),label+": source URL must pin full commit");
check(/^[a-f0-9]{64}$/.test(p.sha256),label+": invalid SHA-256");
if(typeof p.pdf==="string"&&/^papers\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9.-]+\.pdf$/.test(p.pdf)&&!p.pdf.includes("..")){const file=resolve(root,p.pdf);check(!paths.has(p.pdf),label+": duplicate PDF path");paths.add(p.pdf);if(existsSync(file)){const bytes=readFileSync(file);check(bytes.subarray(0,5).toString()==="%PDF-",label+": not a PDF");check(createHash("sha256").update(bytes).digest("hex")===p.sha256,label+": PDF hash mismatch");}else errors.push(label+": missing PDF");}else errors.push(label+": invalid PDF path");
}
const intake=JSON.parse(readFileSync("intake/candidates.json","utf8"));const seen=new Set();check(intake.schema_version===1&&Array.isArray(intake.entries),"Invalid intake schema");for(const c of intake.entries||[]){check(typeof c.id==="string"&&!seen.has(c.id),"Duplicate/invalid candidate id: "+c.id);seen.add(c.id);check(["candidate","ready","published","deferred","excluded","superseded"].includes(c.disposition)&&typeof c.reason==="string"&&c.reason.trim(),"Invalid candidate disposition: "+c.id);check(Array.isArray(c.snapshots)&&c.snapshots.length>0&&c.snapshots.every(s=>/^[a-f0-9]{40}$/.test(s.commit)&&/^[a-f0-9]{40}$/.test(s.source_blob)),"Invalid source pin: "+c.id);}
if(errors.length){console.error(errors.join("\n"));process.exitCode=1;}else console.log("Validated "+data.publications.length+" published records and "+intake.entries.length+" candidate records (structural checks only).");
