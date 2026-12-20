import { useState } from 'react'
import { BrandChart } from '@/components/BrandChart'
import { Header } from '@/components/Header'
import { InventoryTable } from '@/components/InventoryTable'
import { Layout } from '@/components/Layout'
import { Panel } from '@/components/Panel'
import { ProductRow } from '@/components/ProductRow'
import { StatCards } from '@/components/StatCards'
import { Input } from '@/components/ui/input'
import { WarehouseMap } from '@/components/WarehouseMap'
import { useInventory } from '@/hooks/useInventory'

export default function App() {
  const { cars, error, savingId, setStatus } = useInventory()
  // Строка, чтобы поле можно было очистить и ввести новое число
  const [minStock, setMinStock] = useState('1')

  return (
    <Layout>
      <Header>
        <a
          className="text-muted-foreground underline-offset-4 hover:underline"
          href="https://13th-homework.aidoszhizdybaev99.workers.dev/"
          target="_blank"
          rel="noreferrer"
        >
          Открыть витрину
        </a>
      </Header>

      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}

      {cars ? (
        <>
          <StatCards cars={cars} />
          <div className="grid gap-4 lg:grid-cols-2">
            <BrandChart cars={cars} />
            <WarehouseMap cars={cars} />
          </div>
          <Panel title="Товары">
            <label className="mb-2 flex items-center gap-2">
              Минимальный остаток
              <Input
                type="number"
                min={0}
                className="w-20"
                value={minStock}
                onChange={(e) => setMinStock(e.target.value)}
              />
            </label>
            <ul className="divide-y">
              {cars.map((car) => {
                const stock = car.status === 'sold' ? 0 : 1
                return (
                  <ProductRow
                    // новый key после продажи или возврата сбрасывает остаток
                    key={`${car.id}-${stock}`}
                    name={car.model}
                    category={car.brand}
                    initialStock={stock}
                    minStock={Number(minStock)}
                  />
                )
              })}
            </ul>
          </Panel>
          <InventoryTable
            cars={cars}
            savingId={savingId}
            onStatusChange={setStatus}
          />
          <footer className="text-xs text-muted-foreground">
            Фото (Wikimedia Commons):{' '}
            {cars.map((car, i) => (
              <span key={car.id}>
                {i > 0 && ', '}
                <a
                  className="underline"
                  href={car.photoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {car.brand} — {car.photoAuthor}, {car.photoLicense}
                </a>
              </span>
            ))}
          </footer>
        </>
      ) : (
        !error && <p className="text-muted-foreground">Загрузка…</p>
      )}
    </Layout>
  )
}
