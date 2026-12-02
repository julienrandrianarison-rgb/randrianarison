'use server'

import { revalidatePath } from 'next/cache'
import { getCurrentUser } from '@/lib/auth'
import { query } from '@/lib/db'

export type ProfileFormState = { error: string | null; saved: boolean }

const PHONE_PATTERN = /^[+\d\s().-]{6,30}$/

export async function updateProfileAction(
  _previousState: ProfileFormState,
  formData: FormData,
): Promise<ProfileFormState> {
  const fullName = String(formData.get('full_name') ?? '').trim()
  const phone = String(formData.get('phone') ?? '').trim()
  const newsletterOptIn = formData.get('newsletter') === 'on'

  if (fullName.length < 2 || fullName.length > 120) {
    return { error: 'Indiquez votre nom complet (2 caractères minimum).', saved: false }
  }
  if (!PHONE_PATTERN.test(phone)) {
    return { error: 'Indiquez un numéro de téléphone valide.', saved: false }
  }

  const user = await getCurrentUser()
  if (!user) return { error: 'Connectez-vous pour modifier votre profil.', saved: false }

  try {
    await query(
      `insert into public.profiles (id, full_name, phone, newsletter_opt_in)
       values ($1, $2, $3, $4)
       on conflict (id) do update
         set full_name = excluded.full_name,
             phone = excluded.phone,
             newsletter_opt_in = excluded.newsletter_opt_in`,
      [user.id, fullName, phone, newsletterOptIn],
    )
  } catch {
    return { error: 'Enregistrement impossible pour le moment. Réessayez.', saved: false }
  }

  revalidatePath('/compte')
  return { error: null, saved: true }
}
