export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  icon?: string;
  image: string;
  imageAlt: string;
  author?: string;
  date?: string;
  readTime: string;
  content: string;
  isHero?: boolean;
  quote?: {
    text: string;
    author: string;
  };
}

export async function getArticles(): Promise<Article[]> {
  const res = await fetch('/api/articles');
  if (!res.ok) throw new Error('Failed to fetch articles');
  return res.json();
}

export async function getArticleById(id: string): Promise<Article | null> {
  const res = await fetch(`/api/articles/${id}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('Failed to fetch article');
  return res.json();
}
