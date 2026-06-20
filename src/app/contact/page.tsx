import * as React from "react"
import { Typography } from "@/components/ui/typography"
import { Button } from "@/components/ui/button"
import { ContactForm } from "@/components/forms/ContactForm"
import { MapPin, Globe, Clock, LifeBuoy, ChevronDown } from "lucide-react"
import Image from "next/image"

export default function ContactPage() {
  return (
    <>
      <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop w-full max-w-container-max mx-auto relative">
        {/* Subtle Background Blur */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary-fixed/20 rounded-full blur-[120px] -z-10 pointer-events-none opacity-50"></div>
        
        {/* Hero Section */}
        <section className="text-center mb-16 md:mb-24">
          <Typography variant="display-lg" className="md:text-display-lg text-display-lg-mobile text-primary mb-6">
            We Meet You Where You Are
          </Typography>
          <Typography variant="body-lg" className="text-secondary max-w-2xl mx-auto">
            Whether you seek the sanctuary of our Rochester space or the comfort of your own home, we are committed to holding space for your profound healing journey.
          </Typography>
        </section>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-surface-container-lowest border border-secondary-fixed p-8 md:p-12 rounded-2xl">
              <Typography variant="headline-lg" className="text-primary mb-2">Request a Private Consultation</Typography>
              <Typography variant="body-md" className="text-secondary mb-10">Please share a brief note about what brings you here. All communications are strictly confidential.</Typography>
              
              <ContactForm />
            </div>
          </div>

          {/* Right Column: Info & Map */}
          <div className="lg:col-span-5 space-y-8">
            {/* Service Area Card */}
            <div className="bg-surface-container-lowest border border-secondary-fixed rounded-2xl overflow-hidden">
              <div className="h-48 w-full bg-surface-variant relative">
                <Image 
                  alt="Service Area Map" 
                  className="w-full h-full object-cover opacity-80" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoeSSeRhX5JSJISO1hKnpl5nLqx8lxUraONgBfc9BXCjNI_bWPZJn6PBcRg9BTZcmSx9wurFwEXrTxZx_Dr9xhe-cJNezIgNbGk7wM012YxsHTbHXWbd4eKNVcNoBCciCPeBzPnR6QoyE0qXg3qArGCgoLuC7TbiArOxj9uEe_BlRt2aWABk7YEnD5212qriGnElFp_Y5iNJasXemleM2ivxbiXIL-U2w90DyoNTx_GEJZCSiFgQH1VB9TeUdQsMhonKKRDKW0Mg5t" 
                  fill
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest to-transparent"></div>
              </div>
              <div className="p-8 relative -mt-12 bg-surface-container-lowest rounded-t-3xl">
                <Typography variant="headline-md" className="text-primary mb-4 flex items-center gap-2">
                  <MapPin className="text-healing-sage size-6" />
                  Service Areas
                </Typography>
                <ul className="space-y-4 font-body-md text-body-md text-secondary">
                  <li className="flex items-start gap-3">
                    <MapPin className="text-outline text-opacity-50 mt-0.5 size-5 shrink-0" />
                    <div>
                      <strong className="text-primary font-medium block">In-Person Sanctuary</strong>
                      Rochester, NY & Surrounding Suburbs
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Globe className="text-outline text-opacity-50 mt-0.5 size-5 shrink-0" />
                    <div>
                      <strong className="text-primary font-medium block">Virtual Space</strong>
                      Global availability via secure telehealth platforms.
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-surface-container-lowest border border-secondary-fixed p-8 rounded-2xl">
              <Typography variant="headline-md" className="text-primary mb-4 flex items-center gap-2">
                <Clock className="text-healing-sage size-6" />
                Clinical Hours
              </Typography>
              <Typography variant="body-md" className="text-secondary mb-4">
                To maintain the integrity of our energetic work, we observe structured hours for consultations and sessions.
              </Typography>
              <div className="space-y-2 font-body-md text-body-md text-on-surface-variant">
                <div className="flex justify-between border-b border-secondary-fixed/50 pb-2">
                  <span>Monday – Thursday</span>
                  <span>9:00 AM – 6:00 PM EST</span>
                </div>
                <div className="flex justify-between border-b border-secondary-fixed/50 pb-2">
                  <span>Friday</span>
                  <span>10:00 AM – 3:00 PM EST</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span>Weekends</span>
                  <span className="text-secondary italic">Rest & Integration</span>
                </div>
              </div>
            </div>

            {/* Emergency Notice */}
            <div className="bg-surface-cream border border-secondary-container p-6 rounded-2xl flex gap-4 items-start">
              <LifeBuoy className="text-tertiary-fixed-dim size-6 shrink-0" />
              <div>
                <Typography variant="label-lg" className="text-primary mb-1">Crisis Support</Typography>
                <Typography variant="body-md" className="text-secondary text-sm">
                  This practice does not provide emergency psychiatric services. If you are experiencing a life-threatening clinical crisis, please dial 988 or proceed to your nearest emergency room immediately.
                </Typography>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
