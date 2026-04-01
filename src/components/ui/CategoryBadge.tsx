import { Category } from '../../types';

interface Props {
  category: Category;
  size?: 'sm' | 'md';
}

const labels: Record<Category, string> = {
  gastronomia: 'Gastronomia',
  lancamentos: 'Guia de Lançamentos',
  eventos: 'Eventos & Feiras',
  estabelecimentos: 'Estabelecimentos',
};

const colors: Record<Category, string> = {
  gastronomia: 'bg-verde-400 text-white',
  lancamentos: 'bg-laranja-400 text-white',
  eventos: 'bg-purple-500 text-white',
  estabelecimentos: 'bg-blue-500 text-white',
};

export default function CategoryBadge({ category, size = 'sm' }: Props) {
  return (
    <span
      className={`inline-block font-semibold uppercase tracking-wider rounded-sm ${colors[category]} ${
        size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1'
      }`}
    >
      {labels[category]}
    </span>
  );
}
