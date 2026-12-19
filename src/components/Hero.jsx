import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { formatarPreco, gerarLinkWhatsApp } from '../utils/format';

export default function Hero({ loja, featuredItems, onSelectProduct, onExploreClick }) {
  // Seleciona até 3 peças de destaque para compor a vitrine editorial do Hero
  const showcase = featuredItems.slice(0, 3);
  const whatsappUrl = gerarLinkWhatsApp(
    loja.whatsapp,
    `Olá, ${loja.nome}! Gostaria de conhecer melhor as peças disponíveis no catálogo.`
  );

  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-gradient-to-b from-alabaster via-[#FDFBFA] to-white border-b border-hairline/70"
    >
      {/* Marca d'água sutil do coração lapidado (logo2.png) */}
      <img
        src="/assets/logos/logo2.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-24 -top-20 w-[420px] opacity-[0.035] rotate-12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-brand-soft/60 blur-3xl opacity-70"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Coluna Editorial Esquerda */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-gold" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-gold-dark font-semibold">
                Nova Coleção &bull; Pratas &amp; Semijoias
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[2.75rem] sm:text-6xl lg:text-[4.15rem] font-normal leading-[1.06] tracking-[-0.015em] text-ink"
            >
              O brilho que eterniza cada{' '}
              <span className="italic text-brand font-normal">detalhe</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="text-[15px] sm:text-base text-ink-muted leading-relaxed max-w-xl font-light"
            >
              Curadoria autoral de brincos, colares, fake piercings e semijoias com acabamento
              de alta joalheria. Peças delicadas, atemporais e luminosas criadas para acompanhar
              seus momentos mais especiais.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4 pt-1"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onExploreClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-brand hover:bg-brand-dark text-white text-xs uppercase tracking-[0.2em] font-medium shadow-[0_14px_30px_-12px_rgba(219,16,121,0.55)] transition-colors cursor-pointer"
              >
                <span>Explorar Coleção</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white border border-gold/70 hover:border-gold hover:bg-gold-soft/70 text-ink text-xs uppercase tracking-[0.18em] font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold-dark" />
                <span>Consultoria WhatsApp</span>
              </motion.a>
            </motion.div>

            {/* Selos de Confiança */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.36 }}
              className="pt-5 border-t border-hairline/80 grid grid-cols-3 gap-3 sm:gap-4 max-w-lg"
            >
              <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-1.5 sm:gap-2.5">
                <Sparkles className="w-4 h-4 text-gold shrink-0" strokeWidth={1.6} />
                <span className="text-[11px] sm:text-xs text-ink-muted leading-tight">
                  Banho Ouro 18k &amp; Zircônias
                </span>
              </div>
              <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-1.5 sm:gap-2.5">
                <ShieldCheck className="w-4 h-4 text-gold shrink-0" strokeWidth={1.6} />
                <span className="text-[11px] sm:text-xs text-ink-muted leading-tight">
                  Hipoalergênicas &amp; Níquel Free
                </span>
              </div>
              <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-1.5 sm:gap-2.5">
                <Star className="w-4 h-4 text-gold shrink-0" strokeWidth={1.6} />
                <span className="text-[11px] sm:text-xs text-ink-muted leading-tight">
                  Curadoria Exclusiva
                </span>
              </div>
            </motion.div>
          </div>

          {/* Coluna Vitrine Editorial Direita (Fundo Branco Puro nas fotos) */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 sm:gap-5 items-center">
              {/* Peça Principal */}
              {showcase[0] && (
                <motion.button
                  type="button"
                  onClick={() => onSelectProduct(showcase[0])}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="col-span-7 group relative bg-white rounded-2xl border border-gold/30 hover:border-gold shadow-[0_24px_60px_-28px_rgba(28,25,23,0.14)] overflow-hidden text-left transition-all duration-500 cursor-pointer"
                >
                  <div className="aspect-[3/4] w-full bg-white p-5 sm:p-7 flex items-center justify-center overflow-hidden">
                    <img
                      src={showcase[0].imagem}
                      alt={showcase[0].nome}
                      className="w-full h-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="px-4 sm:px-5 pb-4 pt-2 border-t border-hairline/60 bg-white">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-gold-dark font-medium">
                      Nova Coleção
                    </p>
                    <p className="font-serif text-base sm:text-lg text-ink truncate mt-0.5 group-hover:text-brand transition-colors">
                      {showcase[0].nome}
                    </p>
                    <p className="text-xs font-medium text-ink-muted mt-0.5">
                      {formatarPreco(showcase[0].preco)}
                    </p>
                  </div>
                </motion.button>
              )}

              {/* Duas peças secundárias empilhadas */}
              <div className="col-span-5 flex flex-col gap-4 sm:gap-5">
                {showcase.slice(1, 3).map((item, idx) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.24 + idx * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative bg-white rounded-2xl border border-hairline hover:border-gold/80 shadow-[0_20px_45px_-28px_rgba(28,25,23,0.12)] overflow-hidden text-left transition-all duration-500 cursor-pointer"
                  >
                    <div className="aspect-square w-full bg-white p-4 sm:p-5 flex items-center justify-center overflow-hidden">
                      <img
                        src={item.imagem}
                        alt={item.nome}
                        className="w-full h-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                    </div>
                    <div className="px-3.5 pb-3 pt-1.5 border-t border-hairline/50 bg-white">
                      <p className="font-serif text-sm sm:text-[15px] text-ink truncate group-hover:text-brand transition-colors">
                        {item.nome}
                      </p>
                      <p className="text-[11px] font-medium text-ink-muted">
                        {formatarPreco(item.preco)}
                      </p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
