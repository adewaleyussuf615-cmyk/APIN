const assert=require('node:assert/strict'),http=require('node:http'),{spawn}=require('node:child_process'),fs=require('node:fs'),path=require('node:path');
const root=process.env.APIN_TEST_ROOT||path.resolve(__dirname,'../../..');
const home=require(root+'/apps/web/content/home.json');
let published=true,child;
const server=http.createServer((req,res)=>{
 if(req.url==='/api/site-content'){
  if(req.headers.authorization!=='Bearer integration-test-only'){res.writeHead(401);return res.end();}
  res.setHeader('Content-Type','application/json');return res.end(JSON.stringify({home,pages:published?[{id:999,route:'/test-cms-delivery',title:'CMS delivery verification',date:'',modified:'',source:'',blocks:[{type:'paragraph',text:'Fresh published test content.'},{type:'image',src:'/cms-media/test.webp',alt:'APIN test logo'}]}]:[],media:published?[{path:'/cms-media/test.webp',mime:'image/webp'},{path:'/cms-media/unsafe.svg',mime:'image/svg+xml'}]:[]}));
 }
 if(req.url==='/uploads/test.webp'){res.setHeader('Content-Type','image/webp');return res.end(fs.readFileSync(root+'/apps/web/public/assets/official/logo.webp'));}
 res.writeHead(404);res.end();
});
async function main(){
 await new Promise(r=>server.listen(1338,'127.0.0.1',r));
 child=spawn(process.execPath,[require.resolve('next/dist/bin/next',{paths:[root+'/apps/web']}),'start','-p','3001','-H','127.0.0.1'],{cwd:root+'/apps/web',env:{...process.env,APIN_CONTENT_SOURCE:'cms',CMS_URL:'http://127.0.0.1:1338',CMS_READ_TOKEN:'integration-test-only'},stdio:['ignore','pipe','pipe'],windowsHide:true});
 let logs='';child.stdout.on('data',b=>logs+=b);child.stderr.on('data',b=>logs+=b);
 try{
  for(let i=0;i<60;i++){try{const r=await fetch('http://127.0.0.1:3001/');if(r.ok)break;}catch{}if(i===59)throw new Error('Preview did not start: '+logs);await new Promise(r=>setTimeout(r,500));}
  let r=await fetch('http://127.0.0.1:3001/test-cms-delivery');assert.equal(r.status,200);assert((await r.text()).includes('Fresh published test content.'));
  r=await fetch('http://127.0.0.1:3001/cms-media/test.webp');assert.equal(r.status,200);assert.equal(r.headers.get('content-type'),'image/webp');assert.equal(r.headers.get('cache-control'),'private, no-store');assert((await r.arrayBuffer()).byteLength>0);
  for(const route of ['/cms-media/unknown.webp','/cms-media/unsafe.svg'])assert.equal((await fetch('http://127.0.0.1:3001'+route)).status,404);
  published=false;
  assert.equal((await fetch('http://127.0.0.1:3001/test-cms-delivery')).status,404);
  assert.equal((await fetch('http://127.0.0.1:3001/cms-media/test.webp')).status,404);
  assert.equal((await fetch('http://127.0.0.1:3001/about/our-story')).status,404);
  console.log('PASS: CMS page delivery, approved image streaming, unsafe/unknown media blocked, immediate withdrawal, no snapshot fallback.');
 }finally{child.kill();await new Promise(r=>server.close(r));}
}
main().catch(e=>{console.error(e);process.exitCode=1;server.close();child?.kill();});
