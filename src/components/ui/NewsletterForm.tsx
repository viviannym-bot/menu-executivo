import { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Por favor, insira um e-mail válido.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-4">
        <CheckCircle size={40} className="text-verde-400" />
        <p className="text-lg font-semibold text-verde-700">Inscrição confirmada!</p>
        <p className="text-sm text-gray-500 text-center">
          Você receberá as melhores notícias de gastronomia e lançamentos direto no seu e-mail.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(''); }}
            placeholder="seu@email.com.br"
            className="w-full pl-9 pr-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-verde-400 focus:border-transparent"
          />
        </div>
        <button
          type="submit"
          className="bg-laranja-400 hover:bg-laranja-500 text-white font-semibold px-6 py-3 rounded-lg text-sm transition-colors whitespace-nowrap"
        >
          Quero receber
        </button>
      </div>
      {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
      <p className="text-xs text-gray-400 mt-2">Sem spam. Cancele quando quiser.</p>
    </form>
  );
}
