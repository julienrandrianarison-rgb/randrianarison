'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createSession, destroySession, hashPassword, verifyPassword } from '@/lib/auth'
import { query, queryOne } from '@/lib/db'
import { safeNextPath } from '@/lib/safe-next'

export type AuthFormState = { error: string | null }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const UNEXPECTED_ERROR = 'Une erreur inattendue est survenue. Réessayez dans un instant.'
const RATE_LIMIT_ERROR = 'Trop de tentatives. Réessayez dans quelques minutes.'
const INVALID_LOGIN = 'Adresse email ou mot de passe incorrect.'

const MAX_FAILED_LOGINS = 10
const LOGIN_WINDOW_MINUTES = 15

// Hash factice : on vérifie quand même un mot de passe si l'email n'existe pas,
// pour que le temps de réponse ne révèle pas quels comptes existent.
const DUMMY_HASH =
  'scrypt$16384$8$1$AAAAAAAAAAAAAAAAAAAAAA==$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=='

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

  let userId: string
  try {
    const passwordHash = await hashPassword(password)
    const created = await queryOne<{ id: string }>(
      `with new_user as (
         insert into public.users (email, password_hash)
         values ($1, $2)
         returning id
       )
       insert into public.profiles (id, full_name, newsletter_opt_in)
       select id, $3, $4 from new_user
       returning id`,
      [email, passwordHash, fullName, newsletterOptIn],
    )
    if (!created) return { error: UNEXPECTED_ERROR }
    userId = created.id
    await createSession(userId)
  } catch (error) {
    // 23505 = adresse déjà utilisée. Même message générique pour ne pas révéler les comptes.
    if ((error as { code?: string }).code === '23505') {
      return {
        error: 'Création du compte impossible. Vérifiez vos informations ou connectez-vous.',
      }
    }
    return { error: UNEXPECTED_ERROR }
  }

  revalidatePath('/', 'layout')
  redirect('/compte')
}

export async function signInAction(
  _previousState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  if (formData.get('website')) return { error: UNEXPECTED_ERROR }

  const { email, password } = readCredentials(formData)
  const next = safeNextPath(formData.get('next'))

  if (!EMAIL_PATTERN.test(email) || password.length === 0) {
    return { error: INVALID_LOGIN }
  }

  try {
    const attempts = await queryOne<{ failures: number }>(
      `select count(*)::int as failures
         from public.login_attempts
        where email = $1 and created_at > now() - make_interval(mins => $2)`,
      [email, LOGIN_WINDOW_MINUTES],
    )
    if ((attempts?.failures ?? 0) >= MAX_FAILED_LOGINS) return { error: RATE_LIMIT_ERROR }

    const user = await queryOne<{ id: string; password_hash: string }>(
      'select id, password_hash from public.users where email = $1',
      [email],
    )
    const valid = await verifyPassword(password, user?.password_hash ?? DUMMY_HASH)

    if (!user || !valid) {
      await query('insert into public.login_attempts (email) values ($1)', [email])
      await query("delete from public.login_attempts where created_at < now() - interval '1 day'")
      return { error: INVALID_LOGIN }
    }

    await query('delete from public.login_attempts where email = $1', [email])
    await createSession(user.id)
  } catch {
    return { error: UNEXPECTED_ERROR }
  }

  revalidatePath('/', 'layout')
  redirect(next)
}

export async function signOutAction() {
  await destroySession()
  revalidatePath('/', 'layout')
  redirect('/')
}
