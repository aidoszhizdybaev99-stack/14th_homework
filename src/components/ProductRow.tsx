import { Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Props = {
  name: string
  category: string
  initialStock: number
}

export function ProductRow({ name, category, initialStock }: Props) {
  let stock = initialStock

  return (
    <li className="flex items-center gap-3 py-2">
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{name}</p>
        <p className="text-xs text-muted-foreground">{category}</p>
      </div>
      <span className="tabular-nums">Остаток: {stock}</span>
      <div className="flex gap-1">
        <Button
          size="icon-sm"
          variant="outline"
          aria-label={`Уменьшить остаток: ${name}`}
          onClick={() => {
            stock = Math.max(0, stock - 1)
            console.log(name, stock)
          }}
        >
          <Minus />
        </Button>
        <Button
          size="icon-sm"
          variant="outline"
          aria-label={`Увеличить остаток: ${name}`}
          onClick={() => {
            stock = stock + 1
            console.log(name, stock)
          }}
        >
          <Plus />
        </Button>
      </div>
    </li>
  )
}
