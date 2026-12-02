'use client'

import { useActionState } from 'react'
import { updateProfileAction, type ProfileFormState } from '@/app/actions/profile'
import { Button } from '@/components/ui/button'
import { TextField } from '@/components/text-field'
import type { Profile } from '@/lib/types'

const initialState: ProfileFormState = { error: null, saved: false }

export function ProfileForm({ profile }: { profile: Profile }) {
  const [state, formAction, isPending] = useActionState(updateProfileAction, initialState)

  return (
    <form action={formAction} className="space-y-5">
      <TextField
        id="profile_full_name"
        name="full_name"
        label="Nom complet"
        autoComplete="name"
        defaultValue={profile.full_name}
        minLength={2}
        maxLength={120}
        required
      />
      <TextField
        id="profile_phone"
        name="phone"
        type="tel"
        label="Téléphone"
        autoComplete="tel"
        defaultValue={profile.phone}
        minLength={6}
        maxLength={30}
        required
      />
      <label className="flex items-start gap-3 text-sm">
        <input
          type="checkbox"
          name="newsletter"
          defaultChecked={profile.newsletter_opt_in}
          className="mt-0.5 size-4 accent-evergreen"
        />
        <span>Recevoir les nouvelles saveurs et les offres de fin d’année par courriel.</span>
      </label>

      {state.error && (
        <p role="alert" className="text-sm text-destructive">
          {state.error}
        </p>
      )}
      {state.saved && !state.error && (
        <p role="status" className="text-sm text-muted-foreground">
          Informations enregistrées.
        </p>
      )}

      <Button type="submit" className="h-11 px-6" disabled={isPending}>
        {isPending ? 'Enregistrement…' : 'Enregistrer'}
      </Button>
    </form>
  )
}
