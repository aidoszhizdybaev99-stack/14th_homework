import { BrandChart } from '@/components/BrandChart'
import { Header } from '@/components/Header'
import { InventoryTable } from '@/components/InventoryTable'
import { Layout } from '@/components/Layout'
import { Panel } from '@/components/Panel'
import { ProductRow } from '@/components/ProductRow'
import { StatCards } from '@/components/StatCards'
import { WarehouseMap } from '@/components/WarehouseMap'
import { useInventory } from '@/hooks/useInventory'

// Если остаток меньше, у товара появляется значок «мало»
const MIN_STOCK = 1

export default function App() {
  const { cars, error, savingId, setStatus } = useInventory()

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
                    minStock={MIN_STOCK}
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
