import Image from "next/image";
import Link from "next/link";
import C from "@/lib/config";

export const metadata = { title: "Jaisu's story", description: "Why Jaisu started code:iconic." };

export default function About() {
  const S = C.story, [first, ...rest] = S.paragraphs;
  return (
    <div className="wrap page">
      <h1>Jaisu&rsquo;s <em>story</em></h1>
      <div className="split">
        <Image src={S.banner} alt="The code:iconic group" width={1400} height={1050} sizes="(max-width: 760px) 100vw, 50vw" priority />
        <div><p className="lead">{first}</p>{rest.map(p => <p key={p}>{p}</p>)}</div>
      </div>
      <blockquote>{S.quote}</blockquote>
      <div className="pair">{S.pair.map(([src, alt]) => <Image key={src} src={src} alt={alt} width={800} height={1000} sizes="50vw" />)}</div>
      <p><Link className="btn" href="/events">See events</Link></p>
    </div>
  );
}
