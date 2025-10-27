'use client'
import { useQuery } from '@tanstack/react-query'
import { getProduct } from '@/entities/product'

export const useProduct = (id: string) => useQuery({
  queryKey: ['product', id],
  queryFn: () => getProduct(id),
})
