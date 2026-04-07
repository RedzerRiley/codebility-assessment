import Link from 'next/link';
import { posts } from '@/data/posts';
import type { Post } from '@/types';

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function PostCard({ post, index }: { post: Post; index: number }) {
  return (
    <Link
      href={`/posts/${post.id}`}
      className={`post-card fade-up fade-up-${Math.min(index + 1, 4)}`}
    >
      <span className="post-tag">{post.tag}</span>
      <div className="card-text">
        <h2 className="card-title">{post.title}</h2>
        <p className="card-excerpt">{post.excerpt}</p>
      </div>
      <div className="card-meta">
        <span>{post.author}</span>
        <span>&mdash;</span>
        <span>{formatDate(post.date)}</span>
        <span>&mdash;</span>
        <span>{post.readTime}</span>
      </div>
      <span className="read-link">Read Article &rarr;</span>
    </Link>
  );
}

export default function HomePage() {
  return (
    <div className="container">
      <section className="home-hero fade-up">
        <p className="hero-eyebrow">Volume I &mdash; Issue 1</p>
        <h1 className="hero-headline">
          Writing for <em>builders</em> who ship.
        </h1>
        <p className="hero-sub">
          Practical guides on Next.js, styling, APIs, and everything in between — written by
          engineers, for engineers.
        </p>
      </section>

      <p className="posts-section-label">Latest Articles</p>

      <div className="posts-grid">
        {posts.map((post, index) => (
          <PostCard key={post.id} post={post} index={index} />
        ))}
      </div>
    </div>
  );
}
