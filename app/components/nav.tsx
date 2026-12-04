"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/sanctuary-of-refuge", label: "Sanctuary of Refuge" },
  { href: "/food-bank", label: "Food Bank" },
  { href: "/emergency-response", label: "Emergency Response" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
];

const MOBILE_LINKS = [{ href: "/", label: "Home" }, ...LINKS, { href: "/give", label: "Give" }];

// Pages whose top is light rather than a dark photo keep a solid nav from the start.
const SOLID_ROUTES = new Set(["/prophet"]);

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const solid = scrolled || SOLID_ROUTES.has(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  return (
    <>
      <nav className={`nav${solid ? " solid" : ""}`} id="nav">
        <div className="wrap">
          <Link className="nav-logo" href="/">
            <Image src="/ark-logo.png" alt="Ark of Light for All Nations" width={150} height={93} loading="eager" />
          </Link>
          <div className="nav-links">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={isCurrent(l.href) ? "current" : undefined}>
                {l.label}
              </Link>
            ))}
          </div>
          <Link className="btn btn-gold" href="/volunteer">
            Become a Volunteer
          </Link>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>
      <div className={`mmenu${open ? " open" : ""}`} id="mmenu" inert={!open}>
        {MOBILE_LINKS.map((l) => (
          <Link key={l.href} href={l.href} className={isCurrent(l.href) ? "current" : undefined} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <Link className="btn btn-gold" href="/volunteer" onClick={() => setOpen(false)}>
          Become a Volunteer
        </Link>
      </div>
    </>
  );
}
