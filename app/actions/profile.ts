'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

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

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { error: 'Connectez-vous pour modifier votre profil.', saved: false }

  const { error } = await supabase.from('profiles').upsert(
    {
      id: user.id,
      full_name: fullName,
      phone,
      newsletter_opt_in: newsletterOptIn,
    },
    { onConflict: 'id' },
  )

  if (error) {
    return { error: 'Enregistrement impossible pour le moment. Réessayez.', saved: false }
  }

  revalidatePath('/compte')
  return { error: null, saved: true }
}
