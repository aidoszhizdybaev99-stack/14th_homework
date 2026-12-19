import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'

type Props = {
  active: boolean
  onClick: () => void
  children: ReactNode
}

export function FilterButton({ active, onClick, children }: Props) {
  return (
    <Button
      size="sm"
      variant={active ? 'default' : 'outline'}
      aria-pressed={active}
      onClick={onClick}
    >
      {children}
    </Button>
  )
}
