import type { ReactNode } from 'react'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto flex min-h-svh max-w-6xl flex-col gap-4 p-4 sm:p-6">
      {children}
    </main>
  )
}
