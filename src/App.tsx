import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Gastronomia from './pages/Gastronomia';
import GuiaLancamentos from './pages/GuiaLancamentos';
import Eventos from './pages/Eventos';
import GuiaEstabelecimentos from './pages/GuiaEstabelecimentos';
import ArticlePage from './pages/ArticlePage';
import SearchResults from './pages/SearchResults';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gastronomia" element={<Gastronomia />} />
            <Route path="/lancamentos" element={<GuiaLancamentos />} />
            <Route path="/eventos" element={<Eventos />} />
            <Route path="/estabelecimentos" element={<GuiaEstabelecimentos />} />
            <Route path="/artigo/:slug" element={<ArticlePage />} />
            <Route path="/busca" element={<SearchResults />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
