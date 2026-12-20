import { Minus, Plus } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

type Props = {
  name: string
  category: string
  initialStock: number
  minStock: number
}

export function ProductRow({
  name,
  category,
  initialStock,
  minStock,
}: Props) {
  const [stock, setStock] = useState(initialStock)

  function changeStock(delta: number) {
    const next = Math.max(0, stock + delta)
    setStock(next)
    console.log(name, next)
  }

  return (
    <li className="flex items-center gap-3 py-2">
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{name}</p>
        <p className="text-xs text-muted-foreground">{category}</p>
      </div>
      {stock < minStock && <Badge variant="destructive">мало</Badge>}
      <span className="tabular-nums">Остаток: {stock}</span>
      <div className="flex gap-1">
        <Button
          size="icon-sm"
          variant="outline"
          aria-label={`Уменьшить остаток: ${name}`}
          disabled={stock === 0}
          onClick={() => changeStock(-1)}
        >
          <Minus />
        </Button>
        <Button
          size="icon-sm"
          variant="outline"
          aria-label={`Увеличить остаток: ${name}`}
          onClick={() => changeStock(1)}
        >
          <Plus />
        </Button>
      </div>
    </li>
  )
}
