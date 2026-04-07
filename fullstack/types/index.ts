export interface Post {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  readTime: string;
  tag: string;
}

export type PostSummary = Omit<Post, 'content'>;
