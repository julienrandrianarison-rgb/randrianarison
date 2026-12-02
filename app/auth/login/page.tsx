import type { Metadata } from 'next'
import { AuthShell } from '@/components/auth/auth-shell'
import { LoginForm } from '@/components/auth/login-form'
import { safeNextPath } from '@/lib/safe-next'

export const metadata: Metadata = {
  title: 'Connexion',
  robots: { index: false, follow: false },
}

type LoginPageProps = {
  searchParams: Promise<{ next?: string }>
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { next } = await searchParams

  return (
    <AuthShell
      title="Connexion"
      description="Accédez à votre panier et à vos commandes."
    >
      <LoginForm next={safeNextPath(next)} />
    </AuthShell>
  )
}
