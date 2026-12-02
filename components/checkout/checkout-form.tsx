'use client'

import { useActionState } from 'react'
import { placeOrderAction, type OrderFormState } from '@/app/actions/orders'
import { HoneypotField } from '@/components/honeypot-field'
import { Button } from '@/components/ui/button'
import { TextField } from '@/components/text-field'

const initialState: OrderFormState = { error: null }

type CheckoutFormProps = {
  defaultName: string
  defaultPhone: string
}

const textAreaClass =
  'min-h-24 rounded-md border border-input bg-card px-3 py-2 text-base text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'

export function CheckoutForm({ defaultName, defaultPhone }: CheckoutFormProps) {
  const [state, formAction, isPending] = useActionState(placeOrderAction, initialState)

  return (
    <form action={formAction} className="space-y-5">
      <HoneypotField />

      <TextField
        id="customer_name"
        name="customer_name"
        label="Nom complet"
        autoComplete="name"
        defaultValue={defaultName}
        minLength={2}
        maxLength={120}
        required
      />
      <TextField
        id="customer_phone"
        name="customer_phone"
        type="tel"
        label="Téléphone"
        hint="Pour vous joindre au sujet de la livraison."
        autoComplete="tel"
        defaultValue={defaultPhone}
        minLength={6}
        maxLength={30}
        required
      />

      <div className="flex flex-col gap-1.5">
        <label htmlFor="delivery_address" className="text-sm font-medium">
          Adresse de livraison
        </label>
        <textarea
          id="delivery_address"
          name="delivery_address"
          autoComplete="street-address"
          aria-describedby="delivery_address-hint"
          minLength={5}
          maxLength={300}
          required
          className={textAreaClass}
        />
        <p id="delivery_address-hint" className="text-xs text-muted-foreground">
          Quartier, rue, ville et point de repère.
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="notes" className="text-sm font-medium">
          Remarques <span className="font-normal text-muted-foreground">(facultatif)</span>
        </label>
        <textarea id="notes" name="notes" maxLength={500} className={textAreaClass} />
      </div>

      {state.error && (
        <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          {state.error}
        </p>
      )}

      <Button type="submit" size="lg" className="h-11 w-full text-base" disabled={isPending}>
        {isPending ? 'Envoi de la commande…' : 'Confirmer ma commande'}
      </Button>
    </form>
  )
}
