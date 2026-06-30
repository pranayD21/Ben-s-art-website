import Link from "next/link";
import { Mail } from "lucide-react";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <p className="eyebrow">Studio list</p>
        <h2>New originals, print drops, and process notes.</h2>
      </div>
      <div className="footer-actions">
        <a className="button button-light" href={site.newsletterUrl}>
          <Mail size={18} aria-hidden="true" />
          Join by email
        </a>
        <Link className="text-link light-link" href="/journal">
          Read the journal
        </Link>
      </div>
    </footer>
  );
}
