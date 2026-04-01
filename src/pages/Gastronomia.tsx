import { useState } from 'react';
import { articles } from '../data/articles';
import ArticleCard from '../components/ui/ArticleCard';

const tags = ['Todos', 'tendências', 'chefs', 'restaurantes', 'receitas', 'fermentados', 'plant-based', 'chocolate', 'bebidas'];

export default function Gastronomia() {
  const [activeTag, setActiveTag] = useState('Todos');
  const [page, setPage] = useState(1);
  const PER_PAGE = 8;

  const base = articles.filter((a) => a.category === 'gastronomia');
  const filtered = activeTag === 'Todos'
    ? base
    : base.filter((a) => a.tags.some((t) => t.toLowerCase().includes(activeTag.toLowerCase())));

  const paginated = filtered.slice(0, page * PER_PAGE);
  const hasMore = paginated.length < filtered.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header editoria */}
      <div className="relative rounded-2xl overflow-hidden mb-8 h-48 flex items-end">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80"
          alt="Gastronomia"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
        <div className="relative p-8">
          <h1 className="text-3xl font-bold text-white">Gastronomia</h1>
          <p className="text-gray-300 text-sm mt-1 max-w-lg">
            Tendências culinárias, entrevistas com chefs, críticas de restaurantes e o melhor da cultura alimentar brasileira.
          </p>
        </div>
      </div>

      {/* Tag filter */}
      <div className="flex flex-wrap gap-2 mb-7">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => { setActiveTag(tag); setPage(1); }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              activeTag === tag
                ? 'bg-verde-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-verde-50 hover:text-verde-600'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Grid */}
      {paginated.length === 0 ? (
        <p className="text-center text-gray-400 py-16">Nenhum artigo encontrado para este filtro.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {paginated.map((art) => (
            <ArticleCard key={art.id} article={art} />
          ))}
        </div>
      )}

      {hasMore && (
        <div className="text-center mt-8">
          <button
            onClick={() => setPage((p) => p + 1)}
            className="px-6 py-2.5 border border-verde-400 text-verde-500 font-semibold rounded-full hover:bg-verde-50 transition-colors text-sm"
          >
            Carregar mais
          </button>
        </div>
      )}
    </div>
  );
}
