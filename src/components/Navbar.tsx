
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Portfolio", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/blog" },
];

// Paste your Cloudinary Secure URL here
const LOGO_URL = "https://res.cloudinary.com/djt18fofb/image/upload/v1797078487/44896.jpg";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav-shell container">
       <Link
  href="/"
  className="brand"
  aria-label="Webdro home"
  onClick={() => setOpen(false)}
>
  <Image
    src={LOGO_URL}
    alt="Webdro symbol"
    width={42}
    height={42}
    priority
    className="brand-logo"
  />

  <span className="brand-name">
    webdro<span className="brand-dot">.</span>
  </span>
</Link>

        <div className="nav-links">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <Link href="/contact" className="nav-cta">
            Let’s talk
            <span className="nav-cta-icon">
              <ArrowUpRight size={16} />
            </span>
          </Link>

          <button
            className="menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mobile-menu">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
              <ArrowUpRight size={17} />
            </Link>
          ))}

          <Link href="/contact" onClick={() => setOpen(false)}>
            Let’s talk
            <ArrowUpRight size={17} />
          </Link>
        </div>
      )}
    </header>
  );
}
