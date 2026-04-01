import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { articles } from '../data/articles';
import { events } from '../data/events';
import HeroCard from '../components/ui/HeroCard';
import ArticleCard from '../components/ui/ArticleCard';
import EventCard from '../components/ui/EventCard';
import NewsletterForm from '../components/ui/NewsletterForm';

export default function Home() {
  const hero = articles.find((a) => a.featured && a.category === 'gastronomia') || articles[0];
  const featuredLancamento = articles.find((a) => a.featured && a.category === 'lancamentos') || articles[2];
  const secondaryArticles = articles.filter((a) => a.id !== hero.id).slice(0, 3);
  const gastroArticles = articles.filter((a) => a.category === 'gastronomia' && a.id !== hero.id).slice(0, 4);
  const lancamentosArticles = articles.filter((a) => a.category === 'lancamentos').slice(0, 4);
  const latestArticles = [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 5);
  const upcomingEvents = [...events].sort((a, b) => a.startDate.localeCompare(b.startDate)).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Hero + Secondary grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
        <div className="lg:col-span-2">
          <HeroCard article={hero} />
        </div>
        <div className="flex flex-col gap-4">
          {secondaryArticles.map((art) => (
            <ArticleCard key={art.id} article={art} layout="horizontal" />
          ))}
        </div>
      </section>

      {/* Breaking / Trending bar */}
      <div className="flex items-center gap-3 bg-laranja-50 border border-laranja-200 rounded-lg px-4 py-3 mb-10">
        <span className="flex items-center gap-1.5 text-xs font-bold text-laranja-500 uppercase tracking-wider whitespace-nowrap">
          <TrendingUp size={14} />
          Em alta
        </span>
        <div className="h-4 w-px bg-laranja-200" />
        <div className="flex gap-4 overflow-x-auto text-xs text-gray-600 font-medium">
          {['Fermentados', 'Plant-based', 'Chocolate bean-to-bar', 'Marmitas premium', 'Maionese gourmet'].map((t) => (
            <Link key={t} to={`/busca?q=${t}`} className="whitespace-nowrap hover:text-laranja-500 transition-colors">
              {t}
            </Link>
          ))}
        </div>
      </div>

      {/* Gastronomia section */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-1 h-7 bg-verde-500 rounded-full" />
            <h2 className="text-xl font-bold text-gray-900">Gastronomia</h2>
          </div>
          <Link to="/gastronomia" className="flex items-center gap-1 text-sm text-verde-500 font-medium hover:text-verde-600 transition-colors">
            Ver tudo <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {gastroArticles.map((art) => (
            <ArticleCard key={art.id} article={art} />
          ))}
        </div>
      </section>

      {/* Newsletter banner */}
      <section className="bg-gradient-to-br from-verde-500 to-verde-600 rounded-2xl p-8 mb-12 flex flex-col md:flex-row items-center gap-6">
        <div className="flex-1">
          <p className="text-laranja-300 text-xs font-semibold uppercase tracking-widest mb-1">Newsletter Menu Executivo</p>
          <h2 className="text-2xl font-bold text-white leading-tight">
            Fique por dentro dos lançamentos e tendências do setor
          </h2>
          <p className="text-verde-100 text-sm mt-2">
            Curadoria semanal de notícias de gastronomia, varejo e food service direto no seu e-mail.
          </p>
        </div>
        <div className="w-full md:w-96">
          <NewsletterForm />
        </div>
      </section>

      {/* Guia de Lançamentos */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-1 h-7 bg-laranja-400 rounded-full" />
            <h2 className="text-xl font-bold text-gray-900">Guia de Lançamentos</h2>
          </div>
          <Link to="/lancamentos" className="flex items-center gap-1 text-sm text-laranja-400 font-medium hover:text-laranja-500 transition-colors">
            Ver tudo <ArrowRight size={14} />
          </Link>
        </div>

        {/* Featured lancamento */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          <div className="lg:col-span-3">
            <ArticleCard article={featuredLancamento} size="lg" />
          </div>
          <div className="lg:col-span-2 flex flex-col gap-4">
            {lancamentosArticles.filter((a) => a.id !== featuredLancamento.id).slice(0, 3).map((art) => (
              <ArticleCard key={art.id} article={art} layout="horizontal" />
            ))}
          </div>
        </div>
      </section>

      {/* Últimas notícias + Próximos Eventos */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-12">
        {/* Últimas */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-1 h-7 bg-gray-800 rounded-full" />
            <h2 className="text-xl font-bold text-gray-900">Últimas Notícias</h2>
          </div>
          <div className="space-y-4">
            {latestArticles.map((art) => (
              <ArticleCard key={art.id} article={art} layout="horizontal" />
            ))}
          </div>
        </div>

        {/* Eventos */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-1 h-7 bg-purple-500 rounded-full" />
              <h2 className="text-xl font-bold text-gray-900">Próximos Eventos</h2>
            </div>
            <Link to="/eventos" className="flex items-center gap-1 text-sm text-purple-500 font-medium hover:text-purple-600 transition-colors">
              Ver agenda <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {upcomingEvents.map((ev) => (
              <EventCard key={ev.id} event={ev} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
