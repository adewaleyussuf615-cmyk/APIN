import { timingSafeEqual } from 'node:crypto';
import type { Core } from '@strapi/strapi';
declare const strapi: Core.Strapi;
export default {
 async index(ctx: { request: { headers: Record<string,string|undefined> }; status: number; body: unknown }) {
  const expected=process.env.CMS_READ_TOKEN;
  const supplied=ctx.request.headers.authorization?.replace(/^Bearer /,'');
  if(!expected || !supplied || Buffer.byteLength(expected)!==Buffer.byteLength(supplied) || !timingSafeEqual(Buffer.from(expected),Buffer.from(supplied))){ctx.status=401;ctx.body={error:'Unauthorized'};return;}
  const pages: unknown[]=[];
  for(let start=0;;start+=100){
   const batch=await strapi.documents('api::website-page.website-page').findMany({status:'published',populate:['contentBlocks','metadata'],sort:'route:asc',start,limit:100});
   for(const p of batch){if(p.metadata?.approvalStatus!=='approved')continue;pages.push({id:p.legacyId||p.id,route:p.route,title:p.title,date:p.date||'',modified:p.updatedAt,source:'',blocks:(p.contentBlocks||[]).map((b:Record<string,unknown>)=>({type:b.type,text:b.text||undefined,src:b.src||undefined,alt:b.alt||undefined,href:b.href||undefined}))});}
   if(batch.length<100)break;
  }
  const homes=await strapi.documents('api::website-home.website-home').findMany({status:'published',populate:['metadata']});
  const h=homes.find(x=>x.metadata?.approvalStatus==='approved');
  ctx.body={pages,home:h?{heroLineOne:h.heroLineOne,heroLineTwo:h.heroLineTwo,heroIntro:h.heroIntro,aboutIntro:h.aboutIntro,heroCaption:h.heroCaption}:null};
 }
};
