import { useParams, Link } from 'react-router-dom';
import { Clock, User, Tag, ArrowLeft } from 'lucide-react';
import { articles } from '../data/articles';
import CategoryBadge from '../components/ui/CategoryBadge';
import ArticleCard from '../components/ui/ArticleCard';

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Artigo não encontrado</h1>
        <p className="text-gray-500 mb-6">O conteúdo que você procura não existe ou foi removido.</p>
        <Link to="/" className="inline-flex items-center gap-2 text-verde-500 font-medium hover:underline">
          <ArrowLeft size={16} />
          Voltar para o início
        </Link>
      </div>
    );
  }

  const related = articles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-3xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-5">
          <Link to="/" className="hover:text-verde-500 transition-colors">Início</Link>
          <span>/</span>
          <Link to={`/${article.category}`} className="hover:text-verde-500 transition-colors capitalize">
            {article.category === 'lancamentos' ? 'Guia de Lançamentos' : article.category}
          </Link>
        </div>

        {/* Category & Title */}
        <CategoryBadge category={article.category} size="md" />
        <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
          {article.title}
        </h1>
        <p className="mt-3 text-lg text-gray-600 leading-relaxed">{article.subtitle}</p>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 mt-5 pb-5 border-b border-gray-100 text-sm text-gray-500">
          <span className="flex items-center gap-1.5"><User size={14} />{article.author}</span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} />
            {article.readTime} min de leitura
          </span>
          <span>
            {new Date(article.publishedAt).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
          </span>
        </div>

        {/* Image */}
        <figure className="my-7">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full rounded-xl object-cover max-h-96"
          />
          {article.imageCaption && (
            <figcaption className="text-xs text-gray-400 text-center mt-2 italic">
              {article.imageCaption}
            </figcaption>
          )}
        </figure>

        {/* Body */}
        <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed space-y-4">
          {article.body.split('\n\n').map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-gray-100">
          <span className="flex items-center gap-1 text-xs text-gray-400 font-medium"><Tag size={12} />Tags:</span>
          {article.tags.map((tag) => (
            <Link
              key={tag}
              to={`/busca?q=${encodeURIComponent(tag)}`}
              className="text-xs bg-gray-100 hover:bg-verde-50 text-gray-600 hover:text-verde-600 px-2.5 py-1 rounded-full transition-colors font-medium"
            >
              {tag}
            </Link>
          ))}
        </div>
      </div>

      {/* Related articles */}
      {related.length > 0 && (
        <div className="mt-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-7 bg-gray-300 rounded-full" />
            <h2 className="text-xl font-bold text-gray-900">Leia também</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {related.map((art) => (
              <ArticleCard key={art.id} article={art} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
