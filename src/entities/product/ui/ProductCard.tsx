import type { Product } from '../model/types'

export const ProductCard = ({ product }: { product: Product }) => (
  <div className="rounded border p-4">
    <div className="text-lg font-bold">{product.name}</div>
    <div className="text-gray-600">${'{'}product.price.toFixed(2){'}'}</div>
  </div>
)
