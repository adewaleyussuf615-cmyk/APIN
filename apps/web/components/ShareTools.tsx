'use client';
import { useState } from 'react';
export function ShareTools({title,compact=false}:{title:string;compact?:boolean}){
 const [copied,setCopied]=useState(false),[error,setError]=useState(false);
 async function copy(){try{await navigator.clipboard.writeText(window.location.href);setCopied(true);setError(false);}catch{setError(true);}}
 return <div className={compact?'share-tools compact':'share-tools'}>{!compact&&<span>Share page</span>}<button onClick={copy} aria-label={copied?'Page link copied':'Copy page link'} title="Copy page link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="m9 15 6-6M8 16l-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 1 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/></svg></button><button onClick={()=>{window.location.href='mailto:?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(window.location.href);}} aria-label="Share page by email" title="Share by email"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="1"/><path d="m2 5 10 8L22 5"/></svg></button><span className="share-status" role="status">{copied?'Link copied':error?'Copy the address from your browser.':''}</span></div>;
}
