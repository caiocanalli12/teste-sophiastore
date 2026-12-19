import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatarPreco, gerarLinkWhatsApp } from '../utils/format';

export default function ProductModal({ product, loja, onClose }) {
  const { addItem } = useCart();
  const [quantidade, setQuantidade] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setQuantidade(1);
    setAddedFeedback(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  const maxStock = Math.max(0, Number(product?.quantidadeDisponivel) || 0);
  const disponivel = maxStock > 0;

  const handleAdd = () => {
    if (!product || !disponivel) return;
    addItem(product, quantidade, false);
    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
    }, 1400);
  };

  const handleBuyAndOpenCart = () => {
    if (!product || !disponivel) return;
    addItem(product, quantidade, true);
    onClose();
  };

  const whatsappUrl = product
    ? gerarLinkWhatsApp(
        loja.whatsapp,
        `Olá, ${loja.nome}! Tenho interesse na peça "${product.nome}" (${formatarPreco(
          product.preco
        )}). Poderia me passar mais detalhes?`
      )
    : '#';

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/45 backdrop-blur-[3px]"
          />

          {/* Cartão Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-gold/35 shadow-[0_32px_90px_-24px_rgba(28,25,23,0.38)]"
          >
            {/* Fechar */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar visualização rápida"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/95 border border-hairline hover:border-gold text-ink-muted hover:text-brand flex items-center justify-center transition-colors shadow-xs cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Esquerda: Palco Studio Branco Puro */}
              <div className="md:col-span-6 bg-white p-6 sm:p-12 flex items-center justify-center relative border-b md:border-b-0 md:border-r border-hairline/80 min-h-[230px] sm:min-h-[420px]">
                <img
                  src={product.imagem}
                  alt={product.nome}
                  className="w-full max-h-[240px] sm:max-h-[380px] object-contain transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Direita: Detalhes da Peça */}
              <div className="md:col-span-6 p-6 sm:p-9 flex flex-col justify-between bg-alabaster/35">
                <div>
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-gold-dark font-semibold">
                    <span>{product.categoriaNome || 'Coleção'}</span>
                    <span className="text-gold-light">&bull;</span>
                    <span className="text-ink-subtle font-normal normal-case tracking-normal">
                      Ref. {product.id}
                    </span>
                  </div>

                  <h3
                    id="modal-product-title"
                    className="font-serif text-3xl sm:text-[2.15rem] leading-tight text-ink mt-2"
                  >
                    {product.nome}
                  </h3>

                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="text-2xl font-semibold tracking-tight text-ink">
                      {formatarPreco(product.preco)}
                    </span>
                    <span
                      className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                        disponivel
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                          : 'bg-neutral-100 text-neutral-500 border border-neutral-200'
                      }`}
                    >
                      {disponivel
                        ? `${maxStock} ${maxStock === 1 ? 'disponível' : 'disponíveis'}`
                        : 'Esgotado'}
                    </span>
                  </div>

                  <div className="my-5 h-[1px] w-full gold-divider" />

                  <p className="text-sm text-ink-muted leading-relaxed font-light">
                    {product.descricao}
                  </p>

                  {/* Ficha Rápida */}
                  <div className="mt-5 space-y-2.5 rounded-2xl bg-white border border-hairline/90 p-4">
                    <div className="flex items-start gap-2.5 text-xs">
                      <Sparkles className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <div>
                        <span className="text-ink-subtle uppercase tracking-[0.12em] text-[10px] block">
                          Composição
                        </span>
                        <span className="text-ink font-medium">{product.material}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs">
                      <ShieldCheck className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <div>
                        <span className="text-ink-subtle uppercase tracking-[0.12em] text-[10px] block">
                          Qualidade Sophia Store
                        </span>
                        <span className="text-ink-muted">
                          Acabamento hipoalergênico e embalagem presenteável
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Controles de Compra */}
                <div className="mt-7 space-y-3">
                  {disponivel && (
                    <div className="flex items-center gap-3">
                      <div className="inline-flex items-center rounded-full border border-hairline bg-white px-1.5 py-1">
                        <button
                          type="button"
                          onClick={() => setQuantidade((q) => Math.max(1, q - 1))}
                          aria-label="Diminuir quantidade"
                          className="w-8 h-8 rounded-full flex items-center justify-center text-ink-muted hover:text-brand hover:bg-alabaster transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold text-ink">
                          {quantidade}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantidade((q) => Math.min(maxStock, q + 1))}
                          aria-label="Aumentar quantidade"
                          className="w-8 h-8 rounded-full flex items-center justify-center text-ink-muted hover:text-brand hover:bg-alabaster transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={handleAdd}
                        className={`flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-all cursor-pointer ${
                          addedFeedback
                            ? 'bg-emerald-600 text-white'
                            : 'bg-brand hover:bg-brand-dark text-white shadow-[0_12px_26px_-12px_rgba(219,16,121,0.55)]'
                        }`}
                      >
                        {addedFeedback ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Adicionado à Sacola</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4" />
                            <span>Adicionar à Sacola</span>
                          </>
                        )}
                      </motion.button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {disponivel && (
                      <button
                        type="button"
                        onClick={handleBuyAndOpenCart}
                        className="w-full py-3 px-4 rounded-full bg-ink hover:bg-ink/90 text-white text-[11px] uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer"
                      >
                        Ver Sacola Agora
                      </button>
                    )}

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-white border border-gold/70 hover:bg-gold-soft text-ink text-[11px] uppercase tracking-[0.16em] font-medium transition-colors ${
                        !disponivel ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <MessageCircle className="w-4 h-4 text-gold-dark" />
                      <span>Dúvidas no WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
