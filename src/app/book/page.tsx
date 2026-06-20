"use client"

import * as React from "react"
import { Typography } from "@/components/ui/typography"
import { Button } from "@/components/ui/button"
import { Stethoscope, Sparkles, Wand2, ArrowRight } from "lucide-react"

export default function BookSessionPage() {
  const [selectedService, setSelectedService] = React.useState("sacred")

  return (
    <>
      <main className="flex-grow pt-[120px] pb-32 px-margin-mobile md:px-margin-desktop relative">
        {/* Decorative Ambient Background Elements */}
        <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-surface-container-low blur-[120px] opacity-70"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-primary-fixed/20 blur-[150px] opacity-60"></div>
        </div>

        <div className="max-w-[800px] mx-auto w-full relative z-10">
          {/* Header Section */}
          <div className="text-center mb-16 space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-healing-sage/10 text-healing-sage font-label-sm text-label-sm uppercase tracking-widest">Booking</span>
            <Typography variant="display-lg" className="md:text-display-lg text-display-lg-mobile text-primary">Begin Your Transformation</Typography>
            <Typography variant="body-lg" className="text-on-surface-variant max-w-2xl mx-auto">Please select your preferred path to healing. We honor your journey and hold this space for your restorative practice.</Typography>
          </div>

          {/* Progress Tracker */}
          <div className="mb-16">
            <div className="flex justify-between items-center relative">
              {/* Progress Line Background */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-px bg-secondary-container -z-10"></div>
              {/* Progress Line Active */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/4 h-[2px] bg-tertiary-fixed-dim -z-10 transition-all duration-500 ease-out"></div>
              
              {/* Step Indicators */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-tertiary-fixed-dim text-tertiary flex items-center justify-center font-label-lg text-label-lg shadow-[0_0_20px_rgba(233,193,118,0.3)]">1</div>
                <span className="font-label-sm text-label-sm text-on-surface-variant hidden md:block">Path</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-surface-cream border border-secondary-fixed-dim text-surface-tint flex items-center justify-center font-label-lg text-label-lg transition-colors">2</div>
                <span className="font-label-sm text-label-sm text-surface-tint hidden md:block">Format</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-surface-cream border border-secondary-fixed-dim text-surface-tint flex items-center justify-center font-label-lg text-label-lg transition-colors">3</div>
                <span className="font-label-sm text-label-sm text-surface-tint hidden md:block">Time</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-surface-cream border border-secondary-fixed-dim text-surface-tint flex items-center justify-center font-label-lg text-label-lg transition-colors">4</div>
                <span className="font-label-sm text-label-sm text-surface-tint hidden md:block">Details</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-surface-cream border border-secondary-fixed-dim text-surface-tint flex items-center justify-center font-label-lg text-label-lg transition-colors">5</div>
                <span className="font-label-sm text-label-sm text-surface-tint hidden md:block">Confirm</span>
              </div>
            </div>
          </div>

          {/* Booking Container */}
          <div className="bg-surface-cream/60 backdrop-blur-md border border-secondary-container/40 rounded-[24px] p-6 md:p-12 shadow-[0_8px_40px_rgba(3,7,28,0.03)] relative overflow-hidden">
            <div className="transition-all duration-500 opacity-100 translate-y-0">
              <Typography variant="headline-lg" className="text-primary mb-8 text-center">Select Your Path</Typography>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Option A */}
                <label className="cursor-pointer group relative h-full">
                  <input 
                    className="peer sr-only" 
                    name="service" 
                    type="radio" 
                    value="clinical" 
                    checked={selectedService === "clinical"}
                    onChange={(e) => setSelectedService(e.target.value)}
                  />
                  <div className="h-full rounded-xl border border-secondary-container bg-surface-container-lowest p-6 transition-all duration-300 peer-checked:border-tertiary-fixed-dim peer-checked:bg-surface-cream peer-checked:shadow-[0_4px_24px_rgba(233,193,118,0.15)] group-hover:border-outline-variant flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center mb-4 text-primary group-hover:text-healing-sage transition-colors peer-checked:text-tertiary-fixed-dim">
                        <Stethoscope className="size-6" />
                      </div>
                      <Typography variant="headline-md" className="text-primary mb-2">Clinical Recovery</Typography>
                      <Typography variant="body-md" className="text-on-surface-variant text-sm line-clamp-3">Structured, evidence-based approaches integrated with holistic practices for sustainable healing.</Typography>
                    </div>
                    <div className="mt-6 flex justify-between items-center border-t border-secondary-container pt-4">
                      <Typography variant="label-lg" className="text-primary">From $150</Typography>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${selectedService === "clinical" ? 'border-tertiary-fixed-dim bg-tertiary-fixed-dim' : 'border-outline'}`}>
                        <div className={`w-2.5 h-2.5 rounded-full bg-surface-container-lowest transition-opacity ${selectedService === "clinical" ? 'opacity-100' : 'opacity-0'}`}></div>
                      </div>
                    </div>
                  </div>
                </label>

                {/* Option B */}
                <label className="cursor-pointer group relative h-full">
                  <input 
                    className="peer sr-only" 
                    name="service" 
                    type="radio" 
                    value="sacred" 
                    checked={selectedService === "sacred"}
                    onChange={(e) => setSelectedService(e.target.value)}
                  />
                  <div className="h-full rounded-xl border border-secondary-container bg-surface-container-lowest p-6 transition-all duration-300 peer-checked:border-tertiary-fixed-dim peer-checked:bg-surface-cream peer-checked:shadow-[0_4px_24px_rgba(233,193,118,0.15)] group-hover:border-outline-variant flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-tertiary-fixed-dim"></div>
                    <div>
                      <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center mb-4 text-primary group-hover:text-healing-sage transition-colors peer-checked:text-tertiary-fixed-dim">
                        <Sparkles className="size-6" />
                      </div>
                      <Typography variant="headline-md" className="text-primary mb-2">Sacred Healing</Typography>
                      <Typography variant="body-md" className="text-on-surface-variant text-sm line-clamp-3">Ayurvedic practices, reflexology, and breathwork to restore physical and energetic balance.</Typography>
                    </div>
                    <div className="mt-6 flex justify-between items-center border-t border-secondary-container pt-4">
                      <Typography variant="label-lg" className="text-primary">From $120</Typography>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${selectedService === "sacred" ? 'border-tertiary-fixed-dim bg-tertiary-fixed-dim' : 'border-outline'}`}>
                        <div className={`w-2.5 h-2.5 rounded-full bg-surface-container-lowest transition-opacity ${selectedService === "sacred" ? 'opacity-100' : 'opacity-0'}`}></div>
                      </div>
                    </div>
                  </div>
                </label>

                {/* Option C */}
                <label className="cursor-pointer group relative h-full">
                  <input 
                    className="peer sr-only" 
                    name="service" 
                    type="radio" 
                    value="spiritual" 
                    checked={selectedService === "spiritual"}
                    onChange={(e) => setSelectedService(e.target.value)}
                  />
                  <div className="h-full rounded-xl border border-secondary-container bg-surface-container-lowest p-6 transition-all duration-300 peer-checked:border-tertiary-fixed-dim peer-checked:bg-surface-cream peer-checked:shadow-[0_4px_24px_rgba(233,193,118,0.15)] group-hover:border-outline-variant flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center mb-4 text-primary group-hover:text-healing-sage transition-colors peer-checked:text-tertiary-fixed-dim">
                        <Wand2 className="size-6" />
                      </div>
                      <Typography variant="headline-md" className="text-primary mb-2">Spiritual Guidance</Typography>
                      <Typography variant="body-md" className="text-on-surface-variant text-sm line-clamp-3">Tarot, intuitive readings, and profound energetic alignment for inner clarity.</Typography>
                    </div>
                    <div className="mt-6 flex justify-between items-center border-t border-secondary-container pt-4">
                      <Typography variant="label-lg" className="text-primary">From $90</Typography>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${selectedService === "spiritual" ? 'border-tertiary-fixed-dim bg-tertiary-fixed-dim' : 'border-outline'}`}>
                        <div className={`w-2.5 h-2.5 rounded-full bg-surface-container-lowest transition-opacity ${selectedService === "spiritual" ? 'opacity-100' : 'opacity-0'}`}></div>
                      </div>
                    </div>
                  </div>
                </label>
              </div>

              {/* Navigation Action */}
              <div className="mt-12 flex justify-end">
                <Button size="lg" className="rounded-full shadow-[0_4px_30px_rgba(3,7,28,0.08)] flex items-center gap-2">
                  Continue <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
