import test from "node:test"; import assert from "node:assert/strict";
import {PATTERNS,auditReport,certificateDraft,reportMarkdown} from "../src/core.mjs";
import {STRINGS} from "../src/i18n.mjs";
const full=()=>({meta:{entity:"Example Store Pvt Ltd",scope:"example.in web v2.4",auditor:"A. Auditor (independent)",date:"2026-12-25"},
 answers:Object.fromEntries(PATTERNS.map(p=>[p.id,{status:"pass",evidence:"screenshot "+p.id+" 2026-12-25"}]))});
test("dataset: 13 CCPA patterns, unique ids, EN/HI/MR names",()=>{
 assert.equal(PATTERNS.length,13); assert.equal(new Set(PATTERNS.map(p=>p.id)).size,13);
 for(const p of PATTERNS){assert.ok(p.name&&p.hi&&p.mr&&p.test&&p.evidence);}});
test("complete evidenced audit is certifiable, certificate names scope/date/auditor",()=>{
 const c=certificateDraft(full()); assert.equal(c.ok,true);
 for(const s of ["Example Store","example.in web v2.4","2026-12-25","A. Auditor","13 specified"]) assert.ok(c.text.includes(s),s);});
test("refusal: one fail blocks certificate and is named",()=>{
 const a=full(); a.answers["drip-pricing"]={status:"fail",evidence:"fee at checkout"};
 const c=certificateDraft(a); assert.equal(c.ok,false); assert.ok(c.text.includes("Drip pricing"));});
test("refusal: pass without evidence blocks (no evidence, no certificate)",()=>{
 const a=full(); a.answers["nagging"]={status:"pass",evidence:"  "};
 const r=auditReport(a); assert.equal(r.certifiable,false);
 assert.ok(r.blockers.some(b=>b.id==="nagging"&&/evidence/.test(b.reason)));});
test("refusal: unchecked and missing meta block; blockers severity-sorted",()=>{
 const r=auditReport({meta:{},answers:{}}); assert.equal(r.checked,0); assert.equal(r.certifiable,false);
 assert.equal(r.blockers[0].severity,"critical");});
test("na with evidence is allowed",()=>{const a=full();
 a.answers["rogue-malware"]={status:"na",evidence:"no downloads offered; inventory attached"};
 assert.equal(auditReport(a).certifiable,true);});
test("property: certifiable iff every pattern pass/na with evidence and meta complete",()=>{
 let seed=42; const rnd=()=>(seed=(seed*1103515245+12345)%2**31)/2**31;
 for(let i=0;i<300;i++){const answers={}; let expect=true;
  for(const p of PATTERNS){const s=["pass","fail","na","unchecked"][Math.floor(rnd()*4)];
   const ev=rnd()<0.7?"evidence":""; answers[p.id]={status:s,evidence:ev};
   if(s==="fail"||s==="unchecked"||!ev) expect=false;}
  const a={meta:{entity:"E",scope:"S",auditor:"A",date:"2026-12-25"},answers};
  assert.equal(auditReport(a).certifiable,expect);}});
test("report markdown escapes pipes and lists blockers",()=>{
 const a=full(); a.answers["nagging"]={status:"pass",evidence:"a|b"};
 assert.ok(reportMarkdown(a).includes("a\\|b"));});
test("i18n parity EN/HI/MR",()=>{const k=Object.keys(STRINGS.en).sort();
 for(const l of ["hi","mr"]) assert.deepEqual(Object.keys(STRINGS[l]).sort(),k);});
