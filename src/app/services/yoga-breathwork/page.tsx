import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Typography } from "@/components/ui/typography"
import { Brain, Accessibility, Heart, Home, Laptop, RockingChair, Wind } from "lucide-react"

export default function YogaBreathworkPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[819px] flex items-center px-margin-mobile md:px-margin-desktop">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDKGH0BrNs7dYRw_bB7cxJGsAx75fvfj40Gi0wt-pZtzBKGtCYHKU9oGhQdkjUwTVQQOpQUa9Cbo0hXrZ0RNk1cmhl4g7M3acRt2pAR78XSJBQcLaX4ejWFQYbooD8pKPHzPzA1XNInS-_AABn_Kws4dLo58c4lvUIFZHgdf-GymYzxcH3Opqj0SLK750h9SgpBxU5KO3fjtQ5U8wAe4JNchjPwK2A-qgeU5saWdFppgWQhvLfDQFXyr-0rPxeIuWSaT0ScVOqFwTtV')",
            }}
          ></div>
          <div className="absolute inset-0 bg-surface-cream/70 backdrop-blur-sm md:bg-gradient-to-r md:from-surface-cream/95 md:via-surface-cream/80 md:to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-container-max mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <div className="flex flex-col justify-center py-20 md:py-32">
            <span className="font-label-lg text-label-lg text-healing-sage tracking-widest uppercase mb-4 block">Yoga & Breathwork</span>
            <Typography variant="display-lg" className="md:text-display-lg text-display-lg-mobile text-primary mb-6">Empowerment in Every Breath</Typography>
            <Typography variant="body-lg" className="text-secondary mb-10 max-w-md">Discover a movement practice where every body is celebrated. Cultivate resilience, nervous system regulation, and profound self-acceptance through trauma-informed yoga and pranayama.</Typography>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="w-fit" asChild>
                <Link href="/book">Reserve Your Mat</Link>
              </Button>
              <Button size="lg" variant="outline" className="w-fit text-primary border-tertiary-fixed-dim" asChild>
                <Link href="#method">Explore The Method</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* The Method / Philosophy Section */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop bg-surface" id="method">
        <div className="max-w-container-max mx-auto">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <Typography variant="headline-lg" className="text-primary mb-4">The Method</Typography>
            <Typography variant="body-md" className="text-secondary">A sanctuary for all bodies, prioritizing accessibility, emotional safety, and somatic healing over aesthetic perfection.</Typography>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            <div className="md:col-span-2 md:row-span-2 bg-surface-cream border border-secondary-container rounded-lg p-10 flex flex-col justify-end relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA9oYc4hidlmMNXPH4uO82EvVHSoOxpp_vO7M4WuhbPMuVhmPD0oCMhZDHhZx5OicPIIp2T7zTpAE9SwZM5UpIk28snbksvTNJOI_l9exIV7irWOXYwSXk5FMATxtBnlCWhrQr0mKKfYXgCb3WYT4VFl8x-njIqTyEhjSi5do6UvS0eev89HPouKdx2kzcpHYak77WKG2Kz6_Ktbfx_wen1zQPnEQUzOzjURHNuYMp-WYgePbtKfAgKvN3aR0i6TgaApk-rhUdphuop')",
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent"></div>
              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 bg-healing-sage/20 text-surface-cream font-label-sm text-label-sm px-3 py-1 rounded-full mb-4 backdrop-blur-md">
                  <Brain className="size-4" />
                  Radical Acceptance
                </span>
                <Typography variant="headline-md" className="text-surface-container-lowest mb-3">Bridging the Gap</Typography>
                <Typography variant="body-md" className="text-surface-container-low max-w-md">Drawing from Jacquelyn's personal journey as a plus-size yogi, our practice dismantles traditional barriers. We focus on how the pose feels, not how it looks, creating a safe container for profound somatic exploration.</Typography>
              </div>
            </div>
            <div className="bg-surface-cream border border-secondary-container rounded-lg p-8 flex flex-col items-start hover:shadow-[0_20px_40px_-15px_rgba(3,7,28,0.05)] transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center mb-6 text-primary">
                <Accessibility className="size-6" />
              </div>
              <Typography variant="headline-md" className="text-primary mb-2">Accessibility First</Typography>
              <Typography variant="body-md" className="text-secondary">Props aren't crutches; they are tools for deeper exploration. Every session integrates modifications tailored to your unique anatomical needs.</Typography>
            </div>
            <div className="bg-primary text-surface-cream rounded-lg p-8 flex flex-col items-start relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 opacity-10">
                <Wind className="size-32" />
              </div>
              <div className="w-12 h-12 rounded-full bg-ether-indigo-light flex items-center justify-center mb-6 text-surface-cream">
                <Heart className="size-6" />
              </div>
              <Typography variant="headline-md" className="text-surface-container-lowest mb-2">Trauma-Informed</Typography>
              <Typography variant="body-md" className="text-surface-container-low relative z-10">Pacing, language, and environment are carefully curated to support nervous system regulation and establish a profound sense of safety.</Typography>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars of Practice (Offerings) */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop bg-surface-cream">
        <div className="max-w-container-max mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <Typography variant="headline-lg" className="text-primary mb-4">Offerings</Typography>
              <Typography variant="body-md" className="text-secondary">Structured pathways designed to meet you exactly where you are today.</Typography>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Private 1:1 Sessions", desc: "In-home, highly personalized guidance. Ideal for beginners, injury recovery, or deepening a specific aspect of your practice.",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9bIAJU9On56jYHA-J567XF-0GFMnf_2ChkAmpisY5A-L3F4uiYsgBaOaI2dJ693iIEESlY0l0AOB9Hwsov5ydm5DSEfoUHSnmNS_RtMwEae80t8CX2K_7bZ9-xt9GuCIQcN9vDpej-dKK24gaMVqz5quQ9kjaLxeSgF40RDKxGEUQ6SBiUADOeiGdD131VcEzWOKRE3ZPlUG7EYVBLuQvwlNPDeE-3gBrFvqbBNBy9onIagWo00BkMYN3SHgI_Q5C1KO7it4mfuoN"
              },
              {
                title: "Virtual Group Classes", desc: "Community-driven sessions accessible from anywhere. Focus on foundational alignment and synchronized breathwork.",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCqhBIBFVXx1CfOVFN0GApKs9D9ECoJQoJYegLOZ0cndC4RxyOWMLcm6GSP5M6oJbBllQSxngYHl33Gc_GuYutosEGHig7kpE20cZDIK8aLNZQdY7nQWe_JovatHfjDFNjfItJ4KxUFNAvUm_8K24vJh6rZJIXSiSDudKHpQ2fReZHkbWsRbuQ68ucSifABBuVFV9xfmsRXCtAvXMutIvSh366eWOQkt4jla3EBnrlWKgyaegPh8xxPpwWt4kjB4v0hddQg90vDEsej"
              },
              {
                title: "Chair & Restorative", desc: "Ultra-gentle practices utilizing props and chairs to eliminate strain, focusing entirely on deep relaxation and joint mobility.",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAn82nRNXIL7NkgaaRB5C74lohRQZWhjM9nTKVLyIkBHIa3871SnxlSa8nuapcFzvcZy5DTlNfFOqvujXqfsVfYifEjc8w8AmftZp3Vr4EmfL-m55ga2MGd0Jncmc_GWuAHMmTb6wzT9xzw18iHxQ_1tExMXQNDSTWHeVxv7GGgTSm8lovu8HtYLyTpxSEG3ks0i2cJWkatQbDkH5c1u-bhTRrZct9juD-fI2yrAs-CHktxTz23FpVYEy9uLCZ-HIJ0oxzJwasHJb56"
              }
            ].map((offering, idx) => (
              <div key={idx} className="group border border-secondary-container bg-surface p-8 rounded-lg hover:border-healing-sage transition-colors duration-300">
                <div
                  className="h-48 mb-6 rounded bg-cover bg-center overflow-hidden"
                  style={{ backgroundImage: `url('${offering.img}')` }}
                ></div>
                <Typography variant="headline-md" className="text-primary mb-3">{offering.title}</Typography>
                <Typography variant="body-md" className="text-secondary mb-6">{offering.desc}</Typography>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Breathwork Section */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop bg-primary text-surface-cream overflow-hidden">
        <div className="max-w-container-max mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2 relative">
            <div className="absolute -inset-10 bg-gradient-to-tr from-healing-sage/10 to-transparent rounded-full blur-3xl"></div>
            <div className="relative rounded-lg overflow-hidden border border-surface-tint/30 aspect-[4/5]">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDy0AggsC9dWx29OLQ47VcE0b7kaklmkhRlrBpzmhy8HzhnkYO4cIpKxnjuUmt3ncFE4gZyPhOqLojVsvQ1jhEcIFFrgn5sgP4z4WUQ-dyAaVNAhOrNCftzaZEpoXNevR7N-HUZZU5MgjBBpalML6qiG6GMxw7iV6F67N6EiYduveXR9Mkj7P7hRWq0SJkv8zyhRR9iWT2C-DODT64fCy9OusmLcxqMEPMIQ_YP669Fst4ziyei0ZoW7NZJitZtK0tMaWRVEd4OVQNK')" }}
              ></div>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <span className="inline-flex items-center gap-2 bg-surface-tint/20 text-inverse-primary font-label-sm text-label-sm px-3 py-1 rounded-full mb-6">
              <Wind className="size-4" />
              Pranayama
            </span>
            <Typography variant="display-lg" className="md:text-display-lg text-display-lg-mobile text-surface-container-lowest mb-6">The Science of Stillness</Typography>
            <Typography variant="body-lg" className="text-primary-fixed-dim mb-8">Breathwork is the physiological bridge to the parasympathetic nervous system. By consciously altering our breathing patterns, we directly command the body to shift from 'fight or flight' into 'rest and digest.'</Typography>
            <ul className="space-y-6 mb-10">
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-surface-tint/20 flex items-center justify-center shrink-0 mt-1">
                  <Wind className="size-4 text-tertiary-fixed-dim" />
                </div>
                <div>
                  <Typography variant="label-lg" className="text-surface-container-lowest mb-1">Nervous System Regulation</Typography>
                  <Typography variant="body-md" className="text-primary-fixed-dim">Techniques specifically designed to down-regulate hyperarousal and anxiety.</Typography>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-surface-tint/20 flex items-center justify-center shrink-0 mt-1">
                  <Brain className="size-4 text-tertiary-fixed-dim" />
                </div>
                <div>
                  <Typography variant="label-lg" className="text-surface-container-lowest mb-1">Enhanced Interoception</Typography>
                  <Typography variant="body-md" className="text-primary-fixed-dim">Developing the ability to perceive internal bodily sensations with clarity and without judgment.</Typography>
                </div>
              </li>
            </ul>
            <Button size="lg" className="bg-surface-container-lowest text-primary hover:bg-surface-container-low transition-colors duration-300">
              Learn Breathwork
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing / Schedule Table */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop bg-surface">
        <div className="max-w-container-max mx-auto">
          <div className="text-center mb-16">
            <Typography variant="headline-lg" className="text-primary mb-4">Investment & Schedule</Typography>
            <Typography variant="body-md" className="text-secondary max-w-2xl mx-auto">Transparent pricing for profound transformation. Sliding scale available upon request for marginalized communities.</Typography>
          </div>
          <div className="bg-surface-cream border border-secondary-container rounded-lg overflow-hidden max-w-4xl mx-auto shadow-[0_10px_30px_-15px_rgba(3,7,28,0.05)]">
            <div className="grid grid-cols-1 md:grid-cols-4 border-b border-secondary-container bg-surface-container-low/50 p-6">
              <div className="md:col-span-2 font-label-lg text-label-lg text-primary">Service</div>
              <div className="font-label-lg text-label-lg text-primary hidden md:block">Duration</div>
              <div className="font-label-lg text-label-lg text-primary hidden md:block">Investment</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 border-b border-secondary-container hover:bg-surface-container-lowest transition-colors p-6">
              <div className="md:col-span-2 flex items-center gap-4">
                <Home className="text-healing-sage size-6" />
                <div>
                  <div className="font-body-lg text-body-lg text-primary">Private In-Home Session</div>
                  <div className="font-body-md text-body-md text-secondary">Personalized assessment and practice</div>
                </div>
              </div>
              <div className="flex items-center font-body-md text-body-md text-secondary mt-4 md:mt-0">75 mins</div>
              <div className="flex items-center font-body-lg text-body-lg text-primary mt-2 md:mt-0">$120</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 border-b border-secondary-container hover:bg-surface-container-lowest transition-colors p-6">
              <div className="md:col-span-2 flex items-center gap-4">
                <Laptop className="text-healing-sage size-6" />
                <div>
                  <div className="font-body-lg text-body-lg text-primary">Virtual Group Class Drop-In</div>
                  <div className="font-body-md text-body-md text-secondary">Tuesdays & Thursdays, 7AM EST</div>
                </div>
              </div>
              <div className="flex items-center font-body-md text-body-md text-secondary mt-4 md:mt-0">60 mins</div>
              <div className="flex items-center font-body-lg text-body-lg text-primary mt-2 md:mt-0">$20</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 border-b border-secondary-container hover:bg-surface-container-lowest transition-colors p-6">
              <div className="md:col-span-2 flex items-center gap-4">
                <RockingChair className="text-healing-sage size-6" />
                <div>
                  <div className="font-body-lg text-body-lg text-primary">Chair/Restorative Package</div>
                  <div className="font-body-md text-body-md text-secondary">Bundle of 4 focused gentle sessions</div>
                </div>
              </div>
              <div className="flex items-center font-body-md text-body-md text-secondary mt-4 md:mt-0">4 x 60 mins</div>
              <div className="flex items-center font-body-lg text-body-lg text-primary mt-2 md:mt-0">$350</div>
            </div>
          </div>
          <div className="mt-12 text-center">
            <Button size="lg" className="px-10 py-4" asChild>
              <Link href="/book">View Full Schedule & Book</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
