import { useState, useMemo } from 'react';
import { mockProducts, PRODUCT_CATEGORIES } from './data/mockProducts';
import { SearchBar, Select, Badge, Button, Card } from '../../components/ui';
import ProductCard from './components/ProductCard';

/**
 * Tienda Virtual de Community Power.
 * Catálogo de productos con filtros, carrito básico y vista responsive.
 */
export default function StoreView() {
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [showOnlyInStock, setShowOnlyInStock] = useState(false);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // Filtrado de productos
  const filteredProducts = useMemo(() => {
    return mockProducts.filter((product) => {
      const matchesSearch = !search || product.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = !filterCategory || product.category === filterCategory;
      const matchesStock = !showOnlyInStock || product.inStock;
      return matchesSearch && matchesCategory && matchesStock;
    });
  }, [search, filterCategory, showOnlyInStock]);

  // Productos destacados
  const featuredProducts = mockProducts.filter((p) => p.featured && p.inStock);

  // Carrito
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const formatCLP = (amount) =>
    new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', minimumFractionDigits: 0 }).format(amount);

  const categoryOptions = [
    { value: '', label: 'Todas las categorías' },
    ...Object.values(PRODUCT_CATEGORIES).map((c) => ({ value: c, label: c })),
  ];

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#F5F5F7]">🛍️ Tienda Virtual</h2>
          <p className="text-xs text-[#A1A1AA]">{mockProducts.length} productos disponibles</p>
        </div>
        {/* Carrito */}
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setShowCart(!showCart)}
          className="glass-glow-cyan"
        >
          🛒 Carrito {cartCount > 0 && <Badge variant="danger">{cartCount}</Badge>}
        </Button>
      </div>

      {/* Carrito expandido */}
      {showCart && (
        <Card variant="elevated" padding="lg">
          <h3 className="text-sm font-bold text-[#F5F5F7] mb-3">🛒 Tu carrito</h3>
          {cart.length > 0 ? (
            <>
              <div className="space-y-2 mb-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between glass-base rounded-lg px-3 py-2 border border-white/5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-lg">📦</span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#F5F5F7] truncate">{item.name}</p>
                        <p className="text-[10px] text-[#A1A1AA]">Cantidad: {item.quantity}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-[#F5F5F7]">{formatCLP(item.price * item.quantity)}</span>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-[#FF2A85] hover:text-[#FF2A85]/80 text-xs"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-white/5">
                <span className="text-sm font-bold text-[#F5F5F7]">Total: {formatCLP(cartTotal)}</span>
                <Button variant="primary" size="sm">Solicitar pedido</Button>
              </div>
            </>
          ) : (
            <p className="text-sm text-[#A1A1AA] text-center py-4">Tu carrito está vacío.</p>
          )}
        </Card>
      )}

      {/* Productos destacados */}
      {!search && !filterCategory && (
        <section>
          <h3 className="text-sm font-bold text-[#F5F5F7] mb-4">🔥 Destacados</h3>
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
            {featuredProducts.map((product) => (                <div key={product.id} className="min-w-[220px] snap-start">
                <ProductCard product={product} onAddToCart={addToCart} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Buscar producto..."
          className="flex-1"
        />
        <Select value={filterCategory} onChange={setFilterCategory} options={categoryOptions} />
        <button
          onClick={() => setShowOnlyInStock(!showOnlyInStock)}
          className={`px-3 py-2.5 rounded-lg text-xs font-medium border transition-all ${
            showOnlyInStock
              ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40 glass-glow-cyan'
              : 'bg-white/[0.03] text-[#A1A1AA] border-white/10 hover:bg-white/[0.06] hover:border-white/20 glass-hover'
          }`}
        >
          ✓ Solo disponibles
        </button>
      </div>

      {/* Grid de productos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-[#A1A1AA] text-sm">No se encontraron productos con esos filtros.</p>
        </div>
      )}
    </section>
  );
}
