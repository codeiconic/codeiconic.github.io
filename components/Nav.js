"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [["/", "Home"], ["/events", "Events"], ["/archive", "Archive"], ["/about", "About"], ["/contact", "Contact"]];

export default function Nav() {
  const path = usePathname();
  const items = LINKS.map(([href, label]) => (
    <Link key={href} href={href} aria-current={(href === "/" ? path === "/" : path.startsWith(href)) ? "page" : undefined}
      onClick={() => document.getElementById("menu")?.matches(":popover-open") && document.getElementById("menu").hidePopover()}>{label}</Link>
  ));
  return (
    <>
      <nav className="nav" aria-label="Main">{items}</nav>
      <button className="btn menu-btn" popoverTarget="menu">Menu</button>
      <nav id="menu" popover="auto" aria-label="Menu">
        <button className="btn" popoverTarget="menu" popoverTargetAction="hide">Close</button>
        {items}
      </nav>
    </>
  );
}
