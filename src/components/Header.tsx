import type { ReactNode } from 'react'

export function Header({ children }: { children: ReactNode }) {
  return (
    <header className="flex flex-wrap items-baseline justify-between gap-2">
      <h1 className="text-2xl font-semibold">
        <span className="text-primary">Rare.Garage</span> · Склад
      </h1>
      {children}
    </header>
  )
}
