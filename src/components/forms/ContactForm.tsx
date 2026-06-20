"use client"

import * as React from "react"
import { useActionState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { submitContact } from "@/app/actions/contact"
import { Turnstile } from "@marsidev/react-turnstile"

const ContactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  service_type: z.string().min(1, "Service type is required"),
  message: z.string().optional(),
  'cf-turnstile-response': z.string().min(1, "Spam protection verification failed")
})

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContact, null)
  
  const { register, formState: { errors }, setValue } = useForm<z.infer<typeof ContactSchema>>({
    resolver: zodResolver(ContactSchema),
    defaultValues: {
      name: "",
      email: "",
      service_type: "",
      message: "",
      'cf-turnstile-response': ""
    }
  })

  // We still use the native formAction so it works with JS disabled gracefully if possible,
  // but we also hook into Turnstile's onVerify.
  
  if (state?.success) {
    return (
      <div className="bg-healing-sage/10 border border-healing-sage/30 rounded-xl p-8 text-center">
        <h3 className="text-xl font-headline-md text-primary mb-2">Request Received</h3>
        <p className="text-secondary font-body-md">
          Thank you for reaching out. We have received your inquiry and will be in touch shortly to schedule your consultation.
        </p>
      </div>
    )
  }

  return (
    <form className="space-y-8" action={formAction}>
      {/* Name Input */}
      <div className="relative">
        <input 
          className="peer block w-full appearance-none border-0 border-b border-secondary-fixed bg-transparent px-0 py-3 text-on-surface focus:border-healing-sage focus:outline-none focus:ring-0 transition-colors placeholder-transparent" 
          id="name" 
          placeholder="Preferred Name" 
          {...register("name")}
        />
        <label 
          className="absolute top-3 left-0 -z-10 origin-[0] text-secondary transition-all duration-300 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-healing-sage peer-not-placeholder-shown:-translate-y-6 peer-not-placeholder-shown:scale-75" 
          htmlFor="name"
        >
          Preferred Name
        </label>
        {errors.name && <p className="text-error text-sm mt-1">{errors.name.message}</p>}
      </div>

      {/* Email Input */}
      <div className="relative">
        <input 
          className="peer block w-full appearance-none border-0 border-b border-secondary-fixed bg-transparent px-0 py-3 text-on-surface focus:border-healing-sage focus:outline-none focus:ring-0 transition-colors placeholder-transparent" 
          id="email" 
          placeholder="Email Address" 
          type="email"
          {...register("email")}
        />
        <label 
          className="absolute top-3 left-0 -z-10 origin-[0] text-secondary transition-all duration-300 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-healing-sage peer-not-placeholder-shown:-translate-y-6 peer-not-placeholder-shown:scale-75" 
          htmlFor="email"
        >
          Email Address
        </label>
        {errors.email && <p className="text-error text-sm mt-1">{errors.email.message}</p>}
      </div>

      {/* Service Type Dropdown */}
      <div className="relative border-b border-secondary-fixed pb-2">
        <label className="block font-label-sm text-label-sm text-secondary mb-1" htmlFor="service_type">Area of Interest</label>
        <select 
          className="block w-full appearance-none border-0 bg-transparent px-0 py-2 text-on-surface focus:ring-0 focus:outline-none cursor-pointer" 
          id="service_type"
          {...register("service_type")}
        >
          <option disabled value="">Select an avenue of healing...</option>
          <option value="addiction">Addiction Recovery Support</option>
          <option value="ayurveda">Ayurvedic Healing</option>
          <option value="yoga">Yoga & Breathwork</option>
          <option value="general">General Consultation</option>
        </select>
        <ChevronDown className="absolute right-0 bottom-3 text-secondary pointer-events-none size-5" />
        {errors.service_type && <p className="text-error text-sm mt-1">{errors.service_type.message}</p>}
      </div>

      {/* Message Input */}
      <div className="relative pt-4">
        <textarea 
          className="peer block w-full appearance-none border-0 border-b border-secondary-fixed bg-transparent px-0 py-3 text-on-surface focus:border-healing-sage focus:outline-none focus:ring-0 transition-colors resize-none placeholder-transparent" 
          id="message" 
          placeholder="Your Intention or Inquiry" 
          rows={4}
          {...register("message")}
        ></textarea>
        <label 
          className="absolute top-7 left-0 -z-10 origin-[0] text-secondary transition-all duration-300 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-healing-sage peer-not-placeholder-shown:-translate-y-6 peer-not-placeholder-shown:scale-75" 
          htmlFor="message"
        >
          Your Intention or Inquiry
        </label>
      </div>

      {/* Turnstile */}
      {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && (
        <div className="pt-2">
          <Turnstile 
            siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} 
            onSuccess={(token) => setValue('cf-turnstile-response', token)}
            options={{ theme: 'light' }}
          />
          <input type="hidden" {...register('cf-turnstile-response')} />
          {errors['cf-turnstile-response'] && <p className="text-error text-sm mt-1">{errors['cf-turnstile-response'].message}</p>}
        </div>
      )}

      {state?.error && (
        <div className="p-4 bg-error/10 text-error rounded-md text-sm">
          {state.error}
        </div>
      )}

      <div className="pt-4">
        <Button size="lg" className="w-full sm:w-auto rounded-full px-10" type="submit" disabled={isPending}>
          {isPending ? "Submitting..." : "Submit Request"}
        </Button>
      </div>
    </form>
  )
}
