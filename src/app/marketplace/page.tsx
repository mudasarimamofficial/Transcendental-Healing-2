import * as React from "react"
import { Typography } from "@/components/ui/typography"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function MarketplacePage() {
  return (
    <>
      <main className="pt-32 pb-24">
        {/* Hero Section */}
        <section className="relative px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pt-24 pb-20 text-center">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-tertiary-fixed/30 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
          <Typography variant="display-lg" className="md:text-display-lg text-display-lg-mobile text-primary mb-6 max-w-4xl mx-auto">
            Curated for the Conscious Soul
          </Typography>
          <Typography variant="body-lg" className="text-secondary max-w-2xl mx-auto">
            Elevating our partner ecosystem into a mindful marketplace. Discover brands and artisans that meticulously align with your journey towards holistic wellbeing, spiritual clarity, and sustainable living.
          </Typography>
        </section>

        {/* Category Filters */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-16">
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-6 py-2 bg-primary text-surface-cream rounded-full font-label-sm text-label-sm uppercase tracking-widest transition-colors duration-300">All Partners</button>
            <button className="px-6 py-2 bg-transparent text-secondary border border-secondary-container rounded-full font-label-sm text-label-sm uppercase tracking-widest hover:bg-surface-variant transition-colors duration-300">Wellness Essentials</button>
            <button className="px-6 py-2 bg-transparent text-secondary border border-secondary-container rounded-full font-label-sm text-label-sm uppercase tracking-widest hover:bg-surface-variant transition-colors duration-300">Sustainable Living</button>
            <button className="px-6 py-2 bg-transparent text-secondary border border-secondary-container rounded-full font-label-sm text-label-sm uppercase tracking-widest hover:bg-surface-variant transition-colors duration-300">Holistic Nutrition</button>
          </div>
        </section>

        {/* Marketplace Grid */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1: SATI */}
            <article className="group flex flex-col bg-surface-cream border border-secondary-container rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500">
              <div className="relative h-72 overflow-hidden bg-surface-variant">
                <Image 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                  alt="SATI Mindfulness" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuALMKz2akLPyEz6zdjebma3EOFS9AxNsITunVXzU-Xnw-PtpOoUeGYT_X6SZ8GgEgdQ27y4f8ljM8hjkXrtSyckiAwQjrEPeYCBQEdfD04lq0dadj9i2Tg4HpcVmaESi4SR1lsXdqIhdW9wrzj5ylt2U_UjNuO4mokLwMofdVaCdIHF9uKFWgihX3dcJyD5TOBMlUViMhrOg1aG4i8n6avtzLRpNbSdKb2HP0vHloXUylsBagQhoS70POTdhJHrZMYnS6HVdAZBSIUR" 
                  fill
                />
                <div className="absolute top-4 left-4 bg-surface-cream/90 backdrop-blur-sm px-3 py-1 rounded font-label-sm text-label-sm text-primary uppercase tracking-wider">
                  Wellness Essentials
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <Typography variant="headline-lg" className="text-primary mb-3">SATI Mindfulness</Typography>
                <Typography variant="body-md" className="text-secondary mb-8 flex-grow">
                  Handcrafted meditation tools and sensory instruments designed to anchor your practice in the present moment. Ethically sourced materials reflecting the purity of intention.
                </Typography>
                <div className="bg-surface border border-secondary-fixed-dim rounded-lg p-4 mb-6 flex justify-between items-center">
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Movement Discount</span>
                  <span className="font-label-lg text-label-lg text-primary tracking-widest bg-healing-sage/10 px-3 py-1 rounded">JACKIE</span>
                </div>
                <a className="inline-flex items-center gap-2 font-label-lg text-label-lg text-primary hover:text-healing-sage transition-colors duration-300" href="#">
                  Explore Collection <ArrowRight className="size-4" />
                </a>
              </div>
            </article>

            {/* Card 2: Cumin Club */}
            <article className="group flex flex-col bg-surface-cream border border-secondary-container rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500">
              <div className="relative h-72 overflow-hidden bg-surface-variant">
                <Image 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                  alt="The Cumin Club" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDK3GjaLNS78j__Gb1UcPagcGbdRhqjSwieS7109y145ViAzfo2mI7qvQ8a6lbAEkCbjBIZdNTaCZIORVDTbvP_QIEt8YveTX2GnYcQUoL9IE6TX2G_PNII-nyeY7jqQSe8J6Y4zmzPcQemYQcH2urBjcoLDa-Rh3YWY-yzxnY3Fl_nAQPuHoiL9H5t0Q_GHUAq8ege9j00j6eiYxNztjRsbomEaGTUC6nUAsmyAt84D6tkNbqnZfopMJIQ_EFKQFqb_xMBfTYQFs4A" 
                  fill
                />
                <div className="absolute top-4 left-4 bg-surface-cream/90 backdrop-blur-sm px-3 py-1 rounded font-label-sm text-label-sm text-primary uppercase tracking-wider">
                  Holistic Nutrition
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <Typography variant="headline-lg" className="text-primary mb-3">The Cumin Club</Typography>
                <Typography variant="body-md" className="text-secondary mb-8 flex-grow">
                  Nourish your physical vessel with chef-curated, ayurvedic-inspired meals. Plant-based nutrition designed to support energetic alignment and systemic balance.
                </Typography>
                <div className="bg-surface border border-secondary-fixed-dim rounded-lg p-4 mb-6 flex justify-between items-center">
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Movement Discount</span>
                  <span className="font-label-lg text-label-lg text-primary tracking-widest bg-healing-sage/10 px-3 py-1 rounded">JACKIE</span>
                </div>
                <a className="inline-flex items-center gap-2 font-label-lg text-label-lg text-primary hover:text-healing-sage transition-colors duration-300" href="#">
                  View Menu <ArrowRight className="size-4" />
                </a>
              </div>
            </article>

            {/* Card 3: Earth & Ether */}
            <article className="group flex flex-col bg-surface-cream border border-secondary-container rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500">
              <div className="relative h-72 overflow-hidden bg-surface-variant">
                <Image 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                  alt="Earth & Ether" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSPlbR8qPYbmb-9oViQW5xmIHQf__7jHNL2ZBTLteXnQz3xmG0U0fzjhNh1xNaeIX2LZS_vMaTfV30gvP6kaYIanOj_B9irfwDqnRIasuBYtq5eBZleTaBW5SscF5mZtWgmogoVDrpwrvKelEb2vL-cbqAEtXjfhLe4wj5SWHB0nyGD8Moik9hLvGbW8O1J94D0_04XFzg3NbEqDXvFjWq9ZAhAU3bzFbhp9l5gYYd21extj8WIu9TGwSCYNOnIBB4z2M8kvPIaA4t" 
                  fill
                />
                <div className="absolute top-4 left-4 bg-surface-cream/90 backdrop-blur-sm px-3 py-1 rounded font-label-sm text-label-sm text-primary uppercase tracking-wider">
                  Sustainable Living
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <Typography variant="headline-lg" className="text-primary mb-3">Earth & Ether</Typography>
                <Typography variant="body-md" className="text-secondary mb-8 flex-grow">
                  Conscious apothecary and home goods formulated with reverence for the planet. Elevate your daily rituals with zero-waste, botanical-infused essentials.
                </Typography>
                <div className="bg-surface border border-secondary-fixed-dim rounded-lg p-4 mb-6 flex justify-between items-center">
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Movement Discount</span>
                  <span className="font-label-lg text-label-lg text-primary tracking-widest bg-healing-sage/10 px-3 py-1 rounded">JACKIE</span>
                </div>
                <a className="inline-flex items-center gap-2 font-label-lg text-label-lg text-primary hover:text-healing-sage transition-colors duration-300" href="#">
                  Shop Rituals <ArrowRight className="size-4" />
                </a>
              </div>
            </article>

          </div>
        </section>

        {/* Partnership Inquiry CTA */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mt-32">
          <div className="bg-surface-variant rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-healing-sage/10 rounded-full blur-[80px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] pointer-events-none"></div>
            
            <Typography variant="headline-lg" className="text-primary mb-6 relative z-10">
              Align With Our Mission
            </Typography>
            <Typography variant="body-lg" className="text-secondary max-w-2xl mx-auto mb-10 relative z-10">
              We selectively partner with brands that share our unwavering commitment to transformative healing, inclusivity, and sustainable practices. If your mission resonates deeply with ours, let's explore how we can elevate consciousness together.
            </Typography>
            
            <Button size="lg" className="rounded hover:bg-tertiary transition-colors duration-300 relative z-10 px-10" asChild>
              <Link href="/contact">Submit Partnership Inquiry</Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  )
}
