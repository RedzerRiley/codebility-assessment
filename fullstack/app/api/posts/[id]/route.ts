import { posts } from '@/data/posts';

interface RouteParams {
  params: Promise<{ id: string }>;
}

// GET /api/posts/:id
export async function GET(
  _request: Request,
  { params }: RouteParams
): Promise<Response> {
  const { id: rawId } = await params;
  const id = Number(rawId);

  if (isNaN(id)) {
    return Response.json(
      { success: false, error: 'Invalid post ID. ID must be a number.' },
      { status: 400 }
    );
  }

  const post = posts.find((p) => p.id === id);

  if (!post) {
    return Response.json(
      { success: false, error: `Post with ID ${id} not found.` },
      { status: 404 }
    );
  }

  return Response.json({ success: true, data: post }, { status: 200 });
}
