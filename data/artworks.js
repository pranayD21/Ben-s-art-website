export const artworks = [
  {
    slug: "vermillion-current",
    title: "Vermilion Current",
    type: "Original",
    status: "Available",
    price: 1800,
    dimensions: "24 x 30 in",
    medium: "Acrylic, ink, and charcoal on panel",
    year: "2026",
    image: "/images/art-placeholder-1.png",
    paymentUrl: "",
    featured: true,
    palette: "Vermilion, graphite, bone",
    description:
      "A high-contrast original with a warm center of gravity, loose charcoal structure, and layered washes."
  },
  {
    slug: "night-map-study",
    title: "Night Map Study",
    type: "Original",
    status: "Available",
    price: 1450,
    dimensions: "20 x 20 in",
    medium: "Ink, acrylic, and oil stick on paper",
    year: "2026",
    image: "/images/art-placeholder-2.png",
    paymentUrl: "",
    featured: true,
    palette: "Indigo, ochre, smoke",
    description:
      "A compact original built from dark fields, map-like marks, and small flashes of ochre."
  },
  {
    slug: "green-room-print",
    title: "Green Room",
    type: "Print",
    status: "Available",
    price: 95,
    dimensions: "16 x 16 in",
    medium: "Archival pigment print on cotton rag paper",
    year: "2026",
    image: "/images/art-placeholder-3.png",
    paymentUrl: "",
    featured: false,
    palette: "Moss, black, soft white",
    description:
      "An archival print edition made for quiet rooms, layered with ink-wash density and broad negative space."
  },
  {
    slug: "small-weather-print",
    title: "Small Weather",
    type: "Print",
    status: "Available",
    price: 80,
    dimensions: "12 x 12 in",
    medium: "Archival pigment print on matte paper",
    year: "2026",
    image: "/images/art-placeholder-4.png",
    paymentUrl: "",
    featured: false,
    palette: "Warm white, magenta, graphite",
    description:
      "A restrained print with pale fields, soft texture, and a few sharp marks that hold the composition together."
  }
];

export function getArtwork(slug) {
  return artworks.find((artwork) => artwork.slug === slug);
}

export function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(price);
}
