import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthShell } from '@/components/auth/auth-shell'
import { buttonVariants } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Lien invalide',
  robots: { index: false, follow: false },
}

export default function AuthErrorPage() {
  return (
    <AuthShell
      title="Ce lien n’est plus valide"
      description="Le lien de confirmation est peut-être expiré ou déjà utilisé. Connectez-vous ou demandez un nouveau lien en créant votre compte à nouveau."
    >
      <div className="flex flex-col gap-3">
        <Link href="/auth/login" className={buttonVariants({ size: 'lg' }) + ' h-11 w-full'}>
          Me connecter
        </Link>
        <Link
          href="/auth/sign-up"
          className={buttonVariants({ variant: 'outline', size: 'lg' }) + ' h-11 w-full'}
        >
          Créer un compte
        </Link>
      </div>
    </AuthShell>
  )
}
