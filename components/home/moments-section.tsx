import { Gift, Heart, Sparkles, TreePine } from 'lucide-react'
import { Ornament } from '@/components/festive'

const MOMENTS = [
  {
    icon: TreePine,
    title: 'Les lumières s’allument',
    text: 'Le sapin scintille, la maison embaume la cannelle et la vanille. Noël commence dans cette douce attente.',
  },
  {
    icon: Sparkles,
    title: 'La table se dresse',
    text: 'Nappe blanche, bougies, verres qui tintent. Chacun trouve sa place, des plus grands aux plus petits.',
  },
  {
    icon: Gift,
    title: 'La bûche fait son entrée',
    text: 'Un instant de silence, puis les « oh ! » et les « ah ! ». Tous les regards se tournent vers elle.',
  },
  {
    icon: Heart,
    title: 'On partage, on savoure',
    text: 'Une part, puis une autre. Les histoires se racontent, les souvenirs se fabriquent, la nuit s’étire.',
  },
]

export function MomentsSection() {
  return (
    <section
      aria-labelledby="moments-title"
      className="relative overflow-hidden bg-gradient-to-b from-background via-[#f9f1e2] to-background py-20 lg:py-28"
    >
      <div className="container-fluid">
        <div className="mx-auto mb-14 max-w-4xl space-y-5 text-center">
          <Ornament />
          <h2 id="moments-title" className="font-serif text-4xl text-balance sm:text-5xl xl:text-6xl">
            Vivre la fête, de la première bougie au dernier partage
          </h2>
          <p className="text-lg text-muted-foreground">
            Une bûche, ce n’est pas seulement un dessert. C’est le point d’orgue de la soirée,
            celui dont on se souvient longtemps après que les lumières se sont éteintes.
          </p>
        </div>

        <ol className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {MOMENTS.map((moment, index) => (
            <li
              key={moment.title}
              className="group relative flex flex-col gap-4 overflow-hidden rounded-3xl border border-gold-soft/40 bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-6 font-serif text-[7rem] leading-none text-gold-soft/20"
              >
                {index + 1}
              </span>
              <span className="grid size-14 place-items-center rounded-full bg-evergreen text-gold-soft shadow-md">
                <moment.icon className="size-7" aria-hidden="true" />
              </span>
              <h3 className="font-serif text-2xl text-evergreen">{moment.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{moment.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
