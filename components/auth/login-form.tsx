'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { signInAction, type AuthFormState } from '@/app/actions/auth'
import { HoneypotField } from '@/components/honeypot-field'
import { Button } from '@/components/ui/button'
import { TextField } from '@/components/text-field'

const initialState: AuthFormState = { error: null }

export function LoginForm({ next }: { next: string }) {
  const [state, formAction, isPending] = useActionState(signInAction, initialState)

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="next" value={next} />
      <HoneypotField />

      <TextField
        id="login_email"
        name="email"
        type="email"
        label="Adresse email"
        autoComplete="email"
        required
      />
      <TextField
        id="login_password"
        name="password"
        type="password"
        label="Mot de passe"
        autoComplete="current-password"
        required
      />

      {state.error && (
        <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          {state.error}
        </p>
      )}

      <Button type="submit" size="lg" className="h-11 w-full text-base" disabled={isPending}>
        {isPending ? 'Connexion…' : 'Me connecter'}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Pas encore de compte ?{' '}
        <Link href="/auth/sign-up" className="font-medium text-foreground underline underline-offset-4">
          Créer un compte
        </Link>
      </p>
    </form>
  )
}
