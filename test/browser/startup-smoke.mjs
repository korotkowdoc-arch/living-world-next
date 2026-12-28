import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {chromium,webkit} from 'playwright';
const base=resolve('public');
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=createServer(async(req,res)=>{
 try{
  const path=resolve(base,'.'+new URL(req.url,'http://localhost').pathname.replace(/\/$/,'/index.html'));
  if(!path.startsWith(base+'/'))throw Error('bad path');
  const data=await readFile(path);res.writeHead(200,{'content-type':mime[extname(path)]||'application/octet-stream'});res.end(data);
 }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port;
try{
 for(const engine of [chromium,webkit]){
  const browser=await engine.launch({headless:true});
  try{
   const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
   const page=await context.newPage();
   await page.goto(url);
   await page.getByPlaceholder('Email',{exact:true}).waitFor();
   assert.equal(await page.locator('#startupPanel').count(),0);
   await page.evaluate(()=>localStorage.setItem('test-preserve','value'));
   await page.route('**/app.js?*',route=>route.abort());
   const hash='#world=10000000-0000-4000-8000-000000000001&scene=30000000-0000-4000-8000-000000000001';
   await page.goto(url+'/?startup_test=blocked'+hash);
   await page.getByText('Не удалось запустить приложение',{exact:false}).waitFor();
   assert.equal(await page.locator('#startupPanel').isVisible(),true);
   await page.unroute('**/app.js?*');
   await page.getByRole('button',{name:'Обновить файлы приложения'}).click();
   await page.waitForURL(u=>u.searchParams.has('lw_reload')&&u.hash===hash);
   await page.getByPlaceholder('Email',{exact:true}).waitFor();
   assert.equal(await page.evaluate(()=>localStorage.getItem('test-preserve')),'value');
   await context.close();
   console.log(engine.name()+': startup, module failure, recovery, local data and scene hash preserved');
  }finally{await browser.close();}
 }
}finally{await new Promise(r=>server.close(r));}
