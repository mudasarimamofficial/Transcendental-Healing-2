import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Typography } from "@/components/ui/typography"
import { Flower2, Hand } from "lucide-react"
import Image from "next/image"

export default function AyurvedaReflexologyPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-16 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          <div className="lg:col-span-5 z-10 pr-8">
            <span className="text-tertiary-fixed-dim font-label-lg text-label-lg uppercase tracking-widest block mb-6">Bridging Science and Soul</span>
            <Typography variant="display-lg" className="mb-8 leading-tight md:text-display-lg text-display-lg-mobile text-primary">
              Ancient Rhythms for Modern Restoration
            </Typography>
            <Typography variant="body-lg" className="mb-10 max-w-md text-secondary">
              A synthesized approach to healing. We unite the precision of physiological reflexology with the profound wisdom of Ayurvedic botanical science to reset your nervous system.
            </Typography>
            <Button size="lg" className="bg-primary text-tertiary-fixed-dim hover:bg-ether-indigo-light shadow-[0_20px_40px_-15px_rgba(3,7,28,0.2)] rounded-sm" asChild>
              <Link href="/book">Explore The Session</Link>
            </Button>
          </div>
          <div className="lg:col-span-7 mt-16 lg:mt-0 relative">
            <div className="aspect-[4/5] md:aspect-[3/2] w-full rounded-lg overflow-hidden bg-surface-cream border border-secondary-container relative">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3rC-bR8AoNWE8bHVA1gDu0xalTqNDyEGQ180UjRsmXeWvKZp8P-NDmQIDXU9tee5zCCvIu3On9kAF4iUcPWfvKcZdfwOT0mFnLH8Xc3ItCyHbjSncGitVQMI-sNSBgsnYWIuPeh-a41Ho0L4MGmF0Hwg_q8odkL-iwdNxeIYg8izFoaCmE8YJsSW0JN07usVJxT_XYz_86QDZsPlWvricmth9c4iLKOKYw8nirk5DnC5yH-w3J7qPNS6ON-4aOo_ZZvQuBjxRzYfL"
                alt="Massage oil pouring"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent mix-blend-multiply"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-surface-cream border-y border-secondary-container/50 py-32">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="flex flex-col md:flex-row gap-16 md:gap-32">
            <div className="md:w-1/3">
              <Typography variant="headline-lg" className="text-primary mb-6">Philosophy</Typography>
              <div className="w-12 h-px bg-tertiary-fixed-dim mb-6"></div>
            </div>
            <div className="md:w-2/3 space-y-16">
              <div>
                <Typography variant="headline-md" className="text-primary mb-4">The Science of Prana</Typography>
                <Typography variant="body-md" className="text-secondary max-w-2xl leading-relaxed">
                  Vital energy, or Prana, is not merely a spiritual concept, but a physiological reality mirrored in the subtle electrical currents of our nervous system. By stimulating specific neural pathways through reflexology, we actively direct this flow, releasing stagnant tension and initiating profound cellular repair.
                </Typography>
              </div>
              <div>
                <Typography variant="headline-md" className="text-primary mb-4">Body-Mind Equilibrium</Typography>
                <Typography variant="body-md" className="text-secondary max-w-2xl leading-relaxed">
                  True healing requires the body to feel safe. Our Ayurvedic integrations—using temperature, specific herbal infusions, and rhythmic pressure—signal to the parasympathetic nervous system that it is time to rest, digest, and restore. We do not force healing; we create the precise environment where your body remembers how to heal itself.
                </Typography>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Session Experience */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-32">
        <div className="text-center mb-20">
          <Typography variant="headline-lg" className="text-primary mb-4">The Session Experience</Typography>
          <Typography variant="body-lg" className="text-secondary max-w-xl mx-auto">
            An intentional, in-home sanctuary designed to isolate you from daily stressors and facilitate deep restorative work.
          </Typography>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div className="col-span-1 md:col-span-2 bg-surface-cream rounded border border-secondary-container p-8 flex flex-col justify-end min-h-[400px] relative overflow-hidden group">
            <div className="absolute inset-0 z-0">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDlN8jkv3WdcDLpEdgzBGGNIfyusGxc3ncjNa3JIolYeeiZazoNgL0ter4NeRx_mAeW00aeAvdJ7kZutJb4BzLr_XEaky5GJt6MPFNoCzY50USFvIhjboxtc3kuhKnYtBhh8E65IzPIB9UsYCEkJDdrBYPqQ_WqAoLdVmlrGqCCENXx17XAteJ0zTeDipzT2lmZKjnBcNwq5egQiJ5vSwOofFK__yM0WzbY9fStxgm33pSfkKY-cDjD9enMFTeknNRdnnJlDlPfRAa"
                alt="River stones on linen cloth"
                fill
                className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-cream via-surface-cream/50 to-transparent"></div>
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-full bg-healing-sage/20 flex items-center justify-center mb-6">
                <Hand className="text-healing-sage size-6" />
              </div>
              <Typography variant="headline-md" className="text-primary mb-3">Reflexology Maps</Typography>
              <Typography variant="body-md" className="text-secondary max-w-md">
                Precision pressure applied to specific micro-maps on the feet and hands, directly correlating to major organ systems and neural clusters to release systemic tension.
              </Typography>
            </div>
          </div>
          <div className="col-span-1 bg-surface-cream rounded border border-secondary-container p-8 flex flex-col justify-between min-h-[400px]">
            <div>
              <div className="w-12 h-12 rounded-full bg-tertiary-fixed-dim/20 flex items-center justify-center mb-6">
                <Flower2 className="text-tertiary-fixed-dim size-6" />
              </div>
              <Typography variant="headline-md" className="text-primary mb-3">Ayurvedic Infusions</Typography>
              <Typography variant="body-md" className="text-secondary">
                Custom-blended warm herbal oils, selected based on your current doshic imbalance, are absorbed transdermally to nourish tissues and calm the mind.
              </Typography>
            </div>
            <div className="mt-8 relative h-40">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBO-NaCnKhEy6pxzd3z6Gqsmq2ViuXEAhbMiY-RCLQwt4hlgJnXEvvRJOcIfuqZaddEDgxqCdQ_9LAqcUNTmT_zubn1epksQGn3IfJh2DZsFaEm0fjpJqNHuYHxdl2AqkUHHP30SF_y4zk-LLNjVv1vsy3twaKXOfJaQNMR3XwPr-3u1wbzAFwkDAIFvIqq1SC8dQn0oY1EQo66MtvkjJeFsl08UpBP3cwIKufmjcOaH1umyhdHua098dD0VxbO9kS7e-cuVyD6wRF2"
                alt="Ayurvedic herbs"
                fill
                className="object-cover rounded"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-on-primary py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 mix-blend-overlay">
          <svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern height="40" id="grid" patternUnits="userSpaceOnUse" width="40">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"></path>
              </pattern>
            </defs>
            <rect fill="url(#grid)" height="100%" width="100%"></rect>
          </svg>
        </div>
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 text-center">
          <Typography variant="display-lg" className="mb-12 md:text-display-lg text-display-lg-mobile text-surface-bright">Begin Your Restoration</Typography>
          <Typography variant="body-lg" className="text-primary-fixed-dim max-w-2xl mx-auto mb-16">
            Space is limited as we prioritize profound attention for each client. Reserve your dedicated time for deep healing and recalibration.
          </Typography>
          <Button size="lg" className="bg-transparent border border-tertiary-fixed-dim text-tertiary-fixed-dim hover:bg-tertiary-fixed-dim hover:text-primary rounded-sm" asChild>
            <Link href="/book">Book Your Restoration Session</Link>
          </Button>
        </div>
      </section>
    </>
  )
}
