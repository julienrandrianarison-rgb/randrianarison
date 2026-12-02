'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { safeNextPath } from '@/lib/safe-next'
import { SITE } from '@/lib/site'
import { createClient } from '@/lib/supabase/server'

export type AuthFormState = { error: string | null }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const UNEXPECTED_ERROR = 'Une erreur inattendue est survenue. Réessayez dans un instant.'
const RATE_LIMIT_ERROR = 'Trop de tentatives. Réessayez dans quelques minutes.'

function readCredentials(formData: FormData) {
  return {
    email: String(formData.get('email') ?? '').trim().toLowerCase(),
    password: String(formData.get('password') ?? ''),
  }
}

export async function signUpAction(
  _previousState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  if (formData.get('website')) return { error: UNEXPECTED_ERROR }

  const { email, password } = readCredentials(formData)
  const fullName = String(formData.get('full_name') ?? '').trim()
  const newsletterOptIn = formData.get('newsletter') === 'on'
  const termsAccepted = formData.get('terms') === 'on'

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return { error: 'Indiquez une adresse email valide.' }
  }
  if (fullName.length < 2 || fullName.length > 120) {
    return { error: 'Indiquez votre nom complet (2 caractères minimum).' }
  }
  if (password.length < 8 || password.length > 72) {
    return { error: 'Votre mot de passe doit contenir entre 8 et 72 caractères.' }
  }
  if (!termsAccepted) {
    return { error: 'Acceptez les conditions générales de vente pour créer votre compte.' }
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo:
        process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? `${SITE.url}/auth/callback`,
      data: {
        full_name: fullName,
        newsletter_opt_in: newsletterOptIn ? 'true' : 'false',
      },
    },
  })

  if (error) {
    if (error.code === 'weak_password') {
      return { error: 'Ce mot de passe est trop faible. Essayez une phrase plus longue.' }
    }
    if (error.code === 'over_email_send_rate_limit' || error.code === 'over_request_rate_limit') {
      return { error: RATE_LIMIT_ERROR }
    }
    // Same message for an existing address, so the form cannot be used to find accounts.
    return {
      error: 'Création du compte impossible. Vérifiez vos informations ou connectez-vous.',
    }
  }

  redirect('/auth/sign-up-success')
}

export async function signInAction(
  _previousState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  if (formData.get('website')) return { error: UNEXPECTED_ERROR }

  const { email, password } = readCredentials(formData)
  const next = safeNextPath(formData.get('next'))

  if (!EMAIL_PATTERN.test(email) || password.length === 0) {
    return { error: 'Adresse email ou mot de passe incorrect.' }
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    if (error.code === 'email_not_confirmed') {
      return {
        error: 'Confirmez d’abord votre adresse email : ouvrez le lien reçu par courriel.',
      }
    }
    if (error.code === 'over_request_rate_limit') return { error: RATE_LIMIT_ERROR }
    if (error.status && error.status >= 500) return { error: UNEXPECTED_ERROR }
    return { error: 'Adresse email ou mot de passe incorrect.' }
  }

  revalidatePath('/', 'layout')
  redirect(next)
}

export async function signOutAction() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  redirect('/')
}
