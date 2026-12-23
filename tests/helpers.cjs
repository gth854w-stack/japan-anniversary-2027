const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
async function start(){
 const server=http.createServer((req,res)=>{const pathname=new URL(req.url,'http://localhost').pathname.replace(/^\/japan-anniversary-2027(?=\/)/,'');const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end();}fs.readFile(file,(error,data)=>{res.writeHead(error?404:200,{'Content-Type':({'.html':'text/html','.js':'text/javascript','.css':'text/css','.md':'text/plain'})[path.extname(file)]||'text/plain'});res.end(error?'Not found':data);});});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_PATH||(['/usr/bin/chromium','/usr/bin/chromium-browser'].find(file=>fs.existsSync(file))),args:['--no-sandbox']});}
 catch(error){server.close();throw error;}
 const origin=`http://127.0.0.1:${server.address().port}`;
 const context=await browser.newContext({permissions:['clipboard-read','clipboard-write']});context.setDefaultTimeout(10000);context.setDefaultNavigationTimeout(10000);
 const errors=[],external=[];
 context.on('page',page=>page.on('pageerror',error=>errors.push(error.message)));
 await context.route('**/*',route=>{if(route.request().url().startsWith(origin+'/'))return route.continue();external.push(route.request().url());return route.abort();});
 await context.addInitScript(()=>document.addEventListener('DOMContentLoaded',()=>{const style=document.createElement('style');style.textContent='html{scroll-behavior:auto!important}';document.head.append(style);}));
 return {browser,context,origin,errors,external,close:async()=>{await browser.close();server.close();}};
}
async function layout(page){return page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,blank:[...document.querySelectorAll('[data-t],[data-copy],h1,h2,h3,dd,.status')].some(node=>!node.textContent.trim())}));}
async function capture(page,name){if(!process.env.SCREENSHOT_DIR)return;const dir=path.resolve(process.env.SCREENSHOT_DIR);if(dir===root||dir.startsWith(root+path.sep))throw Error('Screenshots must be outside the public checkout');fs.mkdirSync(dir,{recursive:true});await page.screenshot({path:path.join(dir,name+'.png'),fullPage:true});}
module.exports={root,start,layout,capture};
