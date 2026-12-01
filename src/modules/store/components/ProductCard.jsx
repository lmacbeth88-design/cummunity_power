import { Card, Badge, Button } from '../../../components/ui';

/**
 * Card de producto para la tienda virtual.
 */
export default function ProductCard({ product, onAddToCart }) {
  const formattedPrice = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: product.currency,
    minimumFractionDigits: 0,
  }).format(product.price);

  return (
    <Card hover className="flex flex-col">
      {/* Imagen del producto */}
      <div className="relative w-full aspect-square glass-base rounded-lg mb-3 flex items-center justify-center overflow-hidden border border-white/10">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover rounded-lg"
          />
        ) : (
          <div className="flex flex-col items-center text-[#A1A1AA]">
            <span className="text-3xl mb-1">📦</span>
            <span className="text-[9px]">Foto próximamente</span>
          </div>
        )}
        {/* Badges superpuestos */}
        <div className="absolute top-2 left-2 flex gap-1">
          {product.featured && <Badge variant="danger">🔥 Destacado</Badge>}
          {!product.inStock && <Badge variant="neutral">Agotado</Badge>}
        </div>
      </div>

      {/* Info */}
      <div className="flex-1 space-y-1.5">
        <p className="text-[10px] text-purple-300 uppercase font-medium">{product.category}</p>
        <h4 className="text-sm font-semibold text-[#F5F5F7] leading-tight">{product.name}</h4>
        <p className="text-xs text-[#A1A1AA] leading-relaxed line-clamp-2">{product.description}</p>
      </div>

      {/* Tallas / Colores */}
      {(product.sizes || product.colors) && (
        <div className="mt-2 space-y-1">
          {product.sizes && (
            <div className="flex flex-wrap gap-1">
              {product.sizes.map((size) => (
                <span key={size} className="px-1.5 py-0.5 bg-white/5 text-[9px] text-[#A1A1AA] rounded border border-white/5">
                  {size}
                </span>
              ))}
            </div>
          )}
          {product.colors && (
            <p className="text-[9px] text-[#A1A1AA]">
              {product.colors.join(' · ')}
            </p>
          )}
        </div>
      )}

      {/* Precio + Acción */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
        <span className="text-lg font-bold text-[#F5F5F7]">{formattedPrice}</span>
        <Button
          variant={product.inStock ? 'primary' : 'ghost'}
          size="sm"
          disabled={!product.inStock}
          onClick={() => onAddToCart?.(product)}
        >
          {product.inStock ? 'Agregar' : 'Agotado'}
        </Button>
      </div>
    </Card>
  );
}
