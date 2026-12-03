import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
const base="https://sguzman.github.io/math-papers/";
const pubs=JSON.parse(readFileSync("docs/data/publications.json","utf8")).publications;
const expected=readFileSync("docs/index.html","utf8");
const digest=b=>createHash("sha256").update(b).digest("hex");
async function get(path){
 const response=await fetch(new URL(path,base),{cache:"no-store",signal:AbortSignal.timeout(15000)});
 if(!response.ok)throw Error(path+" HTTP "+response.status);
 return Buffer.from(await response.arrayBuffer());
}
for(const path of ["","index.html","publications.html"]){
 let actual;let error;
 for(let attempt=0;attempt<4;attempt++){
   try{actual=await get(path+"?release="+process.env.GITHUB_SHA);if(actual.toString()!==expected)throw Error("HTML mismatch: expected "+digest(expected)+" got "+digest(actual));error=null;break;}catch(e){error=e;if(attempt<3)await new Promise(r=>setTimeout(r,5000));}
 }
 if(error)throw error;
 console.log("Live HTML exact match:",path||"/");
}
for(const p of pubs){const bytes=await get(p.pdf);if(digest(bytes)!==p.sha256)throw Error("PDF hash mismatch: "+p.id);console.log("Live PDF verified:",p.id);}
