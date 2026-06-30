import Link from "next/link";
import { ArrowRight, BookOpen, Image as ImageIcon, ShoppingBag } from "lucide-react";
import { ArtworkCard } from "@/components/ArtworkCard";
import { artworks } from "@/data/artworks";
import { formatPostDate, posts } from "@/data/posts";
import { site } from "@/lib/site";

const featured = artworks.filter((artwork) => artwork.featured);
const latestPost = posts[0];

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <img className="hero-image" src="/images/hero-art.png" alt="Abstract mixed-media artwork" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">{site.cityLine}</p>
          <h1>{site.name}</h1>
          <p>
            Original pieces, studio prints, and notes from the making process. Built for collectors
            who want to see the work, understand the materials, and buy without friction.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/shop">
              <ShoppingBag size={18} aria-hidden="true" />
              Shop available work
            </Link>
            <Link className="button button-ghost" href="/journal">
              <BookOpen size={18} aria-hidden="true" />
              Read the journal
            </Link>
          </div>
        </div>
      </section>

      <section className="collection-band">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Available now</p>
            <h2>Featured originals</h2>
          </div>
          <Link className="text-link" href="/shop">
            View all work
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="art-grid two-up">
          {featured.map((artwork) => (
            <ArtworkCard key={artwork.slug} artwork={artwork} />
          ))}
        </div>
      </section>

      <section className="split-band">
        <div className="process-panel">
          <ImageIcon size={24} aria-hidden="true" />
          <h2>For originals and prints</h2>
          <p>
            Originals are listed as one-of-one works. Prints are priced separately, with each piece
            ready to connect to its own Stripe checkout link.
          </p>
          <Link className="text-link" href="/shop">
            Browse the catalog
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <article className="journal-feature">
          <p className="eyebrow">{formatPostDate(latestPost.date)}</p>
          <h2>{latestPost.title}</h2>
          <p>{latestPost.excerpt}</p>
          <Link className="button button-secondary" href={`/journal/${latestPost.slug}`}>
            <BookOpen size={18} aria-hidden="true" />
            Read latest
          </Link>
        </article>
      </section>
    </>
  );
}
