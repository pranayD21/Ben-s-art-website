import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatPostDate, posts } from "@/data/posts";

export const metadata = {
  title: "Journal"
};

export default function JournalPage() {
  return (
    <div className="page-shell">
      <section className="page-intro compact-intro">
        <p className="eyebrow">Journal</p>
        <h1>Studio notes, releases, and collector guides</h1>
        <p>
          Short pieces about process, materials, print drops, framing, and the stories behind new
          work.
        </p>
      </section>

      <section className="post-list">
        {posts.map((post) => (
          <article className="post-row" key={post.slug}>
            <div>
              <p className="art-meta">
                {post.category} / {formatPostDate(post.date)} / {post.readTime}
              </p>
              <h2>
                <Link href={`/journal/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.excerpt}</p>
            </div>
            <Link className="text-link" href={`/journal/${post.slug}`}>
              Read
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}
