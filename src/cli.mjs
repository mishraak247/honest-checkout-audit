#!/usr/bin/env node
import {readFileSync} from "node:fs";
import {auditReport,certificateDraft,reportMarkdown} from "./core.mjs";
const [file,mode]=process.argv.slice(2);
if(!file){console.error("usage: honest-checkout-audit <audit.json> [--certificate]");process.exit(2);}
const audit=JSON.parse(readFileSync(file,"utf8"));
console.log(mode==="--certificate"?certificateDraft(audit).text:reportMarkdown(audit));
process.exit(auditReport(audit).certifiable?0:1);
