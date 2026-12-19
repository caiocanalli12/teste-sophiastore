import { motion } from 'framer-motion';
import { Eye, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatarPreco } from '../utils/format';

export default function ProductCard({ product, index, onQuickView }) {
  const { addItem } = useCart();
  const disponivel = Number(product.quantidadeDisponivel) > 0;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: Math.min((index % 4) * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col"
    >
      {/* Palco de Estúdio Branco Puro Uniforme */}
      <div className="relative aspect-square w-full rounded-xl bg-white border border-hairline/80 group-hover:border-gold/65 shadow-[0_8px_28px_-20px_rgba(28,25,23,0.12)] group-hover:shadow-[0_22px_50px_-24px_rgba(201,164,92,0.32)] overflow-hidden transition-all duration-500">
        {/* Badge de Esgotado */}
        {!disponivel && (
          <div className="absolute top-3 left-3 z-10">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-ink/85 text-white text-[10px] uppercase tracking-[0.16em] font-medium">
              Esgotado
            </span>
          </div>
        )}

        {/* Botão de Espiar no canto superior direito */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Visualização rápida de ${product.nome}`}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/95 border border-hairline hover:border-gold text-ink-muted hover:text-brand flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 translate-y-0 sm:-translate-y-1 sm:group-hover:translate-y-0 transition-all duration-300 shadow-xs cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
        </button>

        {/* Fotografia de Estúdio (fundo branco preservado intacto) */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="w-full h-full p-2.5 sm:p-3.5 flex items-center justify-center bg-white cursor-pointer"
          aria-label={`Ver detalhes de ${product.nome}`}
        >
          <img
            src={product.imagem}
            alt={product.nome}
            loading="lazy"
            className={`w-full h-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07] ${
              !disponivel ? 'opacity-55 grayscale-[30%]' : ''
            }`}
          />
        </button>

        {/* Barra de Ação Rápida ao passar o mouse (Desktop) */}
        <div className="hidden sm:flex absolute inset-x-3 bottom-3 z-10 gap-2 opacity-0 translate-y-2.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
          <button
            type="button"
            disabled={!disponivel}
            onClick={() => addItem(product, 1, false)}
            className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-full bg-ink/92 hover:bg-brand disabled:bg-ink/35 text-white text-[10px] uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer disabled:cursor-not-allowed shadow-md"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{disponivel ? 'Adicionar' : 'Indisponível'}</span>
          </button>
        </div>

        {/* Botão compacto para toque (Mobile) */}
        {disponivel && (
          <button
            type="button"
            onClick={() => addItem(product, 1, false)}
            aria-label={`Adicionar ${product.nome} à sacola`}
            className="sm:hidden absolute bottom-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center shadow-md active:scale-95 transition-transform"
          >
            <Plus className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Informações da Peça */}
      <div className="pt-3.5 px-1 text-center flex flex-col items-center flex-1">
        <span className="w-full truncate text-[10px] uppercase tracking-[0.16em] text-gold-dark/90 font-medium">
          {product.material}
        </span>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="mt-1 font-serif text-[1.12rem] sm:text-[1.22rem] leading-snug text-ink group-hover:text-brand transition-colors cursor-pointer line-clamp-2 min-h-[2.7rem]"
        >
          {product.nome}
        </button>

        <div className="mt-auto pt-1.5 flex items-center justify-center gap-2">
          <span className="text-sm sm:text-[15px] font-semibold tracking-wide text-ink">
            {formatarPreco(product.preco)}
          </span>
        </div>

        {disponivel && product.quantidadeDisponivel <= 3 && (
          <span className="mt-1 text-[11px] text-ink-subtle font-light">
            Últimas {product.quantidadeDisponivel}{' '}
            {product.quantidadeDisponivel === 1 ? 'unidade' : 'unidades'}
          </span>
        )}
      </div>
    </motion.article>
  );
}
