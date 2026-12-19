import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatusBadge } from '@/components/StatusBadge'
import { BAYS, type Car } from '../../shared/inventory'

export function WarehouseMap({ cars }: { cars: Car[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Карта склада</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {BAYS.map((bay) => {
            // Проданная машина освобождает место
            const car = cars.find((c) => c.bay === bay && c.status !== 'sold')
            return (
              <li
                key={bay}
                className={`flex min-h-24 flex-col gap-1 rounded-md border p-2 ${car ? 'bg-muted/40' : 'border-dashed text-muted-foreground'}`}
              >
                <span className="font-mono text-xs text-muted-foreground">
                  {bay}
                </span>
                {car ? (
                  <>
                    <span className="truncate text-xs" title={car.model}>
                      {car.model}
                    </span>
                    <StatusBadge status={car.status} />
                  </>
                ) : (
                  <span className="text-xs">свободно</span>
                )}
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}
