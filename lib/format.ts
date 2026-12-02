const arFormatter = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })

export function formatAr(amount: number) {
  return `${arFormatter.format(amount)} Ar`
}

const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export function formatDate(isoDate: string) {
  return dateFormatter.format(new Date(isoDate))
}
