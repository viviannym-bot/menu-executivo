import { events } from '../data/events';
import EventCard from '../components/ui/EventCard';
import NewsletterForm from '../components/ui/NewsletterForm';

export default function Eventos() {
  const sorted = [...events].sort((a, b) => a.startDate.localeCompare(b.startDate));

  // Group by month
  const grouped: Record<string, typeof events> = {};
  sorted.forEach((ev) => {
    const month = new Date(ev.startDate).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    const key = month.charAt(0).toUpperCase() + month.slice(1);
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(ev);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="relative rounded-2xl overflow-hidden mb-8 h-48 flex items-end">
        <img
          src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80"
          alt="Eventos e Feiras"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 to-transparent" />
        <div className="relative p-8">
          <h1 className="text-3xl font-bold text-white">Eventos & Feiras</h1>
          <p className="text-gray-300 text-sm mt-1 max-w-lg">
            Agenda completa de feiras do setor, festivais gastronômicos e eventos de food service no Brasil.
          </p>
        </div>
      </div>

      {Object.entries(grouped).map(([month, evs]) => (
        <section key={month} className="mb-10">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-1 h-7 bg-purple-500 rounded-full" />
            <h2 className="text-lg font-bold text-gray-900">{month}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {evs.map((ev) => (
              <EventCard key={ev.id} event={ev} />
            ))}
          </div>
        </section>
      ))}

      {/* Newsletter CTA */}
      <section className="bg-purple-50 border border-purple-100 rounded-2xl p-8 mt-4 flex flex-col md:flex-row items-center gap-6">
        <div className="flex-1">
          <p className="text-purple-500 text-xs font-semibold uppercase tracking-widest mb-1">Agenda do Setor</p>
          <h3 className="text-xl font-bold text-gray-900">Receba a agenda de feiras e eventos por e-mail</h3>
          <p className="text-sm text-gray-500 mt-1">Não perca nenhuma oportunidade de networking e negócios.</p>
        </div>
        <div className="w-full md:w-96">
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
