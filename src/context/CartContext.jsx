import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import catalogo from '../data/catalogo.json';

const CartContext = createContext(null);
const STORAGE_KEY = 'sophia-store-sacola-v1';

// Mapa de produtos atuais do JSON (atualizado automaticamente via Vite HMR)
function buildProductMap(data) {
  const map = new Map();
  for (const cat of data.categorias || []) {
    for (const item of cat.itens || []) {
      map.set(item.id, { ...item, categoriaId: cat.id, categoriaNome: cat.nome });
    }
  }
  return map;
}

export function CartProvider({ children }) {
  const [rawItems, setRawItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignora erro de storage
    }
    return [];
  });

  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const productMap = useMemo(() => buildProductMap(catalogo), []);

  // Sincroniza itens da sacola com dados sempre vivos do catalogo.json (preços, nomes, estoque)
  const items = useMemo(() => {
    return rawItems
      .map((entry) => {
        const latest = productMap.get(entry.id);
        if (!latest) return null;
        const maxStock = Math.max(0, Number(latest.quantidadeDisponivel) || 0);
        if (maxStock === 0) return null;
        return {
          ...latest,
          quantidade: Math.min(entry.quantidade, maxStock),
        };
      })
      .filter(Boolean);
  }, [rawItems, productMap]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(items.map(({ id, quantidade }) => ({ id, quantidade })))
      );
    } catch {
      // ignora erro de storage
    }
  }, [items]);

  const showToast = (message) => {
    setToast(message);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const addItem = (product, qty = 1, openDrawer = false) => {
    const maxStock = Math.max(0, Number(product.quantidadeDisponivel) || 0);
    if (maxStock === 0) return;

    setRawItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        const nextQty = Math.min(existing.quantidade + qty, maxStock);
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantidade: nextQty } : i
        );
      }
      return [...prev, { id: product.id, quantidade: Math.min(qty, maxStock) }];
    });

    if (openDrawer) {
      setIsOpen(true);
    } else {
      showToast(`"${product.nome}" adicionado à sacola`);
    }
  };

  const updateQuantity = (id, delta) => {
    const latest = productMap.get(id);
    const maxStock = Math.max(0, Number(latest?.quantidadeDisponivel) || 0);

    setRawItems((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;
          const next = item.quantidade + delta;
          if (next <= 0) return null;
          return { ...item, quantidade: Math.min(next, maxStock) };
        })
        .filter(Boolean)
    );
  };

  const removeItem = (id) => {
    setRawItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setRawItems([]);

  const totalItems = useMemo(
    () => items.reduce((acc, item) => acc + item.quantidade, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((acc, item) => acc + (Number(item.preco) || 0) * item.quantidade, 0),
    [items]
  );

  const value = {
    items,
    isOpen,
    setIsOpen,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    totalItems,
    subtotal,
    toast,
    setToast,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart deve ser usado dentro de CartProvider');
  }
  return ctx;
}
