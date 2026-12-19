export type CarStatus = 'available' | 'reserved' | 'sold'

export const STATUS_LABELS: Record<CarStatus, string> = {
  available: 'В наличии',
  reserved: 'Резерв',
  sold: 'Продан',
}

export function isCarStatus(value: unknown): value is CarStatus {
  return typeof value === 'string' && Object.hasOwn(STATUS_LABELS, value)
}

export type Car = {
  id: number
  brand: string
  model: string
  year: number
  price: number // USD
  mileageKm: number
  powerHp: number
  status: CarStatus
  bay: string // место на складе
  receivedAt: string // дата поступления, ISO
  photo: string
  photoAuthor: string
  photoLicense: string
  photoUrl: string
}

export const BAYS = ['A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3', 'B4']

const commons = (file: string) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`

// Каталог магазина Rare.Garage. Поля bay и receivedAt — демо-данные.
export const CARS: Car[] = [
  {
    id: 1,
    brand: 'Mercedes-Benz',
    model: "300 SL Gullwing",
    year: 1955,
    price: 1_450_000,
    mileageKm: 41_200,
    powerHp: 215,
    status: 'available',
    bay: 'A1',
    receivedAt: '2026-06-12',
    photo: '/cars/1.jpg',
    photoAuthor: 'Alexander Migl',
    photoLicense: 'CC BY-SA 4.0',
    photoUrl: commons("Mercedes-Benz W198 300 SL Gullwing 1X7A0196.jpg"),
  },
  {
    id: 2,
    brand: 'Jaguar',
    model: "E-Type",
    year: 1964,
    price: 185_000,
    mileageKm: 68_900,
    powerHp: 265,
    status: 'available',
    bay: 'A2',
    receivedAt: '2026-08-03',
    photo: '/cars/2.jpg',
    photoAuthor: 'DeFacto',
    photoLicense: 'CC BY-SA 4.0',
    photoUrl: commons("Jaguar E-Type series 1 coupé 1964.jpg"),
  },
  {
    id: 3,
    brand: 'Porsche',
    model: "356 A Speedster",
    year: 1957,
    price: 395_000,
    mileageKm: 52_300,
    powerHp: 60,
    status: 'reserved',
    bay: 'A3',
    receivedAt: '2026-09-21',
    photo: '/cars/3.jpg',
    photoAuthor: 'Lothar Spurzem',
    photoLicense: 'CC BY-SA 2.0 DE',
    photoUrl: commons("Porsche 356 A Speedster (2013-09-15 Spu).JPG"),
  },
  {
    id: 4,
    brand: 'Shelby',
    model: "GT500",
    year: 1967,
    price: 210_000,
    mileageKm: 77_500,
    powerHp: 355,
    status: 'available',
    bay: 'A4',
    receivedAt: '2026-10-05',
    photo: '/cars/4.jpg',
    photoAuthor: 'Mustang Joe',
    photoLicense: 'CC0',
    photoUrl: commons("1967 Shelby GT500.jpg"),
  },
  {
    id: 5,
    brand: 'Plymouth',
    model: "Hemi 'Cuda",
    year: 1970,
    price: 340_000,
    mileageKm: 29_800,
    powerHp: 425,
    status: 'available',
    bay: 'B1',
    receivedAt: '2026-12-02',
    photo: '/cars/5.jpg',
    photoAuthor: 'Greg Gjerdingen',
    photoLicense: 'CC BY 2.0',
    photoUrl: commons("1970 Plymouth Hemi 'Cuda (31006971013).jpg"),
  },
  {
    id: 6,
    brand: 'Citroën',
    model: "DS 21",
    year: 1968,
    price: 58_000,
    mileageKm: 112_400,
    powerHp: 109,
    status: 'available',
    bay: 'B2',
    receivedAt: '2026-12-10',
    photo: '/cars/6.jpg',
    photoAuthor: 'Slaunger',
    photoLicense: 'CC BY-SA 3.0',
    photoUrl: commons("Citroën DS 21 27 Quai Anatole France license plate blanked 2012-06-02 cropped.jpg"),
  },
  {
    id: 7,
    brand: 'Alfa Romeo',
    model: "Giulia Sprint GTA",
    year: 1966,
    price: 520_000,
    mileageKm: 36_700,
    powerHp: 115,
    status: 'sold',
    bay: 'B3',
    receivedAt: '2026-04-18',
    photo: '/cars/7.jpg',
    photoAuthor: 'Andrew Bone',
    photoLicense: 'CC BY 2.0',
    photoUrl: commons("Alfa Romeo Giulia Sprint GTA 1966 (10932130053).jpg"),
  },
]
