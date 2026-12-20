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

## Дерево компонентов

```text
App                              данные из useInventory(), минимальный остаток
└─ Layout                        children
   ├─ Header                     children
   │  └─ ссылка «Открыть витрину»
   ├─ StatCards
   │  └─ StatCard ×4             children
   ├─ BrandChart
   │  └─ Panel                   children
   │     └─ столбцы по маркам
   ├─ WarehouseMap
   │  └─ Panel                   children
   │     └─ BayCell ×8           children
   │        └─ StatusBadge или «свободно»
   ├─ Panel «Товары»             children
   │  ├─ Input                поле «Минимальный остаток»
   │  └─ ProductRow ×7           название, категория, остаток, − и +
   │     ├─ Badge «мало»         если остаток меньше минимума
   │     └─ Button ×2
   ├─ InventoryTable
   │  └─ Panel                   children
   │     ├─ Input                поиск
   │     ├─ FilterButton ×4      children
   │     ├─ Select               сортировка
   │     └─ Table
   │        ├─ StatusBadge       в каждой строке
   │        └─ Button            действия со статусом
   └─ footer                     авторы фото
```

Каждую `Panel` можно свернуть: она сама хранит это в `useState`.
Пометка `children` — компонент получает содержимое через `children`.
`Input`, `Select`, `Table`, `Button`, а также `Card` внутри `Panel` и `StatCard` и
`Badge` внутри `StatusBadge` — компоненты shadcn/ui из `src/components/ui/`.
Пока данные загружаются, вместо блоков под `Header` показывается «Загрузка…».

## API

- `GET /api/inventory` — список автомобилей
- `PATCH /api/inventory/:id` с телом `{"status": "available" | "reserved" | "sold"}`

## Структура

- `shared/inventory.ts` — типы и данные, общие для клиента и Worker
- `worker/index.ts` — API
- `src/components/` — блоки dashboard
- `cloudflare.config.ts` — конфигурация Worker, KV и статики
