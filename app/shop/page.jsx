import { ArtworkCard } from "@/components/ArtworkCard";
import { artworks } from "@/data/artworks";

export const metadata = {
  title: "Shop"
};

export default function ShopPage() {
  const originals = artworks.filter((artwork) => artwork.type === "Original");
  const prints = artworks.filter((artwork) => artwork.type === "Print");

  return (
    <div className="page-shell">
      <section className="page-intro compact-intro">
        <p className="eyebrow">Shop</p>
        <h1>Available originals and prints</h1>
        <p>
          Each artwork can point to a dedicated Stripe Payment Link. Originals should use
          one-of-one checkout links, while prints can allow quantities and shipping options.
        </p>
      </section>

      <section className="catalog-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">One of one</p>
            <h2>Original pieces</h2>
          </div>
        </div>
        <div className="art-grid">
          {originals.map((artwork) => (
            <ArtworkCard key={artwork.slug} artwork={artwork} />
          ))}
        </div>
      </section>

      <section className="catalog-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Studio editions</p>
            <h2>Prints</h2>
          </div>
        </div>
        <div className="art-grid">
          {prints.map((artwork) => (
            <ArtworkCard key={artwork.slug} artwork={artwork} />
          ))}
        </div>
      </section>
    </div>
  );
}
