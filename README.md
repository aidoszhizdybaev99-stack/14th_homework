# Rare.Garage · Склад

Dashboard склада для [витрины Rare.Garage](https://13th-homework.aidoszhizdybaev99.workers.dev/).
Vite + React + shadcn/ui, API на Cloudflare Worker, статусы хранятся в KV.

- показатели склада, стоимость остатков по маркам, карта мест;
- таблица с поиском, фильтром и сортировкой;
- смена статуса: в наличии / резерв / продан.

Места на складе и даты поступления — демо-данные. Витрина читает статусы через
`GET /api/inventory`. Авторизации нет: после деплоя менять статусы сможет любой по ссылке.

## Команды

| Команда           | Что делает                                        |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | dev-сервер с локальным KV                         |
| `npm run build`   | проверка типов и сборка в `.cloudflare/output/`   |
| `npm run preview` | сборка и локальный запуск production-версии       |
| `npm run deploy`  | деплой в Cloudflare (сначала `npx cf auth login`) |
| `npm run lint`    | oxlint                                            |

## API

- `GET /api/inventory` — список автомобилей
- `PATCH /api/inventory/:id` с телом `{"status": "available" | "reserved" | "sold"}`

## Структура

- `shared/inventory.ts` — типы и данные, общие для клиента и Worker
- `worker/index.ts` — API
- `src/components/` — блоки dashboard
- `cloudflare.config.ts` — конфигурация Worker, KV и статики
