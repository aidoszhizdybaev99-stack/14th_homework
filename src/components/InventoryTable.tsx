import { useState } from 'react'
import { StatusBadge } from '@/components/StatusBadge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { daysSince, number, price } from '@/lib/format'
import { STATUS_LABELS, type Car, type CarStatus } from '../../shared/inventory'

const SORTS = {
  bay: { label: 'По месту', compare: (a: Car, b: Car) => a.bay.localeCompare(b.bay) },
  expensive: { label: 'Сначала дорогие', compare: (a: Car, b: Car) => b.price - a.price },
  cheap: { label: 'Сначала дешёвые', compare: (a: Car, b: Car) => a.price - b.price },
  oldest: {
    label: 'Дольше на складе',
    compare: (a: Car, b: Car) => a.receivedAt.localeCompare(b.receivedAt),
  },
}

const ACTIONS: Record<CarStatus, { status: CarStatus; label: string }[]> = {
  available: [
    { status: 'reserved', label: 'В резерв' },
    { status: 'sold', label: 'Продать' },
  ],
  reserved: [
    { status: 'available', label: 'Снять резерв' },
    { status: 'sold', label: 'Продать' },
  ],
  sold: [{ status: 'available', label: 'Вернуть' }],
}

const FILTERS = [
  ['all', 'Все'],
  ...Object.entries(STATUS_LABELS),
] as [CarStatus | 'all', string][]

type Props = {
  cars: Car[]
  savingId: number | null
  onStatusChange: (id: number, status: CarStatus) => void
}

export function InventoryTable({ cars, savingId, onStatusChange }: Props) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<CarStatus | 'all'>('all')
  const [sort, setSort] = useState<keyof typeof SORTS>('bay')

  const needle = query.trim().toLowerCase()
  const rows = cars
    .filter((c) => filter === 'all' || c.status === filter)
    .filter((c) =>
      `${c.brand} ${c.model} ${c.year} ${c.bay}`.toLowerCase().includes(needle),
    )
    .sort(SORTS[sort].compare)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Автомобили</CardTitle>
        <CardDescription>
          Показано {rows.length} из {cars.length}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Input
            className="w-full sm:w-56"
            aria-label="Поиск"
            placeholder="Марка, модель, место"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="flex flex-wrap gap-1" role="group" aria-label="Статус">
            {FILTERS.map(([value, label]) => (
              <Button
                key={value}
                size="sm"
                variant={filter === value ? 'default' : 'outline'}
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                {label}
              </Button>
            ))}
          </div>
          <Select
            value={sort}
            onValueChange={(v) => setSort(v as keyof typeof SORTS)}
          >
            <SelectTrigger className="ml-auto" aria-label="Сортировка">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(SORTS).map(([value, { label }]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Автомобиль</TableHead>
              <TableHead>Место</TableHead>
              <TableHead className="text-right">Цена</TableHead>
              <TableHead className="text-right">Дней</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((car) => (
              <TableRow key={car.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <img
                      src={car.photo}
                      alt=""
                      loading="lazy"
                      className="h-12 w-16 rounded object-cover"
                    />
                    <div>
                      <p className="font-medium">
                        {car.brand} {car.model}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {car.year} · {number.format(car.mileageKm)} км ·{' '}
                        {car.powerHp} л.с.
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="font-mono">{car.bay}</TableCell>
                <TableCell className="text-right tabular-nums">
                  {price.format(car.price)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {car.status === 'sold' ? '—' : daysSince(car.receivedAt)}
                </TableCell>
                <TableCell>
                  <StatusBadge status={car.status} />
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    {ACTIONS[car.status].map(({ status, label }) => (
                      <Button
                        key={status}
                        size="sm"
                        variant="outline"
                        disabled={savingId !== null}
                        onClick={() => onStatusChange(car.id, status)}
                      >
                        {label}
                      </Button>
                    ))}
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center text-muted-foreground"
                >
                  Ничего не найдено
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
