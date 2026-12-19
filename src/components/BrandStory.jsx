import { motion } from 'framer-motion';
import { Gem, HeartHandshake, Instagram, ShieldCheck, Sparkles } from 'lucide-react';

const PILLARS = [
  {
    icon: Gem,
    title: 'Acabamento de Alta Joalheria',
    description:
      'Semijoias com banho de ouro 18k, cravação delicada de zircônias e brilho pensado para durar.',
  },
  {
    icon: ShieldCheck,
    title: 'Conforto & Qualidade',
    description:
      'Peças selecionadas com cuidado, leves para o uso diário e acabamento hipoalergênico.',
  },
  {
    icon: HeartHandshake,
    title: 'Atendimento Personalizado',
    description:
      'Consultoria próxima e dedicada pelo WhatsApp para ajudar você a escolher o presente ou combinação ideal.',
  },
];

export default function BrandStory({ loja, previewItems, onQuickView }) {
  const gallery = previewItems.slice(0, 4);

  return (
    <section
      id="essencia"
      className="py-20 sm:py-28 bg-alabaster border-t border-b border-hairline/80 scroll-mt-20 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Essência */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto"
        >
          <img
            src="/assets/logos/logo2.png"
            alt="Emblema Sophia Store"
            className="w-14 h-auto mx-auto mb-5"
          />
          <span className="text-[11px] uppercase tracking-[0.28em] text-gold-dark font-semibold">
            A Essência Sophia Store
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-ink mt-2">
            Delicadeza, brilho e identidade em cada peça
          </h2>
          <p className="text-sm sm:text-base text-ink-muted font-light mt-4 leading-relaxed">
            Na {loja.nome}, cada joia é escolhida com olhar atento aos detalhes — do polimento
            espelhado às microzircônias lapidadas — para traduzir elegância feminina no dia a dia e
            em celebrações inesquecíveis.
          </p>
        </motion.div>

        {/* Pilares */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-14">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="rounded-2xl bg-white border border-hairline hover:border-gold/60 p-7 sm:p-8 text-center transition-colors duration-500 shadow-[0_14px_40px_-30px_rgba(28,25,23,0.12)]"
              >
                <div className="w-12 h-12 rounded-full bg-gold-soft border border-gold/40 flex items-center justify-center mx-auto mb-5 text-gold-dark">
                  <Icon className="w-5 h-5" strokeWidth={1.6} />
                </div>
                <h3 className="font-serif text-2xl text-ink">{pillar.title}</h3>
                <p className="text-sm text-ink-muted font-light mt-2.5 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bloco Instagram */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mt-16 rounded-3xl bg-white border border-gold/30 p-7 sm:p-10 shadow-[0_20px_50px_-34px_rgba(28,25,23,0.14)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-brand font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
                <span>Acompanhe no Instagram</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl text-ink mt-1.5">
                {loja.instagram}
              </h3>
              <p className="text-sm text-ink-muted font-light mt-1.5">
                Novidades, inspirações de combinações e lançamentos da semana em primeira mão.
              </p>
            </div>

            <a
              href={loja.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-ink hover:bg-brand text-white text-xs uppercase tracking-[0.18em] font-medium transition-colors shrink-0"
            >
              <Instagram className="w-4 h-4" />
              <span>Seguir no Instagram</span>
            </a>
          </div>

          {/* Mini Galeria Editorial */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {gallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onQuickView(item)}
                className="group relative aspect-square rounded-xl bg-white border border-hairline hover:border-gold/70 p-4 flex items-center justify-center overflow-hidden transition-all duration-500 cursor-pointer"
              >
                <img
                  src={item.imagem}
                  alt={item.nome}
                  loading="lazy"
                  className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/5 transition-colors flex items-end justify-center p-3">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] uppercase tracking-[0.16em] bg-white/95 text-ink px-3 py-1 rounded-full border border-gold/40 shadow-xs truncate max-w-full">
                    {item.nome}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
