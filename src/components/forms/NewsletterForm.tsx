"use client"

import * as React from "react"
import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import { subscribeNewsletter } from "@/app/actions/newsletter"

export function NewsletterForm() {
  const [state, formAction, isPending] = useActionState(subscribeNewsletter, null)

  return (
    <form className="space-y-3 mt-4" action={formAction}>
      <label className="sr-only" htmlFor="footer-email">Email address</label>
      <input
        className="w-full bg-background border border-secondary-container rounded-md px-4 py-2 font-body-md text-body-md focus:outline-none focus:border-healing-sage focus:ring-1 focus:ring-healing-sage placeholder-outline transition-colors"
        id="footer-email"
        name="email"
        placeholder="Email address"
        type="email"
        required
        disabled={isPending || state?.success}
      />
      {state?.error && (
        <p className="text-error text-sm font-body-sm">{state.error}</p>
      )}
      {state?.success && (
        <p className="text-healing-sage text-sm font-body-sm">Thank you for subscribing!</p>
      )}
      <Button 
        className="w-full rounded-md" 
        type="submit" 
        disabled={isPending || state?.success}
      >
        {isPending ? "Subscribing..." : state?.success ? "Subscribed" : "Newsletter Signup"}
      </Button>
    </form>
  )
}
