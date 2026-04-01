import { Link } from 'react-router-dom';
import { Instagram, Twitter, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-verde-600 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-laranja-400 rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-white font-extrabold text-xs leading-none tracking-tight">ME</span>
              </div>
              <span className="text-xl font-extrabold">Menu <span className="text-laranja-300">Executivo</span></span>
            </div>
            <p className="text-verde-200 text-sm leading-relaxed mb-4">
              O portal de referência em gastronomia, lançamentos do varejo e food service para profissionais e entusiastas do setor.
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-verde-200 hover:text-laranja-300 transition-colors"><Instagram size={18} /></a>
              <a href="#" className="text-verde-200 hover:text-laranja-300 transition-colors"><Twitter size={18} /></a>
              <a href="#" className="text-verde-200 hover:text-laranja-300 transition-colors"><Youtube size={18} /></a>
            </div>
          </div>

          {/* Editorias */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-verde-200 mb-3">Editorias</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/gastronomia" className="text-verde-100 hover:text-laranja-300 transition-colors">Gastronomia</Link></li>
              <li><Link to="/lancamentos" className="text-verde-100 hover:text-laranja-300 transition-colors">Guia de Lançamentos</Link></li>
              <li><Link to="/eventos" className="text-verde-100 hover:text-laranja-300 transition-colors">Eventos & Feiras</Link></li>
              <li><Link to="/estabelecimentos" className="text-verde-100 hover:text-laranja-300 transition-colors">Guia de Estabelecimentos</Link></li>
            </ul>
          </div>

          {/* Temas */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-verde-200 mb-3">Temas</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/busca?q=tendências" className="text-verde-100 hover:text-laranja-300 transition-colors">Tendências</Link></li>
              <li><Link to="/busca?q=chefs" className="text-verde-100 hover:text-laranja-300 transition-colors">Chefs & Restaurantes</Link></li>
              <li><Link to="/busca?q=varejo" className="text-verde-100 hover:text-laranja-300 transition-colors">Varejo Alimentar</Link></li>
              <li><Link to="/busca?q=food-service" className="text-verde-100 hover:text-laranja-300 transition-colors">Food Service</Link></li>
              <li><Link to="/busca?q=plant-based" className="text-verde-100 hover:text-laranja-300 transition-colors">Plant-Based</Link></li>
              <li><Link to="/busca?q=premium" className="text-verde-100 hover:text-laranja-300 transition-colors">Produtos Premium</Link></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-verde-200 mb-3">Contato</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-verde-100">
                <Mail size={14} />
                <span>menuexecutivo@outlook.com.br</span>
              </li>
            </ul>
            <div className="mt-4 p-3 bg-verde-700 rounded-lg">
              <p className="text-xs text-verde-200 font-medium">Anuncie no Menu Executivo</p>
              <p className="text-xs text-verde-300 mt-1">Alcance profissionais do setor alimentício em todo o Brasil.</p>
              <a href="mailto:menuexecutivo@outlook.com.br" className="mt-2 inline-block text-xs text-laranja-300 hover:text-laranja-200 font-medium transition-colors">
                menuexecutivo@outlook.com.br
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-verde-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-verde-300">&copy; 2026 Menu Executivo. Todos os direitos reservados.</p>
          <div className="flex gap-4 text-xs text-verde-300">
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
