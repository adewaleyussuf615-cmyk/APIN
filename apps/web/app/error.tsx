'use client';
export default function ContentError({reset}:{reset:()=>void}) {
 return <main id="main-content" style={{maxWidth:760,margin:'80px auto',padding:24}}><h1>This page is temporarily unavailable</h1><p>Please try again shortly.</p><button className="pill" onClick={reset}>Try again</button></main>;
}
