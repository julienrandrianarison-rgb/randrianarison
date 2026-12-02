import type { Metadata } from 'next'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description: 'Les données personnelles collectées sur le site Randrianarison et la manière dont nous les utilisons.',
  alternates: { canonical: '/confidentialite' },
}

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-10 px-4 py-12 sm:px-6">
      <header className="space-y-3">
        <h1 className="font-serif text-4xl">Politique de confidentialité</h1>
        <p className="text-muted-foreground">
          Cette page explique quelles données nous collectons lorsque vous utilisez ce site, pourquoi
          et comment vous pouvez les contrôler.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl">Responsable du traitement</h2>
        <p>
          {SITE.name}, pâtisserie de bûches de Noël à Madagascar. Pour toute question sur vos
          données : {SITE.phoneDisplay} (téléphone ou WhatsApp).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl">Données collectées</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Compte : nom complet, adresse email et mot de passe (chiffré, jamais affiché).</li>
          <li>Profil : numéro de téléphone et préférence pour les offres par courriel.</li>
          <li>Commandes : contenu du panier, adresse de livraison, téléphone et remarques.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl">Pourquoi nous les utilisons</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Gérer votre compte et vous permettre de passer commande.</li>
          <li>Livrer votre commande et vous joindre pour confirmer la livraison.</li>
          <li>Vous envoyer les nouvelles saveurs uniquement si vous l’avez accepté.</li>
          <li>Mesurer, de façon anonyme, la fréquentation du site, uniquement avec votre accord.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl">Prestataires et hébergement</h2>
        <p>
          Les comptes et les données de commande sont enregistrés dans une base de données
          PostgreSQL hébergée chez Supabase. Le site est hébergé par Vercel. Ces prestataires ne reçoivent vos
          données que pour faire fonctionner le service.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl">Cookies</h2>
        <p>
          Un cookie de session est indispensable pour rester connecté à votre compte. La mesure
          d’audience anonyme ne démarre que si vous acceptez le bandeau ; vous pouvez refuser sans
          impact sur votre commande.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl">Durée de conservation</h2>
        <p>
          Les données de compte sont conservées tant que votre compte existe. Les données de commande
          sont conservées le temps nécessaire aux obligations comptables.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl">Vos droits</h2>
        <p>
          Vous pouvez demander l’accès, la correction ou la suppression de vos données, et vous
          opposer aux envois d’offres à tout moment, en modifiant votre profil dans « Mon compte » ou
          en nous contactant au {SITE.phoneDisplay}.
        </p>
      </section>
    </article>
  )
}
