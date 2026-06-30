import Link from "next/link";
import { Instagram, Mail, ShoppingBag } from "lucide-react";
import { site } from "@/lib/site";

const navItems = [
  { href: "/shop", label: "Shop" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" }
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label={`${site.name} home`}>
        <span className="brand-mark">B</span>
        <span>{site.name}</span>
      </Link>
      <nav className="site-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <a className="icon-link" href={site.instagramUrl} aria-label="Instagram">
          <Instagram size={18} aria-hidden="true" />
        </a>
        <a className="icon-link" href={`mailto:${site.email}`} aria-label="Email the studio">
          <Mail size={18} aria-hidden="true" />
        </a>
        <Link className="button button-small" href="/shop">
          <ShoppingBag size={17} aria-hidden="true" />
          Shop
        </Link>
      </div>
    </header>
  );
}
