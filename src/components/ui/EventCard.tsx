import { Calendar, MapPin, ExternalLink } from 'lucide-react';
import { Event } from '../../types';

interface Props {
  event: Event;
}

function formatDate(start: string, end: string): string {
  const s = new Date(start);
  const e = new Date(end);
  const opts: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short' };
  if (start === end) return s.toLocaleDateString('pt-BR', { ...opts, year: 'numeric' });
  return `${s.toLocaleDateString('pt-BR', opts)} – ${e.toLocaleDateString('pt-BR', { ...opts, year: 'numeric' })}`;
}

export default function EventCard({ event }: Props) {
  const monthAbbr = new Date(event.startDate).toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '').toUpperCase();
  const day = new Date(event.startDate).getDate();

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col">
      <div className="relative h-40 overflow-hidden">
        <img
          src={event.imageUrl}
          alt={event.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 bg-white rounded-lg shadow-md text-center px-3 py-1.5 min-w-[52px]">
          <p className="text-[10px] font-bold text-laranja-400 uppercase tracking-wider">{monthAbbr}</p>
          <p className="text-2xl font-bold text-gray-900 leading-tight">{day}</p>
        </div>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex flex-wrap gap-1 mb-2">
          {event.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="text-[10px] bg-gray-100 text-gray-500 rounded-sm px-1.5 py-0.5 font-medium uppercase tracking-wide">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-bold text-gray-900 leading-snug text-base mb-1">{event.name}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 flex-1">{event.description}</p>
        <div className="mt-3 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <Calendar size={12} />
            <span>{formatDate(event.startDate, event.endDate)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <MapPin size={12} />
            <span>{event.location} — {event.city}</span>
          </div>
        </div>
        {event.url && (
          <a
            href={event.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center gap-1.5 text-xs font-semibold text-verde-500 hover:text-verde-600 border border-verde-300 hover:border-verde-400 rounded-lg py-2 transition-colors"
          >
            <ExternalLink size={12} />
            Saiba mais
          </a>
        )}
      </div>
    </div>
  );
}
