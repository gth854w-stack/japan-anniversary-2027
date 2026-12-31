// Public-surface checks. All negative fixtures below are constructed synthetic data.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {root}=require('./helpers.cjs');
function violations(text){
 const rules=[];
 if(/(?:ghp_|github_pat_|AIza|-----BEGIN [A-Z ]*PRIVATE KEY-----)/.test(text))rules.push('credential');
 if(/[?&](?:access_token|api_key|reservation_id|confirmation_code|payment_id)=[^&\s"'<>]+/i.test(text))rules.push('sensitive URL');
 if(/["'](?:reservationReference|confirmationCode|paymentIdentifier|travelerName|arrivalTime|amountPaid)["']\s*:\s*["'][^"']+["']/i.test(text))rules.push('populated private field');
 const prose=text.replace(/https?:\/\/[^\s"'<>\]]+/g,'').replace(/\b\d{4}-\d{2}-\d{2}\b/g,'').replace(/\b\d+\.\d+\b/g,'');
 if(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(prose))rules.push('email');
 if(/\b\d{13,19}\b/.test(prose))rules.push('long identifier');
 if(/\+\d[\d ()-]{8,}\d/.test(prose))rules.push('phone');
 return rules;
}
function scan(){
 const files=fs.readdirSync(root).filter(name=>/\.(?:html|js|css|md)$/.test(name));
 for(const name of fs.readdirSync(path.join(root,'docs')))if(name.endsWith('.md'))files.push('docs/'+name);
 for(const name of files)assert.deepEqual(violations(fs.readFileSync(path.join(root,name),'utf8')),[],`Public-data boundary violation in ${name}`);
 const field='reservation'+'Reference';assert.ok(violations(JSON.stringify({[field]:'SYNTHETIC_ONLY'})).length);
 assert.ok(violations('synthetic'+'@'+'example.test').length);
 assert.ok(violations(Array(16).fill('4').join('')).length);
 assert.ok(violations('https://example.test/?'+'access_'+'token=synthetic').length);
 assert.deepEqual(violations('Historical reference ¥759,000; review 2026-12-06; source https://example.test/20261206123456'),[]);
 // No private booking attachment or receipt enters the site; the checklist JSON import/export contains generic whitelisted task IDs only.
 for(const name of fs.readdirSync(root))assert.doesNotMatch(name,/\.(?:pdf|eml|ics|csv|xlsx)$/i);
 return files.length;
}
module.exports={scan};
if(require.main===module)console.log(`Public surface privacy checks passed for ${scan()} files; synthetic rejection cases passed.`);
