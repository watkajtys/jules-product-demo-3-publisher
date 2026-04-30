import { Link } from 'react-router-dom';
import { Article } from '../data/api';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="group space-y-4">
      <div className="aspect-[4/5] rounded-lg overflow-hidden bg-surface-container">
        <img alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={article.image} />
      </div>
      <div className="space-y-2">
        <span className="text-primary font-label-sm text-label-sm uppercase tracking-wider">{article.category}</span>
        <h3 className="font-headline-h3 text-headline-h3 text-on-surface leading-snug group-hover:text-primary transition-colors">
          <Link to={`/article/${article.id}`}>{article.title}</Link>
        </h3>
        <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">{article.excerpt}</p>
      </div>
    </article>
  );
}
