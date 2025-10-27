import { apiClient } from '@/shared/lib/apiClient'
import type { Product } from '../model/types'

export const getProduct = async (id: string): Promise<Product> => {
  const { data } = await apiClient.get(`/products/${id}`)
  return data
}
