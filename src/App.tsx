import { BrandChart } from '@/components/BrandChart'
import { InventoryTable } from '@/components/InventoryTable'
import { StatCards } from '@/components/StatCards'
import { WarehouseMap } from '@/components/WarehouseMap'
import { useInventory } from '@/hooks/useInventory'

export default function App() {
  const { cars, error, savingId, setStatus } = useInventory()

  return (
    <main className="mx-auto flex min-h-svh max-w-6xl flex-col gap-4 p-4 sm:p-6">
      <header className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-2xl font-semibold">
          <span className="text-primary">Rare.Garage</span> · Склад
        </h1>
        <a
          className="text-muted-foreground underline-offset-4 hover:underline"
          href="https://13th-homework.aidoszhizdybaev99.workers.dev/"
          target="_blank"
          rel="noreferrer"
        >
          Открыть витрину
        </a>
      </header>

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
    </main>
  )
}
