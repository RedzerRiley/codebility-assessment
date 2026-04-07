# The Dev Journal — Next.js Blog

A simple blog application built with Next.js (App Router) for the Codebility Fullstack Assessment (1-2 Years).

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: JavaScript (JSX)
- **Styling**: Custom CSS (no external UI library — written from scratch)
- **Data**: Static in-memory array (no database)

## Project Structure

```
fullstack/
├── app/
│   ├── layout.jsx              # Root layout with header & footer
│   ├── page.jsx                # Home page — lists all blog posts
│   ├── globals.css             # Global styles (editorial/magazine aesthetic)
│   ├── posts/
│   │   └── [id]/
│   │       └── page.jsx        # Single post page
│   └── api/
│       └── posts/
│           ├── route.js        # GET /api/posts → all posts
│           └── [id]/
│               └── route.js    # GET /api/posts/:id → single post
├── data/
│   └── posts.js                # Blog post data (4 posts)
├── next.config.mjs
└── package.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home page — grid of all blog posts with titles, excerpts, author, and date |
| `/posts/1` | Individual blog post with full content |
| `/posts/2` | Individual blog post with full content |
| `/posts/3` | Individual blog post with full content |
| `/posts/4` | Individual blog post with full content |

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/posts` | GET | Returns all posts (summary fields only) |
| `/api/posts/:id` | GET | Returns a single post by ID (full content) |

### Example API Responses

**GET /api/posts**
```json
{
  "success": true,
  "count": 4,
  "data": [
    {
      "id": 1,
      "title": "Getting Started with Next.js",
      "excerpt": "Learn the basics...",
      "date": "2025-04-15",
      "author": "Alex Rivera",
      "readTime": "4 min read",
      "tag": "Framework"
    }
  ]
}
```

**GET /api/posts/1**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Getting Started with Next.js",
    "content": "...",
    ...
  }
}
```

**GET /api/posts/999** (not found)
```json
{
  "success": false,
  "error": "Post with ID 999 not found."
}
```

## Design Approach

The UI follows an **editorial / broadsheet newspaper** aesthetic:

- **Typography**: Playfair Display (headings) + Source Serif 4 (body) — classical, readable, distinctive
- **Color Palette**: Warm paper tones (`#f5f0e8`), deep ink (`#0f0e0c`), rust red (`#b5451b`) accent
- **Layout**: Asymmetric newspaper-style grid on the home page (featured article spans multiple columns)
- **CSS**: No framework — pure custom CSS with CSS variables, subtle animations, and responsive breakpoints

## Implementation Notes

- Uses **App Router** (Next.js 13+) with `page.jsx` and `route.js` conventions
- `generateStaticParams` is used on the post page for static generation at build time
- A lightweight inline markdown renderer handles headings, bold, inline code, and code blocks — no external parsing library needed
- All data lives in `data/posts.js` — no database required
