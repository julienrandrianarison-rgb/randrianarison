/** Jours restants avant Noël, calculés à l'heure de Madagascar. */
export function daysUntilChristmas(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Indian/Antananarivo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now)
  const read = (type: string) => Number(parts.find((part) => part.type === type)?.value)

  const year = read('year')
  const today = Date.UTC(year, read('month') - 1, read('day'))
  let target = Date.UTC(year, 11, 25)
  if (today > target) target = Date.UTC(year + 1, 11, 25)

  return { days: Math.round((target - today) / 86_400_000), year: new Date(target).getUTCFullYear() }
}

export function christmasCountdownLabel(days: number) {
  if (days === 0) return 'C’est Noël aujourd’hui !'
  if (days === 1) return 'Plus qu’un jour avant Noël'
  return `Plus que ${days} jours avant Noël`
}
