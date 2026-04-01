import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/busca?q=${encodeURIComponent(searchTerm.trim())}`);
      setSearchOpen(false);
      setSearchTerm('');
    }
  };

  const navLinks = [
    { label: 'Gastronomia', path: '/gastronomia' },
    { label: 'Guia de Lançamentos', path: '/lancamentos' },
    { label: 'Eventos & Feiras', path: '/eventos' },
    { label: 'Guia de Estabelecimentos', path: '/estabelecimentos' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      {/* Top bar */}
      <div className="bg-verde-500 text-white text-xs text-center py-1.5 font-medium tracking-wide">
        Portal de referência em gastronomia e lançamentos do varejo & food service
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-laranja-400 rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-white font-extrabold text-sm leading-none tracking-tight">ME</span>
            </div>
            <div className="leading-tight">
              <span className="text-2xl font-extrabold text-verde-500 tracking-tight">Menu </span>
              <span className="text-2xl font-extrabold text-laranja-400 tracking-tight">Executivo</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-verde-500 hover:bg-verde-50 rounded-md transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search toggle */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-gray-600 hover:text-verde-500 hover:bg-verde-50 rounded-full transition-colors"
              aria-label="Buscar"
            >
              <Search size={20} />
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-verde-500 rounded-full transition-colors"
              aria-label="Menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="pb-3">
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                autoFocus
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar artigos, temas, chefs, marcas..."
                className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-verde-400"
              />
              <button
                type="submit"
                className="bg-verde-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-verde-600 transition-colors"
              >
                Buscar
              </button>
            </form>
          </div>
        )}

        {/* Mobile nav */}
        {menuOpen && (
          <nav className="md:hidden pb-4 border-t border-gray-100 pt-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-verde-500 hover:bg-verde-50 rounded-md transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
