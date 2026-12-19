import type { ReactNode } from 'react'

type Props = {
  bay: string
  occupied: boolean
  children: ReactNode
}

export function BayCell({ bay, occupied, children }: Props) {
  return (
    <li
      className={`flex min-h-24 flex-col gap-1 rounded-md border p-2 ${occupied ? 'bg-muted/40' : 'border-dashed text-muted-foreground'}`}
    >
      <span className="font-mono text-xs text-muted-foreground">{bay}</span>
      {children}
    </li>
  )
}
