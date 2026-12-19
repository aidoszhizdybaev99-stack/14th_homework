import { Card, CardContent } from '@/components/ui/card'
import { daysSince, price } from '@/lib/format'
import { BAYS, type Car } from '../../shared/inventory'

const sum = (cars: Car[]) => cars.reduce((total, c) => total + c.price, 0)

export function StatCards({ cars }: { cars: Car[] }) {
  const stock = cars.filter((c) => c.status !== 'sold')
  const reserved = stock.filter((c) => c.status === 'reserved')
  const sold = cars.filter((c) => c.status === 'sold')
  const averageDays = stock.length
    ? Math.round(
        stock.reduce((total, c) => total + daysSince(c.receivedAt), 0) /
          stock.length,
      )
    : 0

  const stats = [
    {
      label: 'Машин на складе',
      value: stock.length,
      note: `занято ${stock.length} из ${BAYS.length} мест`,
    },
    {
      label: 'Стоимость остатков',
      value: price.format(sum(stock)),
      note: `в среднем ${averageDays} дн. на складе`,
    },
    {
      label: 'В резерве',
      value: reserved.length,
      note: price.format(sum(reserved)),
    },
    { label: 'Продано', value: sold.length, note: price.format(sum(sold)) },
  ]

  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map(({ label, value, note }) => (
        <Card key={label} size="sm">
          <CardContent>
            <p className="text-muted-foreground">{label}</p>
            <p className="text-2xl font-semibold">{value}</p>
            <p className="text-xs text-muted-foreground">{note}</p>
          </CardContent>
        </Card>
      ))}
    </section>
  )
}
