export const PATTERNS = [
  {
    "id": "false-urgency",
    "name": "False urgency",
    "hi": "झूठी तात्कालिकता",
    "mr": "खोटी घाई",
    "severity": "high",
    "test": "Is every countdown, stock count and popularity claim backed by a real, current value?",
    "evidence": "Screenshot the claim plus the inventory/offer record that proves it, with date."
  },
  {
    "id": "basket-sneaking",
    "name": "Basket sneaking",
    "hi": "टोकरी में छिपा जोड़",
    "mr": "टोपलीत लपवलेली भर",
    "severity": "critical",
    "test": "Is anything added to the cart (item, donation, paid add-on) without the user's explicit consent?",
    "evidence": "Screen recording of add-to-cart to checkout showing only chosen items."
  },
  {
    "id": "confirm-shaming",
    "name": "Confirm shaming",
    "hi": "शर्मिंदा करके हाँ करवाना",
    "mr": "लाज वाटायला लावून होकार",
    "severity": "medium",
    "test": "Does any decline option use shame, fear or guilt wording instead of a neutral 'No thanks'?",
    "evidence": "Screenshot every decline/close label in signup, offers and cancellation."
  },
  {
    "id": "forced-action",
    "name": "Forced action",
    "hi": "ज़बरदस्ती कार्रवाई",
    "mr": "जबरदस्ती कृती",
    "severity": "high",
    "test": "Must the user buy, subscribe or share extra data to complete the action they came for?",
    "evidence": "Flow recording showing the original task completes with no forced extra step."
  },
  {
    "id": "subscription-trap",
    "name": "Subscription trap",
    "hi": "सदस्यता का जाल",
    "mr": "सदस्यत्वाचा सापळा",
    "severity": "critical",
    "test": "Can a user cancel in as few steps as subscribing, with renewal price and date shown before payment?",
    "evidence": "Step count for subscribe vs cancel, plus renewal-terms screenshot."
  },
  {
    "id": "interface-interference",
    "name": "Interface interference",
    "hi": "इंटरफ़ेस में हस्तक्षेप",
    "mr": "इंटरफेसमध्ये अडथळा",
    "severity": "high",
    "test": "Are choices presented with equal prominence, or is one hidden, greyed or pre-selected to steer users?",
    "evidence": "Screenshots of consent, cookie and plan-choice screens at mobile and desktop sizes."
  },
  {
    "id": "bait-and-switch",
    "name": "Bait and switch",
    "hi": "दिखाया कुछ, दिया कुछ",
    "mr": "दाखवले एक, दिले दुसरे",
    "severity": "critical",
    "test": "Does the delivered product, price or outcome match what was advertised at the point of decision?",
    "evidence": "Advertised offer capture next to the checkout/delivery record for the same item."
  },
  {
    "id": "drip-pricing",
    "name": "Drip pricing",
    "hi": "टुकड़ों में कीमत",
    "mr": "तुकड्यांत किंमत",
    "severity": "critical",
    "test": "Is the full payable price (taxes, fees, delivery) visible before checkout begins?",
    "evidence": "Price on product page vs final payable, itemised, for a sample basket."
  },
  {
    "id": "disguised-advertisement",
    "name": "Disguised advertisement",
    "hi": "छिपा विज्ञापन",
    "mr": "लपलेली जाहिरात",
    "severity": "medium",
    "test": "Is every ad or sponsored listing labelled as advertising where users see it?",
    "evidence": "Screenshots of search results and recommendations showing ad labels."
  },
  {
    "id": "nagging",
    "name": "Nagging",
    "hi": "बार-बार परेशान करना",
    "mr": "वारंवार त्रास देणे",
    "severity": "low",
    "test": "After a user declines a prompt, does it stay away instead of reappearing repeatedly?",
    "evidence": "Record decline, then revisit the flow and note whether the prompt returns."
  },
  {
    "id": "trick-question",
    "name": "Trick question",
    "hi": "उलझाने वाला सवाल",
    "mr": "गोंधळात टाकणारा प्रश्न",
    "severity": "high",
    "test": "Can a first-time user correctly say what ticking or unticking each box will do?",
    "evidence": "Label text of every checkbox/radio, read aloud test with one fresh user."
  },
  {
    "id": "saas-billing",
    "name": "SaaS billing",
    "hi": "SaaS बिलिंग जाल",
    "mr": "SaaS बिलिंग सापळा",
    "severity": "high",
    "test": "Are trial-to-paid conversion, auto-renewal and refund terms stated before card details are taken?",
    "evidence": "Checkout screenshot showing trial end, renewal amount and refund terms."
  },
  {
    "id": "rogue-malware",
    "name": "Rogue malware",
    "hi": "धोखेबाज़ मैलवेयर",
    "mr": "फसवे मालवेअर",
    "severity": "critical",
    "test": "Does any download or prompt imitate a system warning or install something the user did not ask for?",
    "evidence": "Inventory of every download/prompt the platform triggers, with purpose."
  }
];
export const STATUSES = ["pass","fail","na","unchecked"];
const SEV = {critical:4,high:3,medium:2,low:1};
export function auditReport(audit){
  const answers = audit.answers || {};
  const rows = PATTERNS.map(p=>{
    const a = answers[p.id] || {};
    const status = STATUSES.includes(a.status) ? a.status : "unchecked";
    const evidence = (a.evidence||"").trim();
    const blockers = [];
    if(status==="fail") blockers.push("pattern present — fix before certifying");
    if(status==="unchecked") blockers.push("not checked");
    if((status==="pass"||status==="na") && !evidence) blockers.push("no evidence recorded");
    return {...p,status,evidence,note:(a.note||"").trim(),blockers};
  });
  const checked = rows.filter(r=>r.status!=="unchecked").length;
  const blockers = rows.flatMap(r=>r.blockers.map(b=>({id:r.id,name:r.name,severity:r.severity,reason:b})))
    .sort((x,y)=>SEV[y.severity]-SEV[x.severity]);
  const meta = audit.meta || {};
  for(const k of ["entity","scope","auditor","date"]) if(!String(meta[k]||"").trim())
    blockers.unshift({id:"meta",name:"Audit record",severity:"critical",reason:"missing "+k});
  return {rows,checked,total:PATTERNS.length,completeness:checked/PATTERNS.length,
    blockers,certifiable:blockers.length===0,meta};
}
const esc = s => String(s).replace(/\|/g,"\\|").replace(/\n/g," ");
export function certificateDraft(audit){
  const r = auditReport(audit);
  if(!r.certifiable) return {ok:false,blockers:r.blockers,
    text:"CERTIFICATE REFUSED — no evidence, no certificate.\n"+r.blockers.map(b=>"- ["+b.severity+"] "+b.name+": "+b.reason).join("\n")};
  const m=r.meta;
  return {ok:true,blockers:[],text:[
    "# Dark Pattern Self-Audit Certificate (draft)",
    "",
    m.entity+" certifies that a self-audit of "+m.scope+" was conducted on "+m.date+
    " by "+m.auditor+" against the Guidelines for Prevention and Regulation of Dark Patterns, 2023 (CCPA), covering all 13 specified dark patterns.",
    "",
    "Result: no specified dark pattern was found in the audited scope on the audit date. Evidence for each pattern is recorded in the accompanying audit report.",
    "",
    "This is a draft generated from the audit record. Review it, confirm the scope and signatory, and display it prominently as required. It is not legal advice.",
    "",
    "Signed: ______________________  Date: "+m.date].join("\n")};
}
export function reportMarkdown(audit){
  const r=auditReport(audit), m=r.meta;
  const lines=["# Dark Pattern Self-Audit Report","",
    "- Entity: "+(m.entity||"(missing)"),"- Scope: "+(m.scope||"(missing)"),
    "- Auditor: "+(m.auditor||"(missing)"),"- Date: "+(m.date||"(missing)"),
    "- Standard: CCPA Guidelines for Prevention and Regulation of Dark Patterns, 2023 (13 patterns)",
    "- Checked: "+r.checked+"/"+r.total+" · Certifiable: "+(r.certifiable?"yes":"no"),"",
    "| Pattern | Severity | Status | Evidence |","|---|---|---|---|",
    ...r.rows.map(x=>"| "+esc(x.name)+" | "+x.severity+" | "+x.status+" | "+esc(x.evidence||"—")+" |"),""];
  if(r.blockers.length) lines.push("## Blockers","",...r.blockers.map(b=>"- ["+b.severity+"] "+b.name+": "+b.reason),"");
  return lines.join("\n");
}
