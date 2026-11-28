import 'server-only';
import { cache } from 'react';
import { pages as snapshot, type ContentPage } from './content';
import homeSnapshot from '@/content/home.json';
export type HomeContent = typeof homeSnapshot;
export const getSiteContent = cache(async ():Promise<{pages:ContentPage[];home:HomeContent|null;media?:{path:string;mime:string}[]}> => {
 if(process.env.APIN_CONTENT_SOURCE!=='cms') return {pages:snapshot,home:homeSnapshot};
 const base=process.env.CMS_URL,token=process.env.CMS_READ_TOKEN;
 if(!base||!token)throw new Error('CMS mode requires CMS_URL and CMS_READ_TOKEN.');
 const response=await fetch(new URL('/api/site-content',base),{headers:{Authorization:'Bearer '+token},cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(!response.ok)throw new Error('CMS content unavailable ('+response.status+').');
 const data=await response.json();
 if(!data || !Array.isArray(data.pages))throw new Error('Invalid CMS content response.');
 // Never fall back to the old snapshot in CMS mode: unpublished content must stay unpublished.
 return data;
});
