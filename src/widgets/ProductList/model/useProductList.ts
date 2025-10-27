'use client'
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/shared/lib/apiClient'
import type { Product } from '@/entities/product'

export const useProductList = () => useQuery<Product[]>({ 
  queryKey: ['products'],
  queryFn: async () => (await apiClient.get('/products')).data
})
