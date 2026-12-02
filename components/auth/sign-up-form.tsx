'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { signUpAction, type AuthFormState } from '@/app/actions/auth'
import { HoneypotField } from '@/components/honeypot-field'
import { Button } from '@/components/ui/button'
import { TextField } from '@/components/text-field'

const initialState: AuthFormState = { error: null }

export function SignUpForm() {
  const [state, formAction, isPending] = useActionState(signUpAction, initialState)

  return (
    <form action={formAction} className="space-y-5">
      <HoneypotField />

      <TextField
        id="signup_full_name"
        name="full_name"
        label="Nom complet"
        autoComplete="name"
        minLength={2}
        maxLength={120}
        required
      />
      <TextField
        id="signup_email"
        name="email"
        type="email"
        label="Adresse email"
        autoComplete="email"
        required
      />
      <TextField
        id="signup_password"
        name="password"
        type="password"
        label="Mot de passe"
        hint="8 caractères minimum."
        autoComplete="new-password"
        minLength={8}
        maxLength={72}
        required
      />

      <div className="space-y-3">
        <label className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            name="terms"
            required
            className="mt-0.5 size-4 accent-evergreen"
          />
          <span>
            J’accepte les{' '}
            <Link href="/conditions-generales" className="underline underline-offset-4">
              conditions générales de vente
            </Link>{' '}
            et la{' '}
            <Link href="/confidentialite" className="underline underline-offset-4">
              politique de confidentialité
            </Link>
            .
          </span>
        </label>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="newsletter" className="mt-0.5 size-4 accent-evergreen" />
          <span>Recevoir les nouvelles saveurs et les offres de fin d’année (facultatif).</span>
        </label>
      </div>

      {state.error && (
        <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          {state.error}
        </p>
      )}

      <Button type="submit" size="lg" className="h-11 w-full text-base" disabled={isPending}>
        {isPending ? 'Création du compte…' : 'Créer mon compte'}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Déjà inscrit ?{' '}
        <Link href="/auth/login" className="font-medium text-foreground underline underline-offset-4">
          Me connecter
        </Link>
      </p>
    </form>
  )
}
