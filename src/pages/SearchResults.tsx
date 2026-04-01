import { useSearchParams, Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { articles } from '../data/articles';
import { Category } from '../types';
import ArticleCard from '../components/ui/ArticleCard';

const ALL_CATS: { value: Category | 'all'; label: string }[] = [
  { value: 'all', label: 'Todas as editorias' },
  { value: 'gastronomia', label: 'Gastronomia' },
  { value: 'lancamentos', label: 'Guia de Lançamentos' },
  { value: 'eventos', label: 'Eventos & Feiras' },
];

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');

  const results = articles.filter((a) => {
    const matchesQ = a.title.toLowerCase().includes(q.toLowerCase()) ||
      a.subtitle.toLowerCase().includes(q.toLowerCase()) ||
      a.tags.some((t) => t.toLowerCase().includes(q.toLowerCase())) ||
      a.body.toLowerCase().includes(q.toLowerCase());
    const matchesCat = activeCategory === 'all' || a.category === activeCategory;
    return matchesQ && matchesCat;
  });

  const handleNewSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setSearchParams({ q: (data.get('q') as string) || '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-2xl mb-8">
        <form onSubmit={handleNewSearch} className="flex gap-2">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              name="q"
              defaultValue={q}
              type="text"
              placeholder="Buscar no Menu Executivo..."
              className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-verde-400"
            />
          </div>
          <button
            type="submit"
            className="bg-verde-500 text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-verde-600 transition-colors"
          >
            Buscar
          </button>
        </form>

        {q && (
          <p className="text-sm text-gray-500 mt-3">
            {results.length} resultado{results.length !== 1 ? 's' : ''} para <strong className="text-gray-800">"{q}"</strong>
          </p>
        )}
      </div>

      {q && (
        <>
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-7">
            {ALL_CATS.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  activeCategory === cat.value
                    ? 'bg-verde-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-verde-50 hover:text-verde-600'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {results.length === 0 ? (
            <div className="text-center py-16">
              <Search size={40} className="text-gray-200 mx-auto mb-3" />
              <p className="text-gray-400">Nenhum resultado encontrado para "{q}".</p>
              <Link to="/" className="mt-4 inline-block text-sm text-verde-500 font-medium hover:underline">
                Voltar para o início
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {results.map((art) => (
                <ArticleCard key={art.id} article={art} />
              ))}
            </div>
          )}
        </>
      )}

      {!q && (
        <div className="text-center py-16">
          <Search size={48} className="text-gray-200 mx-auto mb-3" />
          <p className="text-gray-400">Digite um termo para buscar no Menu Executivo.</p>
        </div>
      )}
    </div>
  );
}
