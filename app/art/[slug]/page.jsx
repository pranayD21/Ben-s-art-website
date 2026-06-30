import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, ShoppingBag } from "lucide-react";
import { artworks, formatPrice, getArtwork } from "@/data/artworks";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return artworks.map((artwork) => ({ slug: artwork.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const artwork = getArtwork(slug);

  if (!artwork) {
    return {
      title: "Artwork"
    };
  }

  return {
    title: artwork.title,
    description: artwork.description
  };
}

export default async function ArtworkPage({ params }) {
  const { slug } = await params;
  const artwork = getArtwork(slug);

  if (!artwork) {
    notFound();
  }

  const inquiryHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `Inquiry about ${artwork.title}`
  )}`;

  return (
    <div className="detail-shell">
      <Link className="text-link back-link" href="/shop">
        <ArrowLeft size={16} aria-hidden="true" />
        Back to shop
      </Link>

      <section className="art-detail">
        <div className="detail-image-wrap">
          <img src={artwork.image} alt={artwork.title} />
        </div>
        <div className="detail-copy">
          <p className="art-meta">
            {artwork.type} / {artwork.status}
          </p>
          <h1>{artwork.title}</h1>
          <p className="detail-description">{artwork.description}</p>

          <dl className="spec-list">
            <div>
              <dt>Price</dt>
              <dd>{formatPrice(artwork.price)}</dd>
            </div>
            <div>
              <dt>Dimensions</dt>
              <dd>{artwork.dimensions}</dd>
            </div>
            <div>
              <dt>Medium</dt>
              <dd>{artwork.medium}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{artwork.year}</dd>
            </div>
            <div>
              <dt>Palette</dt>
              <dd>{artwork.palette}</dd>
            </div>
          </dl>

          <div className="detail-actions">
            {artwork.paymentUrl ? (
              <a className="button" href={artwork.paymentUrl}>
                <ShoppingBag size={18} aria-hidden="true" />
                Buy with Stripe
              </a>
            ) : (
              <a className="button" href={inquiryHref}>
                <Mail size={18} aria-hidden="true" />
                Inquire to buy
              </a>
            )}
            <a className="button button-secondary" href={inquiryHref}>
              Ask a question
            </a>
          </div>

          {!artwork.paymentUrl ? (
            <p className="checkout-note">{site.defaultPaymentNote}</p>
          ) : null}
        </div>
      </section>
    </div>
  );
}
