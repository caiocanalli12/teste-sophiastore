import { useMemo, useState } from 'react';
import catalogo from './data/catalogo.json';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryStrip from './components/CategoryStrip';
import CatalogSection from './components/CatalogSection';
import BrandStory from './components/BrandStory';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import ToastNotification from './components/ToastNotification';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function Storefront() {
  const [activeCategory, setActiveCategory] = useState('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const { loja, categorias } = catalogo;

  const allProducts = useMemo(
    () =>
      categorias.flatMap((cat) =>
        cat.itens.map((item) => ({
          ...item,
          categoriaId: cat.id,
          categoriaNome: cat.nome,
        }))
      ),
    [categorias]
  );

  // Peças exibidas no mosaico editorial do Hero (1 de cada categoria)
  const featuredItems = useMemo(() => {
    const preferredIds = ['brinco-01', 'colar-02', 'piercing-06'];
    const picked = preferredIds
      .map((id) => allProducts.find((p) => p.id === id))
      .filter(Boolean);
    return picked.length === 3 ? picked : allProducts.slice(0, 3);
  }, [allProducts]);

  const galleryPreview = useMemo(() => {
    const preferredIds = ['brinco-14', 'colar-04', 'piercing-01', 'colar-01'];
    const picked = preferredIds
      .map((id) => allProducts.find((p) => p.id === id))
      .filter(Boolean);
    return picked.length >= 4 ? picked : allProducts.slice(0, 4);
  }, [allProducts]);

  const scrollToCatalog = () => {
    const el = document.getElementById('catalogo');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink">
      <Navbar
        loja={loja}
        categorias={categorias}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        <Hero
          loja={loja}
          featuredItems={featuredItems}
          onSelectProduct={setSelectedProduct}
          onExploreClick={scrollToCatalog}
        />

        <CategoryStrip
          categorias={categorias}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        <CatalogSection
          loja={loja}
          categorias={categorias}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onQuickView={setSelectedProduct}
        />

        <BrandStory
          loja={loja}
          previewItems={galleryPreview}
          onQuickView={setSelectedProduct}
        />
      </main>

      <Footer
        loja={loja}
        categorias={categorias}
        onSelectCategory={setActiveCategory}
      />

      <ProductModal
        product={selectedProduct}
        loja={loja}
        onClose={() => setSelectedProduct(null)}
      />

      <CartDrawer loja={loja} />
      <ToastNotification />
      <FloatingWhatsApp loja={loja} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Storefront />
    </CartProvider>
  );
}
