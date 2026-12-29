import Image from "next/image";
import C from "@/lib/config";
import { whatsapp, phoneDigits } from "@/lib/links";

export const metadata = { title: "Contact", description: "Get in touch with code:iconic." };

export default function Contact() {
  const p = phoneDigits(C.phone);
  return (
    <div className="wrap page">
      <h1>Say <em>hello</em></h1>
      <p className="lead">{C.contactNote}</p>
      <div className="split">
        <div className="card">
          <h2>{C.contactName}</h2>
          <dl>
            <dt>Email</dt><dd><a href={`mailto:${C.email}`}>{C.email}</a></dd>
            <dt>Phone</dt><dd><a href={`tel:+${p}`}>+91 {p.slice(2, 7)} {p.slice(7)}</a></dd>
            <dt>Instagram</dt><dd><a href={C.instagram}>{C.instagramHandle}</a></dd>
          </dl>
          <p><a className="btn solid" href={whatsapp(C.phone, "Hi code:iconic, I'd love to know more.")}>Message on WhatsApp</a></p>
        </div>
        <Image src="/images/archive/trio.webp" alt="Friends at a code:iconic event" width={1400} height={1050} sizes="(max-width: 760px) 100vw, 50vw" />
      </div>
    </div>
  );
}
