import { BayCell } from '@/components/BayCell'
import { Panel } from '@/components/Panel'
import { StatusBadge } from '@/components/StatusBadge'
import { BAYS, type Car } from '../../shared/inventory'

export function WarehouseMap({ cars }: { cars: Car[] }) {
  return (
    <Panel title="Карта склада">
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {BAYS.map((bay) => {
          // Проданная машина освобождает место
          const car = cars.find((c) => c.bay === bay && c.status !== 'sold')
          return (
            <BayCell key={bay} bay={bay} occupied={Boolean(car)}>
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
            </BayCell>
          )
        })}
      </ul>
    </Panel>
  )
}
