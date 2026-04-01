import { Link } from 'react-router-dom';
import { Clock, User } from 'lucide-react';
import { Article } from '../../types';
import CategoryBadge from './CategoryBadge';

interface Props {
  article: Article;
}

export default function HeroCard({ article }: Props) {
  return (
    <Link to={`/artigo/${article.slug}`} className="group relative block w-full overflow-hidden rounded-2xl" style={{ minHeight: '480px' }}>
      <img
        src={article.imageUrl}
        alt={article.title}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
        <CategoryBadge category={article.category} size="md" />
        <h1 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight group-hover:text-laranja-300 transition-colors">
          {article.title}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-gray-300 line-clamp-2 max-w-2xl">
          {article.subtitle}
        </p>
        <div className="flex items-center gap-4 mt-4 text-xs text-gray-400">
          <span className="flex items-center gap-1.5 text-gray-300">
            <User size={13} />
            {article.author}
          </span>
          <span className="flex items-center gap-1.5 text-gray-300">
            <Clock size={13} />
            {article.readTime} min de leitura
          </span>
          <span className="text-gray-400">
            {new Date(article.publishedAt).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
          </span>
        </div>
      </div>
    </Link>
  );
}
