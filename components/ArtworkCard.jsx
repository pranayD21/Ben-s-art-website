import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { formatPrice } from "@/data/artworks";

export function ArtworkCard({ artwork, compact = false }) {
  return (
    <article className={`art-card ${compact ? "art-card-compact" : ""}`}>
      <Link className="art-image-link" href={`/art/${artwork.slug}`}>
        <img src={artwork.image} alt={artwork.title} />
      </Link>
      <div className="art-card-body">
        <div>
          <p className="art-meta">
            {artwork.type} / {artwork.status}
          </p>
          <h3>
            <Link href={`/art/${artwork.slug}`}>{artwork.title}</Link>
          </h3>
        </div>
        <p className="muted">
          {artwork.dimensions} / {artwork.medium}
        </p>
        <div className="art-card-bottom">
          <strong>{formatPrice(artwork.price)}</strong>
          <Link className="text-link" href={`/art/${artwork.slug}`}>
            Details
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        {artwork.paymentUrl ? (
          <a className="button button-full" href={artwork.paymentUrl}>
            <ShoppingBag size={17} aria-hidden="true" />
            Buy now
          </a>
        ) : null}
      </div>
    </article>
  );
}
