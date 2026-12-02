import type { Metadata } from 'next'
import { AuthShell } from '@/components/auth/auth-shell'
import { SignUpForm } from '@/components/auth/sign-up-form'

export const metadata: Metadata = {
  title: 'Créer un compte',
  robots: { index: false, follow: false },
}

export default function SignUpPage() {
  return (
    <AuthShell
      title="Créer un compte"
      description="Un compte permet de commander, de suivre vos commandes et de retrouver votre adresse."
    >
      <SignUpForm />
    </AuthShell>
  )
}
