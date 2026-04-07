import { Post } from '@/types';

export const posts: Post[] = [
  {
    id: 1,
    title: 'Getting Started with Next.js',
    excerpt: 'Learn the basics of Next.js and how to create your first app with server-side rendering.',
    content: `Next.js is a React framework that enables server-side rendering and generating static websites for React-based web applications.

## Why Next.js?

Next.js provides a powerful set of features out of the box that make building production-ready React applications straightforward. It handles routing, bundling, and optimization automatically, so you can focus on writing your application code.

## Key Features

**File-based Routing** — Create pages by adding files to the \`app\` or \`pages\` directory. No configuration needed.

**Server-Side Rendering (SSR)** — Pages are rendered on the server, improving initial load performance and SEO.

**Static Site Generation (SSG)** — Pre-render pages at build time for blazing-fast delivery via CDN.

**API Routes** — Build your backend API endpoints directly inside your Next.js project.

## Getting Started

To create a new Next.js project, run:

\`\`\`bash
npx create-next-app@latest my-app
cd my-app
npm run dev
\`\`\`

Your app will be live at \`http://localhost:3000\`. From here, you can start building pages in the \`app\` directory and watch your changes update in real time with Fast Refresh.

Next.js is the go-to choice for production React apps — and for good reason.`,
    date: '2025-04-15',
    author: 'Alex Rivera',
    readTime: '4 min read',
    tag: 'Framework',
  },
  {
    id: 2,
    title: 'Styling in Next.js',
    excerpt: 'Explore the many ways to style your Next.js application, from CSS Modules to Tailwind.',
    content: `There are multiple ways to style your Next.js application, and choosing the right one depends on your project's needs and your team's preferences.

## CSS Modules

CSS Modules allow you to write traditional CSS while automatically scoping class names to the component. This prevents style leaks and naming conflicts.

\`\`\`css
/* Button.module.css */
.button {
  background: #0070f3;
  color: white;
  padding: 0.5rem 1rem;
}
\`\`\`

\`\`\`jsx
import styles from './Button.module.css';
export default function Button({ children }) {
  return <button className={styles.button}>{children}</button>;
}
\`\`\`

## Tailwind CSS

Tailwind is a utility-first CSS framework that lets you build designs directly in your markup. It's highly popular in the Next.js ecosystem and integrates seamlessly.

\`\`\`jsx
export default function Button({ children }) {
  return (
    <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
      {children}
    </button>
  );
}
\`\`\`

## Global CSS

For baseline styles — resets, fonts, body defaults — use a global stylesheet imported in your root \`layout.tsx\`.

## Which Should You Choose?

- **CSS Modules** — Great for teams comfortable with CSS who want scoping without a new paradigm.
- **Tailwind** — Excellent for rapid development and design consistency at scale.
- **Styled Components / Emotion** — Good for component-driven teams who prefer CSS-in-JS.

All approaches are valid. Pick the one that fits your workflow.`,
    date: '2025-04-16',
    author: 'Jordan Kim',
    readTime: '5 min read',
    tag: 'Styling',
  },
  {
    id: 3,
    title: 'API Routes in Next.js',
    excerpt: 'Build full-stack applications by adding backend API endpoints directly in your Next.js project.',
    content: `One of Next.js's most powerful features is the ability to create API endpoints inside your project — no separate backend server required.

## What Are API Routes?

API routes let you build REST (or any HTTP-based) API endpoints that run on the server. They live inside \`app/api/\` and export handler functions for each HTTP method.

## Creating an API Route

\`\`\`ts
// app/api/posts/route.ts
export async function GET() {
  const posts = await fetchPosts();
  return Response.json(posts);
}

export async function POST(request: Request) {
  const body = await request.json();
  const newPost = await createPost(body);
  return Response.json(newPost, { status: 201 });
}
\`\`\`

## Dynamic Routes

You can capture URL parameters using bracket notation in file names:

\`\`\`ts
// app/api/posts/[id]/route.ts
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) return new Response('Not Found', { status: 404 });
  return Response.json(post);
}
\`\`\`

## When to Use API Routes

- Fetching data from a database or third-party API without exposing secrets
- Handling form submissions securely
- Building a backend for a mobile app alongside your web frontend
- Webhooks from external services

API routes are a clean, ergonomic way to keep your frontend and backend code co-located, making Next.js a genuinely full-stack framework.`,
    date: '2025-04-17',
    author: 'Sam Patel',
    readTime: '6 min read',
    tag: 'Backend',
  },
  {
    id: 4,
    title: 'Deploying Next.js to Production',
    excerpt: 'From local development to the world — learn the best strategies for deploying your Next.js app.',
    content: `Deploying a Next.js application is straightforward, with multiple platforms offering excellent support for all of Next.js's rendering modes.

## Vercel (Recommended)

Vercel is the company behind Next.js and offers the best-in-class deployment experience. Simply connect your GitHub repository and every push deploys automatically.

\`\`\`bash
npm i -g vercel
vercel
\`\`\`

Vercel handles SSR, ISR, Edge functions, and static assets automatically with zero configuration.

## Self-Hosting with Node.js

If you need full control over your infrastructure, you can run Next.js as a Node.js server:

\`\`\`bash
npm run build
npm start
\`\`\`

Then put it behind a reverse proxy like Nginx or deploy it in a Docker container.

## Static Export

If your app has no server-side logic, you can export it as a static site:

\`\`\`ts
// next.config.ts
output: 'export'
\`\`\`

This generates HTML/CSS/JS files you can host anywhere — GitHub Pages, S3, Cloudflare Pages.

## Environment Variables

Always configure environment variables through your hosting platform's dashboard, never commit secrets to your repository. Next.js distinguishes between server-only variables and \`NEXT_PUBLIC_\` prefixed ones exposed to the browser.

Choose the deployment strategy that best matches your team's infrastructure and operational requirements.`,
    date: '2025-04-18',
    author: 'Alex Rivera',
    readTime: '7 min read',
    tag: 'DevOps',
  },
];
