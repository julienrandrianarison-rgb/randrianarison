import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { signOutAction } from '@/app/actions/auth'
import { OrderCard } from '@/components/account/order-card'
import { ProfileForm } from '@/components/account/profile-form'
import { Button } from '@/components/ui/button'
import { getOrders, getProfile } from '@/lib/account'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'Mon compte',
  robots: { index: false, follow: false },
}

type AccountPageProps = {
  searchParams: Promise<{ commande?: string }>
}

export default async function AccountPage({ searchParams }: AccountPageProps) {
  const { commande } = await searchParams
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login?next=/compte')

  const [profile, orders] = await Promise.all([getProfile(user.id), getOrders(user.id)])

  return (
    <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-serif text-4xl">Mon compte</h1>
          <p className="text-muted-foreground">{user.email}</p>
        </div>
        <form action={signOutAction}>
          <Button type="submit" variant="outline">
            Se déconnecter
          </Button>
        </form>
      </header>

      {commande === 'ok' && (
        <p role="status" className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm">
          Votre commande est bien enregistrée. Nous la confirmons avec vous par WhatsApp ou par
          téléphone.
        </p>
      )}

      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <section aria-labelledby="profile-title" className="space-y-6">
          <h2 id="profile-title" className="font-serif text-2xl">
            Mes informations
          </h2>
          <div className="rounded-xl border border-border bg-card p-6">
            <ProfileForm
              profile={profile ?? { full_name: '', phone: '', newsletter_opt_in: false }}
            />
          </div>
        </section>

        <section aria-labelledby="orders-title" className="space-y-6">
          <h2 id="orders-title" className="font-serif text-2xl">
            Mes commandes
          </h2>
          {orders.length === 0 ? (
            <p className="rounded-xl border border-border bg-card p-6 text-muted-foreground">
              Vous n’avez pas encore passé de commande.
            </p>
          ) : (
            <ul className="space-y-4">
              {orders.map((order) => (
                <li key={order.id}>
                  <OrderCard order={order} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </section>
  )
}
