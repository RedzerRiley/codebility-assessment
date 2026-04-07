import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { posts } from '@/data/posts';

// ── Types ────────────────────────────────────────────────────────────────────

interface PageProps {
  params: Promise<{ id: string }>;
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

/** Minimal markdown → HTML renderer (no external deps) */
function renderContent(content: string): string {
  const lines = content.split('\n');
  const html: string[] = [];
  let inPre = false;
  const preBuffer: string[] = [];

  for (const line of lines) {
    if (line.startsWith('```')) {
      if (!inPre) {
        inPre = true;
        preBuffer.length = 0;
      } else {
        html.push(
          `<pre><code>${preBuffer
            .join('\n')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')}</code></pre>`
        );
        inPre = false;
        preBuffer.length = 0;
      }
      continue;
    }

    if (inPre) { preBuffer.push(line); continue; }

    if (line.startsWith('## ')) {
      html.push(`<h2>${line.slice(3)}</h2>`);
      continue;
    }

    if (line.trim() === '') { html.push(''); continue; }

    const processed = line
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');

    html.push(`<p>${processed}</p>`);
  }

  return html.join('\n').replace(/(<\/p>\n+<p>)/g, '</p>\n<p>');
}

// ── Next.js exports ──────────────────────────────────────────────────────────

export async function generateStaticParams(): Promise<{ id: string }[]> {
  return posts.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const post = posts.find((p) => p.id === Number(id));
  if (!post) return {};
  return { title: `${post.title} — The Dev Journal` };
}

// ── Component ────────────────────────────────────────────────────────────────

export default async function PostPage({ params }: PageProps) {
  const { id } = await params;
  const post = posts.find((p) => p.id === Number(id));
  if (!post) notFound();

  const bodyHtml = renderContent(post.content);

  return (
    <article className="post-page">
      <Link href="/" className="post-back fade-up">
        &larr; Back to all articles
      </Link>

      <header className="post-header fade-up fade-up-1">
        <div className="post-tag-line">
          <span className="post-tag-badge">{post.tag}</span>
          <span className="post-tag-read">{post.readTime}</span>
        </div>
        <h1 className="post-title">{post.title}</h1>
        <p className="post-excerpt-pull">{post.excerpt}</p>
        <div className="post-byline">
          <span>
            By <strong className="byline-author">{post.author}</strong>
          </span>
          <span className="byline-sep" />
          <span>{formatDate(post.date)}</span>
        </div>
      </header>

      <div
        className="post-body fade-up fade-up-2"
        dangerouslySetInnerHTML={{ __html: bodyHtml }}
      />
    </article>
  );
}
