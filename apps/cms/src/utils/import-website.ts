import fs from 'node:fs';
import path from 'node:path';
import type { Core } from '@strapi/strapi';
export async function importWebsite(strapi: Core.Strapi){
 const source=path.resolve(process.env.APIN_MIGRATION_FILE||'../web/content/pages.json');
 const pages=JSON.parse(fs.readFileSync(source,'utf8')) as {id:number;route:string;title:string;date:string;source:string;blocks:{type:'heading'|'paragraph'|'quote'|'image'|'link';text?:string;src?:string;alt?:string;href?:string}[]}[];
 let added=0;
 for(const p of pages){
  const existing=await strapi.documents('api::website-page.website-page').findMany({status:'draft',filters:{route:p.route},limit:1});
  if(existing.length)continue;
  await strapi.documents('api::website-page.website-page').create({status:'draft',data:{title:p.title,route:p.route,legacyId:p.id,date:p.date||null,sourceUrl:p.source,metadata:{owner:'Unassigned — APIN review required',approvalStatus:'draft',purpose:'Migrated website content awaiting editorial review'},contentBlocks:p.blocks.map(b=>({type:b.type,text:b.text,src:b.src,alt:b.alt,href:b.href}))}});
  added++;
 }
 const existingHome=await strapi.documents('api::website-home.website-home').findMany({status:'draft',limit:1});
 const homeDefaults=JSON.parse(fs.readFileSync(path.resolve('../web/content/home.json'),'utf8'));
 if(existingHome.length){const current=await strapi.documents('api::website-home.website-home').findOne({documentId:existingHome[0].documentId,status:'draft',populate:'*'});const additions=Object.fromEntries(Object.entries(homeDefaults).filter(([k])=>current && (Reflect.get(current,k)==null || (Array.isArray(Reflect.get(current,k)) && Reflect.get(current,k).length===0))));if(Object.keys(additions).length)await strapi.documents('api::website-home.website-home').update({documentId:existingHome[0].documentId,data:additions});}
 if(!existingHome.length){const home=JSON.parse(fs.readFileSync(path.resolve('../web/content/home.json'),'utf8'));await strapi.documents('api::website-home.website-home').create({status:'draft',data:{...home,metadata:{owner:'Unassigned — APIN review required',approvalStatus:'draft',purpose:'Institutional homepage'}}});}
 strapi.log.info('Website migration: '+added+' new draft pages. Existing records preserved. Nothing published.');
}
