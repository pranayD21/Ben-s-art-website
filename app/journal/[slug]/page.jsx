import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatPostDate, getPost, posts } from "@/data/posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return {
      title: "Journal"
    };
  }

  return {
    title: post.title,
    description: post.excerpt
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="article-shell">
      <Link className="text-link back-link" href="/journal">
        <ArrowLeft size={16} aria-hidden="true" />
        Back to journal
      </Link>
      <header className="article-header">
        <p className="art-meta">
          {post.category} / {formatPostDate(post.date)} / {post.readTime}
        </p>
        <h1>{post.title}</h1>
        <p>{post.excerpt}</p>
      </header>
      <div className="article-body">
        {post.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
