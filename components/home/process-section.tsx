const STEPS = [
  {
    title: 'Choisissez votre saveur',
    text: 'Onze recettes, du chocolat noir à la vanille Bourbon, en cinq tailles.',
  },
  {
    title: 'Validez votre commande',
    text: 'Créez votre compte, renseignez l’adresse de livraison et confirmez en ligne.',
  },
  {
    title: 'Recevez-la à domicile',
    text: 'Nous confirmons la livraison et le montant définitif par WhatsApp ou téléphone.',
  },
]

export function ProcessSection() {
  return (
    <section aria-labelledby="process-title" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-10 max-w-2xl space-y-3">
        <h2 id="process-title" className="font-serif text-3xl text-balance">
          Commander en trois étapes
        </h2>
      </div>
      <ol className="grid gap-6 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <li key={step.title} className="space-y-3 rounded-xl border border-border bg-card p-6">
            <span className="font-serif text-3xl text-primary">{index + 1}</span>
            <h3 className="font-serif text-xl">{step.title}</h3>
            <p className="text-sm text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
