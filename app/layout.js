import { Anton, Figtree, Fraunces } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import C from "@/lib/config";
import Nav from "@/components/Nav";
import StickyJoin from "@/components/StickyJoin";
import { whatsapp } from "@/lib/links";
import "./globals.css";

const brand = Anton({ subsets: ["latin"], weight: "400", variable: "--font-brand" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });
const display = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["SOFT"], variable: "--font-display" });

export const metadata = {
  metadataBase: new URL(C.siteUrl),
  title: "CODE:ICONIC",
  description: "A free women's social club in Chennai, Erode, Hyderabad and Salem. Crochet, journaling, picnics, brunch, vision boards, Galentine's and book club.",
  openGraph: { type: "website", title: "CODE:ICONIC", siteName: "CODE:ICONIC", images: "/images/logo/logo-og.png" }
};
export const viewport = { themeColor: "#4A0B0C" };

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${brand.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-header">
          <Link className="logo" href="/" aria-label="code:iconic home"><Image src="/images/logo/logo.webp" alt="" width={48} height={33} priority /></Link>
          <Nav />
          <Link className="btn solid" href="/join">Join free</Link>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="wrap foot">
            <div><span className="foot-logo"><Image src="/images/logo/logo.webp" alt="code:iconic" width={160} height={110} /></span><p className="lead">{C.tagline}</p></div>
            <nav aria-label="Footer">
              <Link href="/events">Events</Link><Link href="/archive">Archive</Link><Link href="/about">Jaisu&rsquo;s story</Link><Link href="/contact">Contact</Link><Link href="/join">Join free</Link>
            </nav>
            <nav aria-label="Social">
              <a href={C.instagram}>Instagram</a><a href={whatsapp(C.phone)}>WhatsApp</a><a href={`mailto:${C.email}`}>Email</a>
            </nav>
          </div>
          <p className="wrap legal">{C.cities.slice(0, -1).join(", ")} and {C.cities.at(-1)} · ©&nbsp;code:iconic</p>
        </footer>
        <StickyJoin href={whatsapp(C.phone, "Hi code:iconic, I'd like to join.")} />
      </body>
    </html>
  );
}
