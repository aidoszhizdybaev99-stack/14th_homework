export const price = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export const number = new Intl.NumberFormat('ru-RU')

export const daysSince = (isoDate: string) =>
  Math.max(0, Math.floor((Date.now() - Date.parse(isoDate)) / 86_400_000))
