import { Link } from 'react-router-dom';
import { Clock, User } from 'lucide-react';
import { Article } from '../../types';
import CategoryBadge from './CategoryBadge';

interface Props {
  article: Article;
  layout?: 'vertical' | 'horizontal';
  size?: 'sm' | 'md' | 'lg';
}

export default function ArticleCard({ article, layout = 'vertical', size = 'md' }: Props) {
  const imgHeight = size === 'lg' ? 'h-64' : size === 'md' ? 'h-48' : 'h-36';

  if (layout === 'horizontal') {
    return (
      <Link to={`/artigo/${article.slug}`} className="group flex gap-4 items-start">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-28 h-20 object-cover rounded-lg flex-shrink-0 group-hover:opacity-90 transition-opacity"
        />
        <div className="flex-1 min-w-0">
          <CategoryBadge category={article.category} />
          <h3 className="mt-1 text-sm font-semibold text-gray-900 leading-tight group-hover:text-verde-500 transition-colors line-clamp-2">
            {article.title}
          </h3>
          <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
            <span className="flex items-center gap-1"><Clock size={11} />{article.readTime} min</span>
            <span>{new Date(article.publishedAt).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/artigo/${article.slug}`} className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100">
      <div className={`${imgHeight} overflow-hidden`}>
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <CategoryBadge category={article.category} />
        <h3 className={`mt-2 font-bold text-gray-900 leading-snug group-hover:text-verde-500 transition-colors ${
          size === 'lg' ? 'text-xl' : size === 'md' ? 'text-base' : 'text-sm'
        } line-clamp-3`}>
          {article.title}
        </h3>
        {size !== 'sm' && (
          <p className="mt-1.5 text-sm text-gray-500 line-clamp-2">{article.subtitle}</p>
        )}
        <div className="flex items-center gap-3 mt-3 text-xs text-gray-400">
          <span className="flex items-center gap-1"><User size={11} />{article.author}</span>
          <span className="flex items-center gap-1"><Clock size={11} />{article.readTime} min</span>
          <span className="ml-auto">{new Date(article.publishedAt).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
        </div>
      </div>
    </Link>
  );
}
