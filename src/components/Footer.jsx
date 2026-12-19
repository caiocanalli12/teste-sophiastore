import { Instagram, MessageCircle, Sparkles } from 'lucide-react';
import { gerarLinkWhatsApp } from '../utils/format';

export default function Footer({ loja, categorias, onSelectCategory }) {
  const year = new Date().getFullYear();
  const whatsappUrl = gerarLinkWhatsApp(
    loja.whatsapp,
    `Olá, ${loja.nome}! Vim pelo site e gostaria de falar com o atendimento.`
  );

  const handleCatClick = (id) => {
    onSelectCategory(id);
    const el = document.getElementById('catalogo');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-white relative">
      <div className="h-[1px] w-full gold-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Coluna Marca com Logo Completa (logo1.png) */}
          <div className="md:col-span-5 space-y-5">
            <img
              src="/assets/logos/logo1.png"
              alt={`${loja.nome} — ${loja.subtitulo}`}
              className="h-24 sm:h-28 w-auto object-contain"
            />
            <p className="text-sm text-ink-muted font-light leading-relaxed max-w-sm">
              Pratas e semijoias escolhidas para celebrar a beleza em cada detalhe. Elegância
              contemporânea com atendimento próximo e personalizado.
            </p>
          </div>

          {/* Coluna Navegação */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-gold-dark font-semibold font-sans">
              Vitrine
            </h3>
            <ul className="space-y-2.5 text-sm text-ink-muted font-light">
              <li>
                <button
                  type="button"
                  onClick={() => handleCatClick('todas')}
                  className="hover:text-brand transition-colors cursor-pointer"
                >
                  Toda a Coleção
                </button>
              </li>
              {categorias.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => handleCatClick(cat.id)}
                    className="hover:text-brand transition-colors cursor-pointer inline-flex items-center gap-2"
                  >
                    <span>{cat.nome}</span>
                    {cat.itens.length === 0 && (
                      <span className="text-[10px] uppercase tracking-[0.14em] text-gold-dark bg-gold-soft px-2 py-0.5 rounded-full">
                        Em breve
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna Atendimento & Cuidados */}
          <div className="md:col-span-4 space-y-6">
            <div className="space-y-3">
              <h3 className="text-[11px] uppercase tracking-[0.24em] text-gold-dark font-semibold font-sans">
                Atendimento &amp; Contato
              </h3>
              <div className="space-y-2.5 text-sm">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-ink hover:text-brand transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-gold-dark shrink-0" />
                  <span>{loja.whatsappFormatado}</span>
                </a>
                <a
                  href={loja.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-ink hover:text-brand transition-colors"
                >
                  <Instagram className="w-4 h-4 text-gold-dark shrink-0" />
                  <span>{loja.instagram}</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-alabaster border border-hairline p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-gold-dark font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Cuidados com suas peças</span>
              </div>
              <p className="text-xs text-ink-muted font-light leading-relaxed">
                Evite contato direto com perfumes, cremes e água do mar. Guarde suas semijoias
                separadamente em local seco e limpe com flanela macia após o uso.
              </p>
            </div>
          </div>
        </div>

        {/* Barra Inferior */}
        <div className="mt-14 pt-6 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-subtle">
          <p>
            &copy; {year} {loja.nome} &mdash; {loja.subtitulo}. Todos os direitos reservados.
          </p>
          <p className="inline-flex items-center gap-1.5 text-ink-subtle">
            <span>Feito com cuidado</span>
            <span className="text-gold">&bull;</span>
            <span className="text-brand font-medium">{loja.instagram}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
