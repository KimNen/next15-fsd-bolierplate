'use client'
import { ProductCard } from '@/entities/product'
import { useProductList } from '../model/useProductList'

export const ProductList = () => {
  const { data, isLoading, error } = useProductList()
  if (isLoading) return <div>Loading…</div>
  if (error) return <div>Failed to load</div>
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      {data?.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
