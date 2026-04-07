import { posts } from '@/data/posts';
import type { PostSummary } from '@/types';

// GET /api/posts
export async function GET(): Promise<Response> {
  const summary: PostSummary[] = posts.map(
    ({ id, title, excerpt, date, author, readTime, tag }) => ({
      id,
      title,
      excerpt,
      date,
      author,
      readTime,
      tag,
    })
  );

  return Response.json(
    { success: true, count: summary.length, data: summary },
    { status: 200 }
  );
}
