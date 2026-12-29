import { Arimo, Bodoni_Moda } from "next/font/google";
import Link from "next/link";
import C from "@/lib/config";
import Nav from "@/components/Nav";
import StickyJoin from "@/components/StickyJoin";
import { whatsapp } from "@/lib/links";
import "./globals.css";

const serif = Bodoni_Moda({ subsets: ["latin"], axes: ["opsz"], variable: "--font-serif" });
const ui = Arimo({ subsets: ["latin"], variable: "--font-ui" });

export const metadata = {
  metadataBase: new URL(C.siteUrl),
  title: "CODE:ICONIC",
  description: "A free women's social club in Chennai, Erode, Hyderabad and Salem. Crochet, journaling, picnics, brunch, vision boards, Galentine's and book club.",
  openGraph: { type: "website", title: "CODE:ICONIC", siteName: "CODE:ICONIC", images: "/images/logo/logo-og.png" }
};
export const viewport = { themeColor: "#ffffff" };

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${ui.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-header">
          <Link className="brand" href="/" translate="no">CODE:ICONIC</Link>
          <Nav />
          <Link className="btn solid" href="/join">Join free</Link>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <a className="totop" href="#main">Back to top</a>
          <div className="foot">
            <div><p>{C.tagline}</p><Link className="btn" href="/join">Join free</Link></div>
            <nav aria-label="Footer">
              <Link href="/">Home</Link><Link href="/events">Events</Link><Link href="/archive">Archive</Link><Link href="/about">Jaisu&rsquo;s story</Link><Link href="/contact">Contact</Link>
            </nav>
            <nav aria-label="Social">
              <a href={C.instagram}>Instagram</a><a href={whatsapp(C.phone)}>WhatsApp</a><a href={`mailto:${C.email}`}>Email</a>
            </nav>
          </div>
          <p className="legal">{C.cities.slice(0, -1).join(", ")} and {C.cities.at(-1)} · ©&nbsp;code:iconic</p>
        </footer>
        <StickyJoin href={whatsapp(C.phone, "Hi code:iconic, I'd like to join.")} />
      </body>
    </html>
  );
}
