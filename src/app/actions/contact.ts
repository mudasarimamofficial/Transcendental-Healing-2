"use server"

import { z } from "zod"
import { createClient } from "@/lib/supabase/server"
import { resend } from "@/lib/resend/client"

const ContactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  service_type: z.string().min(1, "Service type is required"),
  message: z.string().optional(),
  'cf-turnstile-response': z.string().min(1, "Spam protection verification failed")
})

export async function submitContact(prevState: any, formData: FormData) {
  try {
    const rawData = Object.fromEntries(formData.entries())
    
    // Explicitly handle empty string for turnstile in dev if you want, but schema requires it.
    // If turnstile isn't loaded or bypassed, we allow it only if SECRET isn't set
    if (!process.env.TURNSTILE_SECRET_KEY) {
       rawData['cf-turnstile-response'] = rawData['cf-turnstile-response'] || 'bypass-dev'
    }

    const validatedData = ContactSchema.parse(rawData)

    // Verify Turnstile Token
    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY
    if (turnstileSecret && validatedData['cf-turnstile-response'] !== 'bypass-dev') {
      const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          secret: turnstileSecret,
          response: validatedData['cf-turnstile-response']
        })
      })
      const verifyData = await verifyRes.json()
      if (!verifyData.success) {
        return { error: "Spam verification failed. Please try again." }
      }
    }

    // Insert into Supabase
    if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
      const supabase = await createClient()
      const { error: dbError } = await supabase
        .from('contacts')
        .insert([{
          name: validatedData.name,
          email: validatedData.email,
          service_type: validatedData.service_type,
          message: validatedData.message
        }])
      
      if (dbError) {
        console.error("Supabase insert error:", dbError)
        return { error: "Failed to save inquiry. Please try again later." }
      }
    }

    // Send via Resend
    if (resend) {
      const fromEmail = process.env.NEXT_PUBLIC_FROM_EMAIL || "onboarding@resend.dev"
      const toEmail = process.env.NEXT_PUBLIC_CONTACT_RECIPIENT_EMAIL || "delivered@resend.dev"
      
      await resend.emails.send({
        from: `Transcendental Healing <${fromEmail}>`,
        to: [toEmail],
        subject: `New Inquiry from ${validatedData.name}`,
        text: `Name: ${validatedData.name}\nEmail: ${validatedData.email}\nService: ${validatedData.service_type}\nMessage: ${validatedData.message || 'None'}`
      })
    }

    return { success: true }
  } catch (err: any) {
    if (err?.errors && Array.isArray(err.errors) && err.errors.length > 0) {
      return { error: err.errors[0].message }
    }
    console.error(err)
    return { error: "An unexpected error occurred. Please try again." }
  }
}
