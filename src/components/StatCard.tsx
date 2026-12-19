import type { ReactNode } from 'react'
import { Card, CardContent } from '@/components/ui/card'

type Props = {
  label: string
  note: ReactNode
  children: ReactNode
}

export function StatCard({ label, note, children }: Props) {
  return (
    <Card size="sm">
      <CardContent>
        <p className="text-muted-foreground">{label}</p>
        <p className="text-2xl font-semibold">{children}</p>
        <p className="text-xs text-muted-foreground">{note}</p>
      </CardContent>
    </Card>
  )
}
