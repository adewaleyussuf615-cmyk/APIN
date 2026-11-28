import { timingSafeEqual } from 'node:crypto';
import type { Core } from '@strapi/strapi';
import contract from '../../../utils/home-contract.json';
declare const strapi: Core.Strapi;
type Row = Record<string, unknown>;
type Media = {path:string;mime:string};
const record=(v:unknown):v is Row=>!!v&&typeof v==='object'&&!Array.isArray(v);
function mediaPath(v:unknown,media:Media[]):string|undefined {
 if(!record(v)||typeof v.url!=='string'||typeof v.mime!=='string'||!/^\/uploads\/[a-zA-Z0-9_.-]+$/.test(v.url))return;
 const url=v.url.replace('/uploads/','/cms-media/');media.push({path:url,mime:v.mime});return url;
}
function homePopulate(shape:Row):Row {const p:Row={};for(const [key,value] of Object.entries(shape)){if(Array.isArray(value))p[key]={populate:homePopulate(value[0] as Row)};if(key==='image'||key.endsWith('Image'))p[key+'Upload']=true;}return p;}
export function project(value:Row,shape:Row,media:Media[]):Row {
 const out:Row={};for(const [key,definition] of Object.entries(shape)){
  if(Array.isArray(definition)){out[key]=Array.isArray(value[key])?(value[key] as unknown[]).filter(record).map(v=>project(v,definition[0] as Row,media)):[];}
  else if (!(key in out)) out[key]=typeof value[key]==='string'?value[key]:'';
  const uploaded=mediaPath(value[key+'Upload'],media);if(uploaded){out[key]=uploaded;const alt=key==='image'?'alt':key.replace(/Image$/,'Alt');out[alt]=value[key+'UploadAltText'];}
 }return out;
}
export default {async index(ctx:{request:{headers:Record<string,string|undefined>};status:number;body:unknown}) {
 const expected=process.env.CMS_READ_TOKEN,supplied=ctx.request.headers.authorization?.match(/^Bearer (.+)$/)?.[1];
 if(!expected||!supplied||Buffer.byteLength(expected)!==Buffer.byteLength(supplied)||!timingSafeEqual(Buffer.from(expected),Buffer.from(supplied))){ctx.status=401;ctx.body={error:'Unauthorized'};return;}
 const pages:unknown[]=[],media:Media[]=[];
 for(let start=0;;start+=100){
  const batch=await strapi.documents('api::website-page.website-page').findMany({status:'published',populate:{contentBlocks:{populate:['upload']},metadata:true},sort:'route:asc',start,limit:100});
  for(const p of batch){if(p.metadata?.approvalStatus!=='approved')continue;
   pages.push({id:p.legacyId||p.id,route:p.route,title:p.title,date:p.date||'',modified:p.updatedAt,source:'',blocks:(p.contentBlocks||[]).map((b:Row)=>{const upload=mediaPath(b.upload,media);return {type:b.type,text:b.text||undefined,src:b.type==='image'&&upload?upload:b.src||undefined,alt:upload?b.uploadAltText:b.alt||undefined,href:b.type==='link'&&upload?upload:b.href||undefined};})});
  }if(batch.length<100)break;
 }
 const homes=await strapi.documents('api::website-home.website-home').findMany({status:'published',populate:{metadata:true,...homePopulate(contract)}});
 const h=homes.find(x=>x.metadata?.approvalStatus==='approved');ctx.body={pages,home:h?project(h as Row,contract,media):null,media};
}};
