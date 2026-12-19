import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { price } from '@/lib/format'
import type { Car } from '../../shared/inventory'

const compact = new Intl.NumberFormat('ru-RU', {
  notation: 'compact',
  maximumFractionDigits: 2,
})

export function BrandChart({ cars }: { cars: Car[] }) {
  const totals = new Map<string, { value: number; count: number }>()
  for (const car of cars) {
    if (car.status === 'sold') continue
    const total = totals.get(car.brand) ?? { value: 0, count: 0 }
    totals.set(car.brand, {
      value: total.value + car.price,
      count: total.count + 1,
    })
  }
  const rows = [...totals].sort((a, b) => b[1].value - a[1].value)
  const max = rows[0]?.[1].value ?? 1

  return (
    <Card>
      <CardHeader>
        <CardTitle>Стоимость остатков по маркам, $</CardTitle>
      </CardHeader>
      <CardContent>
        {rows.length === 0 && (
          <p className="text-muted-foreground">Склад пуст</p>
        )}
        <ul>
          {rows.map(([brand, { value, count }]) => (
            <li
              key={brand}
              tabIndex={0}
              className="group relative grid grid-cols-[7.5rem_1fr] items-center gap-3 rounded-sm py-1.5 hover:bg-muted/50 focus-visible:bg-muted/50"
            >
              <span className="truncate text-muted-foreground">{brand}</span>
              <span className="flex items-center gap-2 pr-16">
                <span
                  className="h-3 rounded-r-sm bg-primary"
                  style={{ width: `${(value / max) * 100}%` }}
                />
                <span className="-mr-16 text-xs whitespace-nowrap tabular-nums">
                  {compact.format(value)}
                </span>
              </span>
              <span
                role="tooltip"
                className="pointer-events-none absolute right-0 bottom-full z-10 hidden rounded-md border bg-popover px-2 py-1 text-xs whitespace-nowrap shadow-md group-hover:block group-focus-visible:block"
              >
                {brand}: {price.format(value)} · машин: {count}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
