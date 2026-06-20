"use server"

import { z } from "zod"
import { createClient } from "@/lib/supabase/server"
import { resend } from "@/lib/resend/client"

const NewsletterSchema = z.object({
  email: z.string().email("Please provide a valid email address."),
})

export async function subscribeNewsletter(prevState: any, formData: FormData) {
  try {
    const email = formData.get("email")
    const validatedData = NewsletterSchema.parse({ email })

    if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
      const supabase = await createClient()
      const { error: dbError } = await supabase
        .from('newsletter_subscribers')
        .insert([{ email: validatedData.email }])
      
      // Error code 23505 is unique violation in Postgres
      if (dbError && dbError.code === '23505') {
        return { error: "You are already subscribed to the newsletter!" }
      } else if (dbError) {
        console.error("Newsletter Supabase error:", dbError)
        return { error: "Failed to subscribe. Please try again later." }
      }
    }

    if (resend && process.env.NEXT_PUBLIC_FROM_EMAIL) {
      await resend.emails.send({
        from: `Transcendental Healing <${process.env.NEXT_PUBLIC_FROM_EMAIL}>`,
        to: [validatedData.email],
        subject: "Welcome to Transcendental Healing",
        text: "Thank you for joining our newsletter. We look forward to sharing our journey with you."
      })
    }

    return { success: true }
  } catch (err: any) {
    if (err?.errors && Array.isArray(err.errors) && err.errors.length > 0) {
      return { error: err.errors[0].message }
    }
    return { error: "An unexpected error occurred. Please try again." }
  }
}
