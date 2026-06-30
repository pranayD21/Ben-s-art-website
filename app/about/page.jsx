import Link from "next/link";
import { Mail, ShoppingBag } from "lucide-react";
import { site } from "@/lib/site";

export const metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <div className="page-shell">
      <section className="about-grid">
        <div className="about-image">
          <img src="/images/hero-art.png" alt="Abstract mixed-media studio work" />
        </div>
        <div className="about-copy">
          <p className="eyebrow">About the studio</p>
          <h1>Original work, prints, and a quieter way to collect.</h1>
          <p>
            This site is set up to hold a growing body of original pieces, print editions, and
            writing. Swap this copy for Ben's actual bio, process, materials, shows, and studio
            story.
          </p>
          <p>
            Originals can be sold one at a time through dedicated checkout links. Prints can stay
            available longer with repeatable fulfillment and shipping settings.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/shop">
              <ShoppingBag size={18} aria-hidden="true" />
              Shop work
            </Link>
            <a className="button button-secondary" href={`mailto:${site.email}`}>
              <Mail size={18} aria-hidden="true" />
              Contact
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
