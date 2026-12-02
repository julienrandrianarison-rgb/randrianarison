import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthShell } from '@/components/auth/auth-shell'
import { buttonVariants } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Vérifiez votre boîte mail',
  robots: { index: false, follow: false },
}

export default function SignUpSuccessPage() {
  return (
    <AuthShell
      title="Vérifiez votre boîte mail"
      description="Nous vous avons envoyé un lien de confirmation. Ouvrez-le pour activer votre compte, puis connectez-vous."
    >
      <Link href="/auth/login" className={buttonVariants({ size: 'lg' }) + ' h-11 w-full'}>
        Aller à la connexion
      </Link>
    </AuthShell>
  )
}
