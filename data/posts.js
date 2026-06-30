export const posts = [
  {
    slug: "notes-from-the-first-drop",
    title: "Notes From the First Drop",
    date: "2026-06-30",
    category: "Studio",
    excerpt:
      "A short note on how the first collection came together, what the materials are doing, and what is coming next.",
    readTime: "3 min read",
    body: [
      "This first group is built around contrast: dark marks against quiet fields, small disruptions inside otherwise calm surfaces, and color that arrives in flashes rather than floods.",
      "The originals are intentionally small enough to live in real rooms while still carrying the presence of a larger work. The prints are meant to make the same language more accessible without flattening the texture of the source pieces.",
      "As the catalog grows, this journal will hold studio notes, process photos, release dates, and the stories behind specific works."
    ]
  },
  {
    slug: "how-i-think-about-prints",
    title: "How I Think About Prints",
    date: "2026-06-20",
    category: "Collectors",
    excerpt:
      "A practical guide to editions, paper, framing, and why a print can still feel personal.",
    readTime: "4 min read",
    body: [
      "A print is not a consolation prize. It is a different object with a different job: to carry the image faithfully, live well in a home, and open a lower-friction way to collect the work.",
      "For now, the print catalog is simple: archival pigment prints on matte or cotton rag paper, packed flat or rolled depending on size, and shipped with a small studio note.",
      "If you are choosing between an original and a print, start with the room. Originals bring surface and objecthood. Prints bring flexibility, repetition, and a cleaner path to larger walls."
    ]
  }
];

export function getPost(slug) {
  return posts.find((post) => post.slug === slug);
}

export function formatPostDate(date) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(new Date(`${date}T12:00:00`));
}
