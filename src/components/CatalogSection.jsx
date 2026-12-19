import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpDown, MessageCircle, SearchX, X } from 'lucide-react';
import ProductCard from './ProductCard';
import { gerarLinkWhatsApp } from '../utils/format';

export default function CatalogSection({
  loja,
  categorias,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onClearSearch,
  onQuickView,
}) {
  const [sortBy, setSortBy] = useState('padrao');

  const currentCategoryObj = useMemo(
    () => categorias.find((c) => c.id === activeCategory) || null,
    [categorias, activeCategory]
  );

  // Achata e filtra dinamicamente os produtos diretamente do catalogo.json
  const filteredProducts = useMemo(() => {
    const source =
      activeCategory === 'todas'
        ? categorias.flatMap((cat) =>
            cat.itens.map((item) => ({
              ...item,
              categoriaId: cat.id,
              categoriaNome: cat.nome,
            }))
          )
        : (currentCategoryObj?.itens || []).map((item) => ({
            ...item,
            categoriaId: currentCategoryObj.id,
            categoriaNome: currentCategoryObj.nome,
          }));

    let result = source;

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (item) =>
          item.nome.toLowerCase().includes(q) ||
          (item.descricao || '').toLowerCase().includes(q) ||
          (item.material || '').toLowerCase().includes(q) ||
          (item.categoriaNome || '').toLowerCase().includes(q)
      );
    }

    const sorted = [...result];
    if (sortBy === 'nome') {
      sorted.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    } else if (sortBy === 'menor-preco') {
      sorted.sort((a, b) => (Number(a.preco) || 0) - (Number(b.preco) || 0));
    } else if (sortBy === 'maior-preco') {
      sorted.sort((a, b) => (Number(b.preco) || 0) - (Number(a.preco) || 0));
    }

    return sorted;
  }, [categorias, activeCategory, currentCategoryObj, searchQuery, sortBy]);

  const isEmptyCategory =
    activeCategory !== 'todas' &&
    (currentCategoryObj?.itens?.length || 0) === 0 &&
    !searchQuery.trim();

  const tabs = [
    {
      id: 'todas',
      nome: 'Todas as Peças',
      count: categorias.reduce((sum, c) => sum + c.itens.length, 0),
    },
    ...categorias.map((c) => ({ id: c.id, nome: c.nome, count: c.itens.length })),
  ];

  return (
    <section id="catalogo" className="py-16 sm:py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Cabeçalho Editorial da Vitrine */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-[11px] uppercase tracking-[0.28em] text-gold-dark font-semibold">
            Vitrine Oficial
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-ink mt-2">
            {activeCategory === 'todas'
              ? 'Nossa Coleção'
              : currentCategoryObj?.nome || 'Catálogo'}
          </h2>
          <p className="text-sm sm:text-[15px] text-ink-muted font-light mt-3 leading-relaxed">
            {activeCategory === 'todas'
              ? 'Peças fotografadas com fidelidade de estúdio para você admirar cada cravação, banho e acabamento.'
              : currentCategoryObj?.descricao}
          </p>

          {/* Divisor elegante com ícone coração lapidado (logo2.png) */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <span className="h-[1px] w-20 gold-divider" />
            <img
              src="/assets/logos/logo2.png"
              alt=""
              aria-hidden="true"
              className="w-6 h-auto opacity-85"
            />
            <span className="h-[1px] w-20 gold-divider" />
          </div>
        </motion.div>

        {/* Barra de Filtros e Ordenação */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 mb-10 border-b border-hairline">
          {/* Abas de Categoria */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {tabs.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectCategory(tab.id)}
                  className={`relative px-4 sm:px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'text-ink-muted hover:text-ink bg-alabaster hover:bg-pearl border border-hairline/80'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeCatalogTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-brand shadow-[0_8px_20px_-8px_rgba(219,16,121,0.55)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <span>{tab.nome}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        active ? 'bg-white/20 text-white' : 'bg-white text-ink-subtle'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Controles Direita */}
          <div className="flex flex-wrap items-center gap-3">
            {searchQuery.trim() && (
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-brand-soft border border-brand-border text-xs text-brand font-medium">
                Busca: &ldquo;{searchQuery}&rdquo;
                <button
                  type="button"
                  onClick={onClearSearch}
                  aria-label="Limpar busca"
                  className="hover:text-brand-dark cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            <div className="relative inline-flex items-center">
              <ArrowUpDown className="w-3.5 h-3.5 text-gold-dark absolute left-3.5 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Ordenar peças"
                className="appearance-none bg-white border border-hairline hover:border-gold/60 rounded-full pl-9 pr-8 py-2 text-xs text-ink outline-none cursor-pointer transition-colors"
              >
                <option value="padrao">Ordenar: Padrão</option>
                <option value="nome">Nome (A–Z)</option>
                <option value="menor-preco">Menor Preço</option>
                <option value="maior-preco">Maior Preço</option>
              </select>
            </div>
          </div>
        </div>

        {/* Grade de Produtos ou Estados Vazios */}
        <AnimatePresence mode="wait">
          {isEmptyCategory ? (
            <motion.div
              key="empty-category"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl bg-alabaster border border-gold/35 p-10 sm:p-16 text-center max-w-3xl mx-auto relative overflow-hidden"
            >
              <div className="relative z-10 flex flex-col items-center">
                <img
                  src="/assets/logos/logo2.png"
                  alt="Sophia Store"
                  className="w-16 h-auto mb-6 opacity-90"
                />
                <span className="text-[11px] uppercase tracking-[0.26em] text-gold-dark font-semibold">
                  Em Breve na Vitrine
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-ink mt-2">
                  Coleção de {currentCategoryObj?.nome}
                </h3>
                <p className="text-sm sm:text-base text-ink-muted font-light mt-3 max-w-lg leading-relaxed">
                  Estamos preparando uma seleção exclusiva de{' '}
                  {currentCategoryObj?.nome.toLowerCase()} com o mesmo padrão de brilho e
                  delicadeza. Fale com a nossa equipe no WhatsApp para ver novidades em
                  primeira mão.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={gerarLinkWhatsApp(
                      loja.whatsapp,
                      `Olá, ${loja.nome}! Gostaria de ser avisada assim que a coleção de ${currentCategoryObj?.nome} chegar.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-brand hover:bg-brand-dark text-white text-xs uppercase tracking-[0.18em] font-medium shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Avise-me no WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('brincos')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-gold/60 hover:bg-gold-soft text-ink text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
                  >
                    <span>Explorar Brincos</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ) : filteredProducts.length === 0 ? (
            <motion.div
              key="no-results"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="py-16 text-center max-w-md mx-auto"
            >
              <div className="w-14 h-14 rounded-full bg-alabaster border border-hairline flex items-center justify-center mx-auto mb-4 text-gold-dark">
                <SearchX className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl text-ink">Nenhuma peça encontrada</h3>
              <p className="text-sm text-ink-muted font-light mt-2">
                Não encontramos resultados para os filtros selecionados. Tente limpar a busca ou
                visualizar toda a coleção.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClearSearch();
                  onSelectCategory('todas');
                }}
                className="mt-6 px-6 py-3 rounded-full bg-ink hover:bg-brand text-white text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
              >
                Limpar Filtros
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`${activeCategory}-${sortBy}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-9 sm:gap-x-7 sm:gap-y-12"
            >
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  onQuickView={onQuickView}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
