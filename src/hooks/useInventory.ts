import { useEffect, useState } from 'react'
import type { Car, CarStatus } from '../../shared/inventory'

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init)
  if (!res.ok) throw new Error(`Ошибка сервера: HTTP ${res.status}`)
  return res.json()
}

export function useInventory() {
  const [cars, setCars] = useState<Car[] | null>(null)
  const [error, setError] = useState('')
  const [savingId, setSavingId] = useState<number | null>(null)

  useEffect(() => {
    request<Car[]>('/api/inventory').then(setCars, (e: Error) =>
      setError(e.message),
    )
  }, [])

  async function setStatus(id: number, status: CarStatus) {
    setSavingId(id)
    setError('')
    try {
      const saved = await request<Car>(`/api/inventory/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      setCars((list) => list?.map((c) => (c.id === id ? saved : c)) ?? null)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setSavingId(null)
    }
  }

  return { cars, error, savingId, setStatus }
}
