import { getSiteContent } from '@/lib/cms';
export async function GET(_request:Request,{params}:{params:Promise<{name:string}>}) {
 const {name}=await params;
 if(!/^[a-zA-Z0-9_-][a-zA-Z0-9_.-]*$/.test(name)||name.includes('..')||!process.env.CMS_URL)return new Response(null,{status:404});
 const content=await getSiteContent(),asset=content.media?.find(a=>a.path==='/cms-media/'+name);
 const allowed=/^(image\/(jpeg|png|webp|gif|avif)|application\/(pdf|msword|vnd\.openxmlformats-officedocument\.wordprocessingml\.document))$/;
 if(!asset||!allowed.test(asset.mime))return new Response(null,{status:404});
 const upstream=await fetch(new URL('/uploads/'+name,process.env.CMS_URL),{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000)});
 if(!upstream.ok)return new Response(null,{status:404});
 if(Number(upstream.headers.get('content-length'))>25*1024*1024)return new Response(null,{status:413});
 return new Response(upstream.body,{headers:{'Content-Type':asset.mime,'X-Content-Type-Options':'nosniff','Cache-Control':'private, no-store','Content-Disposition':(asset.mime.startsWith('image/')?'inline':'attachment')+'; filename="'+name+'"'}});
}
