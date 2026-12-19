import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, Menu, Search, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar({
  loja,
  categorias,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}) {
  const { totalItems, setIsOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const navigateToCatalog = (categoryId) => {
    onSelectCategory(categoryId);
    setMobileMenuOpen(false);
    const el = document.getElementById('catalogo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Faixa superior minimalista */}
      <div className="bg-ink text-white/90 text-[11px] tracking-[0.16em] uppercase py-2 px-4 border-b border-gold/25">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 text-center">
          <Sparkles className="w-3 h-3 text-gold shrink-0 hidden sm:block" />
          <span className="truncate">
            Pratas e Semijoias selecionadas &bull; Atendimento exclusivo via WhatsApp
          </span>
          <Sparkles className="w-3 h-3 text-gold shrink-0 hidden sm:block" />
        </div>
      </div>

      {/* Navbar Principal */}
      <div
        className={`transition-all duration-500 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-gold/25 shadow-[0_10px_30px_-20px_rgba(28,25,23,0.18)]'
            : 'bg-white/90 backdrop-blur-sm border-hairline'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="h-20 sm:h-[88px] flex items-center justify-between gap-4">
            {/* Esquerda: Menu Mobile + Navegação Desktop */}
            <div className="flex items-center gap-6 flex-1">
              <button
                type="button"
                aria-label="Abrir menu"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="lg:hidden p-2 -ml-2 text-ink hover:text-brand transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <nav className="hidden lg:flex items-center gap-8" aria-label="Navegação principal">
                <button
                  type="button"
                  onClick={() => navigateToCatalog('todas')}
                  className={`relative py-1 text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer ${
                    activeCategory === 'todas'
                      ? 'text-brand'
                      : 'text-ink/80 hover:text-ink'
                  }`}
                >
                  Coleção
                  {activeCategory === 'todas' && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-gold"
                    />
                  )}
                </button>

                {categorias.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => navigateToCatalog(cat.id)}
                    className={`relative py-1 text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer ${
                      activeCategory === cat.id
                        ? 'text-brand'
                        : 'text-ink/80 hover:text-ink'
                    }`}
                  >
                    {cat.nome}
                    {activeCategory === cat.id && (
                      <motion.span
                        layoutId="navIndicator"
                        className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-gold"
                      />
                    )}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => scrollToSection('essencia')}
                  className="py-1 text-xs uppercase tracking-[0.18em] font-medium text-ink/80 hover:text-ink transition-colors cursor-pointer"
                >
                  Sobre
                </button>
              </nav>
            </div>

            {/* Centro: Logo Tipográfica Transparente (logo3.png) */}
            <a
              href="#topo"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center justify-center shrink-0 group"
              aria-label={`${loja.nome} — ${loja.subtitulo}`}
            >
              <img
                src="/assets/logos/logo3.png"
                alt={`${loja.nome} — ${loja.subtitulo}`}
                className={`w-auto max-w-[165px] sm:max-w-none object-contain transition-all duration-500 ${
                  scrolled ? 'h-8 sm:h-11' : 'h-9 sm:h-12'
                }`}
              />
            </a>

            {/* Direita: Busca, Instagram e Sacola */}
            <div className="flex items-center justify-end gap-2 sm:gap-4 flex-1">
              {/* Busca expansível desktop */}
              <div className="hidden md:flex items-center">
                <AnimatePresence initial={false}>
                  {searchOpen && (
                    <motion.div
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 210, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden mr-1"
                    >
                      <div className="relative flex items-center">
                        <input
                          ref={searchInputRef}
                          type="text"
                          value={searchQuery}
                          onChange={(e) => {
                            onSearchChange(e.target.value);
                            if (e.target.value.trim().length === 1) {
                              const el = document.getElementById('catalogo');
                              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }
                          }}
                          placeholder="Buscar peças..."
                          className="w-full bg-alabaster border border-gold/40 focus:border-brand rounded-full py-1.5 pl-3.5 pr-8 text-xs text-ink placeholder:text-ink-subtle outline-none transition-colors"
                        />
                        {searchQuery && (
                          <button
                            type="button"
                            onClick={() => onSearchChange('')}
                            className="absolute right-2.5 text-ink-subtle hover:text-ink cursor-pointer"
                            aria-label="Limpar busca"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                <button
                  type="button"
                  onClick={() => setSearchOpen((v) => !v)}
                  aria-label="Pesquisar no catálogo"
                  className="p-2 text-ink/80 hover:text-gold-dark transition-colors cursor-pointer"
                >
                  <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
                </button>
              </div>

              {/* Instagram */}
              <a
                href={loja.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${loja.instagram}`}
                className="hidden sm:flex p-2 text-ink/80 hover:text-brand transition-colors"
              >
                <Instagram className="w-[18px] h-[18px]" strokeWidth={1.6} />
              </a>

              {/* Sacola */}
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label={`Abrir sacola com ${totalItems} itens`}
                className="relative flex items-center gap-2 py-2 px-3 sm:px-4 rounded-full border border-hairline hover:border-gold/70 bg-white hover:bg-alabaster transition-all duration-300 cursor-pointer group"
              >
                <ShoppingBag
                  className="w-[18px] h-[18px] text-ink group-hover:text-brand transition-colors"
                  strokeWidth={1.6}
                />
                <span className="hidden sm:inline text-[11px] uppercase tracking-[0.16em] font-medium text-ink">
                  Sacola
                </span>
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0.65, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.65, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    className={`min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-semibold flex items-center justify-center ${
                      totalItems > 0
                        ? 'bg-brand text-white shadow-xs'
                        : 'bg-pearl text-ink-muted'
                    }`}
                  >
                    {totalItems}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-white border-b border-gold/25 shadow-lg"
          >
            <div className="px-5 py-6 space-y-5">
              {/* Busca mobile */}
              <div className="relative">
                <Search className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Buscar brincos, colares, piercings..."
                  className="w-full bg-alabaster border border-hairline focus:border-gold rounded-full py-2.5 pl-10 pr-9 text-sm text-ink outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-subtle"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-col divide-y divide-hairline/70">
                <button
                  type="button"
                  onClick={() => navigateToCatalog('todas')}
                  className="py-3.5 text-left text-xs uppercase tracking-[0.2em] font-medium text-ink hover:text-brand flex items-center justify-between"
                >
                  <span>Toda a Coleção</span>
                  <span className="text-gold text-sm">&rarr;</span>
                </button>
                {categorias.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => navigateToCatalog(cat.id)}
                    className="py-3.5 text-left text-xs uppercase tracking-[0.2em] font-medium text-ink hover:text-brand flex items-center justify-between"
                  >
                    <span>{cat.nome}</span>
                    <span className="text-[11px] text-ink-subtle normal-case tracking-normal">
                      {cat.itens.length > 0 ? `${cat.itens.length} peças` : 'Em breve'}
                    </span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => scrollToSection('essencia')}
                  className="py-3.5 text-left text-xs uppercase tracking-[0.2em] font-medium text-ink hover:text-brand flex items-center justify-between"
                >
                  <span>A Essência Sophia Store</span>
                  <span className="text-gold text-sm">&rarr;</span>
                </button>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-ink-muted">
                <a
                  href={loja.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-brand font-medium"
                >
                  <Instagram className="w-4 h-4" />
                  {loja.instagram}
                </a>
                <span>{loja.whatsappFormatado}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
