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

export async function createArticle(article: Omit<Article, 'id'>): Promise<Article> {
  const res = await fetch('/api/articles', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(article),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    const message = errorData.details ? `${errorData.error}: ${errorData.details.join(', ')}` : (errorData.error || 'Failed to create article');
    throw new Error(message);
  }
  return res.json();
}

export async function updateArticle(id: string, article: Partial<Article>): Promise<Article> {
  const res = await fetch(`/api/articles/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(article),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    const message = errorData.details ? `${errorData.error}: ${errorData.details.join(', ')}` : (errorData.error || 'Failed to update article');
    throw new Error(message);
  }
  return res.json();
}

export async function deleteArticle(id: string): Promise<void> {
  const res = await fetch(`/api/articles/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete article');
}
