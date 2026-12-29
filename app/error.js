"use client";
export default function Error({ reset }) { return <div className="wrap page narrow"><h1>Something <em>broke</em></h1><p className="lead">We couldn&rsquo;t load this just now.</p><p><button className="btn solid" onClick={reset}>Try again</button></p></div>; }
