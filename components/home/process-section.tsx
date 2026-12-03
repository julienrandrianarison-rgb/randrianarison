import { Ornament } from '@/components/festive'

const STEPS = [
  {
    title: 'Choisissez votre saveur',
    text: 'Onze recettes, du chocolat noir à la vanille Bourbon, en cinq tailles pour 4 à 12 personnes.',
  },
  {
    title: 'Validez votre commande',
    text: 'Créez votre compte, renseignez l’adresse de livraison et confirmez en ligne en quelques minutes.',
  },
  {
    title: 'Savourez le moment',
    text: 'Nous confirmons la livraison et le montant définitif par WhatsApp ou téléphone. Il ne reste qu’à fêter.',
  },
]

export function ProcessSection() {
  return (
    <section
      aria-labelledby="process-title"
      className="relative isolate overflow-hidden bg-evergreen py-20 text-background lg:py-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_0%,rgba(201,163,91,0.22),transparent_55%)]"
      />
      <div className="container-fluid">
        <div className="mx-auto mb-14 max-w-3xl space-y-4 text-center">
          <Ornament />
          <h2 id="process-title" className="font-serif text-4xl text-balance sm:text-5xl">
            Commander, c’est simple comme un joyeux Noël
          </h2>
        </div>
        <ol className="grid gap-6 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="space-y-4 rounded-3xl border border-gold-soft/40 bg-white/5 p-8 backdrop-blur"
            >
              <span className="text-gold-gradient font-serif text-6xl leading-none">{index + 1}</span>
              <h3 className="font-serif text-2xl">{step.title}</h3>
              <p className="leading-relaxed text-background/80">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
