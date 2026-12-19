import { StatCard } from '@/components/StatCard'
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

  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatCard
        label="Машин на складе"
        note={`занято ${stock.length} из ${BAYS.length} мест`}
      >
        {stock.length}
      </StatCard>
      <StatCard
        label="Стоимость остатков"
        note={`в среднем ${averageDays} дн. на складе`}
      >
        {price.format(sum(stock))}
      </StatCard>
      <StatCard label="В резерве" note={price.format(sum(reserved))}>
        {reserved.length}
      </StatCard>
      <StatCard label="Продано" note={price.format(sum(sold))}>
        {sold.length}
      </StatCard>
    </section>
  )
}
