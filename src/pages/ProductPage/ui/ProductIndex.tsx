'use client'
import { useState } from 'react'
import { useProduct } from '@/features/product'
import { Button } from '@/shared/ui/Button/Button'

export const ProductIndex = () => {
  const [id, setId] = useState('1')
  const { data, isLoading } = useProduct(id)

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="mb-4 text-2xl font-bold">Product</h1>
      <div className="mb-4 flex gap-2">
        <input
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="rounded border px-2 py-1"
        />
        <Button>Fetch</Button>
      </div>
      {isLoading && <div>Loading…</div>}
      {data && (
        <pre className="rounded bg-gray-100 p-3 text-sm">{JSON.stringify(data, null, 2)}</pre>
      )}
    </main>
  )
}
