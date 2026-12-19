import { CARS, isCarStatus, type Car } from '../shared/inventory.ts'

// В KV лежат только изменённые статусы: по ключу на автомобиль.
const statusKey = (id: number) => `status:${id}`

async function withStatus(env: Env, car: Car): Promise<Car> {
  const saved = await env.STOCK.get(statusKey(car.id))
  return isCarStatus(saved) ? { ...car, status: saved } : car
}

const fail = (error: string, status: number) =>
  Response.json({ error }, { status })

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)

    if (pathname === '/api/inventory' && request.method === 'GET') {
      return Response.json(
        await Promise.all(CARS.map((car) => withStatus(env, car))),
        {
          // Список читает витрина с другого домена. PATCH сюда не входит.
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'no-store',
          },
        },
      )
    }

    const match = pathname.match(/^\/api\/inventory\/(\d+)$/)
    if (match && request.method === 'PATCH') {
      const car = CARS.find((c) => c.id === Number(match[1]))
      if (!car) return fail('Автомобиль не найден', 404)

      const body = await request
        .json<{ status?: unknown } | null>()
        .catch(() => null)
      const status = body?.status
      if (!isCarStatus(status)) return fail('Неизвестный статус', 400)

      await env.STOCK.put(statusKey(car.id), status)
      return Response.json({ ...car, status })
    }

    return fail('Not found', 404)
  },
} satisfies ExportedHandler<Env>
