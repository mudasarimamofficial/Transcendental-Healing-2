import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Typography } from "@/components/ui/typography"
import { Card, CardContent, CardTitle, CardHeader } from "@/components/ui/card"
import { Briefcase, HeartPulse, Users } from "lucide-react"
import Image from "next/image"

export default function AddictionRecoveryPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[819px] flex items-center justify-center overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSUljpsAxnWMguk6-Xxp9PfVE6-kfRK8MXmDcfbKzwJDdJ1jm5rRO9s9SQAEnGUhKXB5Ba0Ht4b5LPkrUPGLzjYSO5VhHrGj9dTcxZAnM9P0c6MEZM2gsh5448F_r37FQNKTTR09M2s8mMXcwBTqbwj9gJPVPjBE2FKjpnVzZkjmuR0G8CUAt2JCRstoh9uC7H3ksv01bUFdn4MB6ltpbXWT8WBkKKlRg9lR--d3TtKCLEDGRRfdJfO6UuNH6kNnfV9C5g2mALVnZr"
            alt="Serene wellness retreat space"
            fill
            className="object-cover opacity-20 object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-surface-bright/50 via-surface-bright/80 to-surface-cream"></div>
        </div>
        <div className="relative z-10 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center">
          <span className="inline-block font-label-lg text-label-lg text-tertiary-container tracking-[0.2em] uppercase mb-6 opacity-80">Addiction Recovery Support</span>
          <Typography variant="display-lg" className="text-primary max-w-4xl mx-auto leading-tight mb-8 md:text-display-lg text-display-lg-mobile">
            Compassionate Recovery Rooted in Science and Soul
          </Typography>
          <Typography variant="body-lg" className="text-on-surface-variant max-w-2xl mx-auto mb-12">
            A clinical recovery approach designed for those feeling overwhelmed or stuck. We integrate evidence-based therapies with holistic practices to guide you back to your true self in a sanctuary of emotional safety.
          </Typography>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto px-8 py-4 rounded-full" asChild>
              <Link href="/book">Book a Private Consultation</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Who it is for Section */}
      <section className="py-24 bg-surface-cream">
        <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="text-center mb-16">
            <Typography variant="headline-lg" className="text-primary mb-4">A Sanctuary for Healing</Typography>
            <Typography variant="body-lg" className="text-on-surface-variant max-w-2xl mx-auto">
              Tailored support structures honoring the unique complexities of your journey.
            </Typography>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <Card className="bg-surface-bright p-8 md:p-10 border-secondary-container hover:shadow-[0_20px_40px_-15px_rgba(26,31,53,0.05)] transition-all duration-500">
              <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center mb-6 text-primary">
                <Briefcase className="size-6" />
              </div>
              <CardTitle className="font-headline-md text-headline-md text-primary mb-4">For Professionals</CardTitle>
              <CardContent className="p-0">
                <Typography variant="body-md" className="text-on-surface-variant">
                  Discreet, high-level support for executives and high-performers seeking recovery without compromising their professional trajectory or privacy.
                </Typography>
              </CardContent>
            </Card>

            {/* Card 2 */}
            <Card className="bg-surface-bright p-8 md:p-10 border-secondary-container hover:shadow-[0_20px_40px_-15px_rgba(26,31,53,0.05)] transition-all duration-500">
              <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center mb-6 text-primary">
                <HeartPulse className="size-6" />
              </div>
              <CardTitle className="font-headline-md text-headline-md text-primary mb-4">Early Recovery</CardTitle>
              <CardContent className="p-0">
                <Typography variant="body-md" className="text-on-surface-variant">
                  Foundational stabilization and coping strategies for those in the vulnerable first stages of sobriety, building resilience day by day.
                </Typography>
              </CardContent>
            </Card>

            {/* Card 3 */}
            <Card className="bg-surface-bright p-8 md:p-10 border-secondary-container hover:shadow-[0_20px_40px_-15px_rgba(26,31,53,0.05)] transition-all duration-500">
              <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center mb-6 text-primary">
                <Users className="size-6" />
              </div>
              <CardTitle className="font-headline-md text-headline-md text-primary mb-4">Family Members</CardTitle>
              <CardContent className="p-0">
                <Typography variant="body-md" className="text-on-surface-variant">
                  Guidance and boundary-setting frameworks for loved ones navigating the complex emotional landscape of addiction within the family dynamic.
                </Typography>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-on-primary relative overflow-hidden" id="book">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYv02mLAFlU8laYvnEhN0zjzPPW9v39RjUjXj3AbLMoe0YDV6KvGBiwlVVOu9s6QCm_yzRd-kuouv_dOdCy5ergJfoQWdQZg9Plhoe-1x64bWGSULSRL97RdqdHMb-WtlJMt12GLGzlncqWFEvTO7yKIEToHQqmKjr1qeeMZTbekSTYriLhtrUaecS3UP9WUaiVrnQp3vDaaPvpXA7lPNZa1KEuMfvw3_U_1U_Tmbont-zIsP2fJlWHOWZ02QhfqTIWnYhbmZXc1xk"
            alt="Abstract waves"
            fill
            className="object-cover"
          />
        </div>
        <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto relative z-10 text-center">
          <Typography variant="display-lg" className="mb-6 md:text-display-lg text-display-lg-mobile text-surface-bright">Begin Your True Healing</Typography>
          <Typography variant="body-lg" className="text-primary-fixed-dim max-w-2xl mx-auto mb-10">
            Take the first step towards a sustainable, integrated recovery. Schedule a confidential discovery session to explore how our methodology aligns with your needs.
          </Typography>
          <Button size="lg" className="bg-tertiary-fixed text-tertiary-container hover:bg-tertiary-fixed-dim rounded-full" asChild>
            <Link href="/book">Book a Private Consultation</Link>
          </Button>
        </div>
      </section>
    </>
  )
}
