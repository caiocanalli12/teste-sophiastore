import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export default function CategoryStrip({ categorias, activeCategory, onSelectCategory }) {
  const handleSelect = (id) => {
    onSelectCategory(id);
    const el = document.getElementById('catalogo');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-gold-dark font-semibold">
              Categorias
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink mt-1.5">
              Curadoria por Estilo
            </h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md font-light">
            Explore nossas linhas selecionadas para realçar sua beleza natural em cada ocasião.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {categorias.map((cat, idx) => {
            const hasItems = cat.itens.length > 0;
            const previewItem = hasItems ? cat.itens[0] : null;
            const isActive = activeCategory === cat.id;

            return (
              <motion.button
                key={cat.id}
                type="button"
                onClick={() => handleSelect(cat.id)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative overflow-hidden rounded-2xl border text-left transition-all duration-500 cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'border-gold bg-alabaster shadow-[0_20px_45px_-28px_rgba(201,164,92,0.45)]'
                    : 'border-hairline hover:border-gold/70 bg-alabaster/60 hover:bg-alabaster'
                }`}
              >
                {/* Palco Visual Branco Puro no topo */}
                <div className="aspect-[4/3] w-full bg-white border-b border-hairline/70 flex items-center justify-center p-6 sm:p-7 relative overflow-hidden">
                  <span
                    className={`absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full font-semibold ${
                      hasItems
                        ? 'bg-white/95 text-gold-dark border border-gold/45 shadow-2xs'
                        : 'bg-brand-soft text-brand border border-brand-border'
                    }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    {hasItems
                      ? `${cat.itens.length} ${cat.itens.length === 1 ? 'peça' : 'peças'}`
                      : 'Em breve'}
                  </span>

                  {previewItem ? (
                    <img
                      src={previewItem.imagem}
                      alt={cat.nome}
                      className="w-full h-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center gap-2.5">
                      <img
                        src="/assets/logos/logo2.png"
                        alt="Sophia Store"
                        className="w-16 sm:w-20 h-auto opacity-85 transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="text-[10px] uppercase tracking-[0.2em] text-gold-dark font-medium">
                        Nova Curadoria
                      </span>
                    </div>
                  )}
                </div>

                {/* Texto */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-serif text-3xl text-ink group-hover:text-brand transition-colors">
                      {cat.nome}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-muted font-light mt-2 leading-relaxed">
                      {cat.descricao}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-ink group-hover:text-brand mt-5 transition-colors">
                    <span>{hasItems ? 'Ver vitrine' : 'Receber novidade'}</span>
                    <ArrowUpRight className="w-4 h-4 text-gold-dark transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
