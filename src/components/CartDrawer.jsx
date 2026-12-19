import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatarPreco, gerarLinkWhatsApp } from '../utils/format';

export default function CartDrawer({ loja }) {
  const {
    items,
    isOpen,
    setIsOpen,
    updateQuantity,
    removeItem,
    clearCart,
    totalItems,
    subtotal,
  } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, setIsOpen]);

  const buildOrderMessage = () => {
    const lines = [
      `Olá, *${loja.nome}*! Gostaria de finalizar meu pedido com as peças abaixo:`,
      '',
      ...items.map(
        (item, idx) =>
          `${idx + 1}. *${item.nome}* — Qtd: ${item.quantidade} (${formatarPreco(
            item.preco
          )} cada)`
      ),
      '',
      `*Total estimado:* ${formatarPreco(subtotal)}`,
      '',
      'Poderia me confirmar disponibilidade e formas de pagamento?',
    ];
    return lines.join('\n');
  };

  const checkoutUrl = gerarLinkWhatsApp(loja.whatsapp, buildOrderMessage());

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Sacola de compras"
        >
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
          />

          {/* Painel Lateral */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-[-24px_0_70px_-20px_rgba(28,25,23,0.25)] border-l border-gold/30"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-hairline flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand-soft border border-brand-border flex items-center justify-center text-brand">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-ink leading-none">Sua Sacola</h2>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-ink-subtle mt-1">
                    {totalItems} {totalItems === 1 ? 'peça selecionada' : 'peças selecionadas'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Fechar sacola"
                className="w-9 h-9 rounded-full border border-hairline hover:border-gold text-ink-muted hover:text-brand flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Conteúdo */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                  <img
                    src="/assets/logos/logo2.png"
                    alt="Sophia Store"
                    className="w-16 h-auto opacity-80 mb-5"
                  />
                  <h3 className="font-serif text-2xl text-ink">Sua sacola está vazia</h3>
                  <p className="text-sm text-ink-muted font-light mt-2 max-w-xs leading-relaxed">
                    Explore nossa vitrine de pratas e semijoias e escolha as peças que combinam com
                    você.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      const el = document.getElementById('catalogo');
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="mt-7 px-7 py-3.5 rounded-full bg-brand hover:bg-brand-dark text-white text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
                  >
                    Explorar Vitrine
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-hairline/80">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 30 }}
                        transition={{ duration: 0.25 }}
                        className="py-4 first:pt-0 flex gap-4"
                      >
                        {/* Miniatura fundo branco puro */}
                        <div className="w-20 h-24 rounded-xl bg-white border border-hairline p-2 flex items-center justify-center shrink-0">
                          <img
                            src={item.imagem}
                            alt={item.nome}
                            className="w-full h-full object-contain"
                          />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-serif text-[17px] leading-snug text-ink truncate">
                                {item.nome}
                              </p>
                              <p className="text-[11px] text-gold-dark truncate mt-0.5">
                                {item.material}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remover ${item.nome}`}
                              className="p-1 text-ink-subtle hover:text-brand transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="inline-flex items-center rounded-full border border-hairline bg-alabaster/70">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, -1)}
                                aria-label="Diminuir quantidade"
                                className="w-7 h-7 flex items-center justify-center text-ink-muted hover:text-brand cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold text-ink">
                                {item.quantidade}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, 1)}
                                disabled={item.quantidade >= item.quantidadeDisponivel}
                                aria-label="Aumentar quantidade"
                                className="w-7 h-7 flex items-center justify-center text-ink-muted hover:text-brand disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="text-sm font-semibold text-ink">
                              {formatarPreco((Number(item.preco) || 0) * item.quantidade)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Rodapé da Sacola */}
            {items.length > 0 && (
              <div className="p-6 bg-alabaster border-t border-gold/30 space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] text-ink-muted font-medium">
                    Subtotal
                  </span>
                  <span className="font-serif text-2xl font-semibold text-ink">
                    {formatarPreco(subtotal)}
                  </span>
                </div>

                <p className="text-[11px] text-ink-subtle leading-relaxed">
                  Finalize diretamente pelo WhatsApp da {loja.nome} para atendimento personalizado,
                  combinar pagamento e entrega.
                </p>

                <motion.a
                  whileTap={{ scale: 0.98 }}
                  href={checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-full bg-brand hover:bg-brand-dark text-white text-xs uppercase tracking-[0.2em] font-medium shadow-[0_14px_28px_-12px_rgba(219,16,121,0.55)] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Finalizar no WhatsApp</span>
                </motion.a>

                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full text-center text-[11px] uppercase tracking-[0.16em] text-ink-subtle hover:text-brand transition-colors cursor-pointer"
                >
                  Limpar sacola
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
