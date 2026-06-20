import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Typography } from "@/components/ui/typography"
import { Card, CardContent, CardTitle, CardDescription, CardHeader } from "@/components/ui/card"
import { BadgeCheck, ArrowRight, Activity, Sparkles, HeartPulse } from "lucide-react"

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[921px] flex items-center bg-surface-cream overflow-hidden">
        <div className="absolute inset-0 w-full h-full z-0">
          <div
            className="bg-cover bg-center w-full h-full opacity-30 mix-blend-multiply"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAuJXa-xIRp0sY3p2YoHPqEkVU7Vcb418Yy3B2gB9vWbh8hOjPHuBcsgYX3AOQU3kAX0Bx0PDt6PTx54D0--pL4H1hJdEXUZvtou8PN4aARa69gnu-Sq_uugSVeqeGacOvndQQKPhSTeSjleRQa65TTNMrniWojvPVwZQBaZJULuuSgdoPKTiqrbQAL5P4763Mi3AdgIRLhsoNlOmMpAok6gWQy7nuktfsmS-Gi84I72G2_Lzzi7W4boksYkM0ZG_GVfslVt0XDShFF')",
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-surface-cream via-surface-cream/80 to-transparent"></div>
        </div>
        <div className="relative z-10 w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-20 md:py-32">
          <div className="max-w-3xl space-y-8">
            <div className="inline-flex items-center space-x-2 bg-secondary-container/50 px-4 py-2 rounded-full backdrop-blur-sm">
              <BadgeCheck className="text-healing-sage size-4" />
              <Typography variant="label-sm" className="text-on-secondary-container">
                OASAS Approved Provider · Decades of Clinical Expertise
              </Typography>
            </div>
            
            <Typography variant="display-lg" className="text-primary text-balance md:text-display-lg text-display-lg-mobile">
              The Intersection of Clinical Science and Ancestral Soul.
            </Typography>
            
            <Typography variant="body-lg" className="text-secondary max-w-2xl text-balance">
              A sanctuary for profound self-discovery and holistic addiction recovery, designed for every body and every journey.
            </Typography>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 pt-4">
              <Button size="lg" className="w-full sm:w-auto shadow-sm hover:shadow-md" asChild>
                <Link href="/book">Book Your Discovery Session</Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                <Link href="/#services">Explore Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* The Path (Transformation Section) */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center mb-16 space-y-4">
            <Typography variant="headline-lg" className="text-primary">
              Your Journey: From Overwhelmed to Empowered
            </Typography>
            <Typography variant="body-md" className="max-w-2xl mx-auto">
              We honor your unique path. Our framework is designed to move you steadily toward clarity and deep healing.
            </Typography>
          </div>
          
          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-secondary-container -translate-y-1/2 z-0"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 relative z-10">
              {[
                { title: "Grounding", desc: "Establishing a safe, stable foundation for the work ahead.", icon: Activity },
                { title: "Exploration", desc: "Compassionately investigating the roots of unease.", icon: Sparkles },
                { title: "Integration", desc: "Weaving clinical insight with holistic practices.", icon: HeartPulse },
                { title: "Empowerment", desc: "Stepping into profound, sustained self-mastery.", icon: BadgeCheck },
              ].map((step, idx) => (
                <div key={idx} className="flex flex-col items-center text-center space-y-6">
                  <div className="w-20 h-20 rounded-full bg-surface-cream border border-secondary-container flex items-center justify-center shadow-sm relative bg-background">
                    <step.icon className="text-healing-sage size-8" />
                  </div>
                  <div>
                    <Typography variant="headline-md" className="text-xl mb-2 text-primary">{step.title}</Typography>
                    <Typography variant="body-md" className="text-sm">{step.desc}</Typography>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Pillars (Bento Grid) */}
      <section id="services" className="py-24 md:py-32 bg-surface-cream">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="mb-16">
            <Typography variant="headline-lg" className="mb-4">Our Service Pillars</Typography>
            <Typography variant="body-lg" className="max-w-2xl">A comprehensive approach addressing the mind, the body, and the spirit.</Typography>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
            {/* Clinical Recovery */}
            <Link href="/services/addiction-recovery" className="group">
              <Card className="h-full relative overflow-hidden transition-transform duration-300 group-hover:-translate-y-1 flex flex-col justify-between">
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Activity className="size-24 text-primary" />
                </div>
                <CardHeader className="relative z-10">
                  <span className="inline-block w-fit px-3 py-1 bg-primary/5 text-primary font-label-sm text-label-sm rounded-full mb-6">
                    Clinical
                  </span>
                  <CardTitle className="font-headline-md text-headline-md text-primary mb-2">Addiction Support & Therapy</CardTitle>
                  <CardDescription className="font-body-md text-body-md text-secondary">
                    Evidence-based clinical recovery modalities, trauma-informed care, and sustained support systems.
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10 pb-8">
                  <div className="flex items-center text-primary font-label-lg text-label-lg group-hover:text-healing-sage transition-colors">
                    Explore Clinical Care
                    <ArrowRight className="ml-2 size-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Sacred Healing */}
            <Link href="/services/ayurveda" className="group">
              <Card className="h-full relative overflow-hidden transition-transform duration-300 group-hover:-translate-y-1 flex flex-col justify-between">
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <HeartPulse className="size-24 text-primary" />
                </div>
                <CardHeader className="relative z-10">
                  <span className="inline-block w-fit px-3 py-1 bg-healing-sage/10 text-healing-sage font-label-sm text-label-sm rounded-full mb-6">
                    Holistic
                  </span>
                  <CardTitle className="font-headline-md text-headline-md text-primary mb-2">Ayurveda & Reflexology</CardTitle>
                  <CardDescription className="font-body-md text-body-md text-secondary">
                    Ancient bodily practices to restore physical balance, clear energy blockages, and promote cellular healing.
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10 pb-8">
                  <div className="flex items-center text-primary font-label-lg text-label-lg group-hover:text-healing-sage transition-colors">
                    Explore Healing Arts
                    <ArrowRight className="ml-2 size-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Spiritual Insights */}
            <Link href="/services/tarot" className="group">
              <Card className="h-full relative overflow-hidden transition-transform duration-300 group-hover:-translate-y-1 flex flex-col justify-between">
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Sparkles className="size-24 text-primary" />
                </div>
                <CardHeader className="relative z-10">
                  <span className="inline-block w-fit px-3 py-1 bg-on-tertiary-container/10 text-on-tertiary-container font-label-sm text-label-sm rounded-full mb-6">
                    Spiritual
                  </span>
                  <CardTitle className="font-headline-md text-headline-md text-primary mb-2">Tarot & Deep Insights</CardTitle>
                  <CardDescription className="font-body-md text-body-md text-secondary">
                    Intuitive guidance sessions to help you navigate life's crossroads with clarity and profound inner wisdom.
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10 pb-8">
                  <div className="flex items-center text-primary font-label-lg text-label-lg group-hover:text-healing-sage transition-colors">
                    Explore Spiritual Guidance
                    <ArrowRight className="ml-2 size-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
