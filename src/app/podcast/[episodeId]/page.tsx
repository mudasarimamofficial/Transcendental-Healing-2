"use client"

import * as React from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Typography } from "@/components/ui/typography"
import { 
  Play, 
  Calendar, 
  Clock, 
  RotateCcw, 
  FastForward, 
  Volume2, 
  CircleDot, 
  FileText, 
  ChevronDown, 
  ArrowRight, 
  ArrowLeft,
  BookOpen
} from "lucide-react"
import Image from "next/image"

export default function PodcastEpisodePage() {
  const { episodeId } = useParams()
  const [isTranscriptOpen, setIsTranscriptOpen] = React.useState(false)

  return (
    <>
      {/* Hero Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-20 md:mb-32">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Episode Art */}
          <div className="w-full md:w-1/3 flex-shrink-0">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-[0_20px_40px_-15px_rgba(26,31,53,0.1)] relative">
              <Image 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWbKKNA8rwDcagCIJYgEZpeCdNXK7mgAGWC7QJfk0wvz69G5I5Ed3iaKiWexj5RLiUgAdPz9aeKKJH5P1lnUheDp7ovNGGoBsLPBxA2aRUjF7mQKj2BIWVZlQAOBsZsPkZsomxdhEvUIiifNKec_DRePrsDvHnrMUM2eTm_AF0brNhXDnTuVdnw1bGCL6YrrACj_FBKXO7lgeF7llatfvWVGvxt0n-6fFXSddsgg2WtEFidc5BCRFVezshnBFivu-grYHqu7OwgWpD" 
                alt="Episode Art" 
                fill
                priority
                className="object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>
          </div>
          {/* Episode Details */}
          <div className="w-full md:w-2/3 flex flex-col justify-center">
            <div className="flex items-center flex-wrap gap-4 mb-6">
              <span className="bg-healing-sage/20 text-healing-sage px-4 py-1.5 rounded-full font-label-sm text-label-sm tracking-widest uppercase">
                Episode {episodeId || "42"}
              </span>
              <span className="text-on-surface-variant font-body-md text-body-md flex items-center gap-2">
                <Calendar className="size-4" />
                October 24, 2024
              </span>
              <span className="text-on-surface-variant font-body-md text-body-md flex items-center gap-2">
                <Clock className="size-4" />
                45 min
              </span>
            </div>
            <Typography variant="display-lg" className="md:text-display-lg text-display-lg-mobile text-primary mb-6 leading-tight">
              The Theology of Pain
            </Typography>
            <Typography variant="body-lg" className="text-secondary mb-10 max-w-2xl leading-relaxed">
              An exploration of suffering as a catalyst for profound spiritual awakening. We sit down with Dr. Aris Thorne to deconstruct the intersection of chronic pain, ancient wisdom, and modern resilience.
            </Typography>
            {/* Audio Player Component */}
            <div className="bg-surface-cream rounded-2xl p-6 md:p-8 border border-secondary-fixed shadow-[0_30px_60px_-15px_rgba(26,31,53,0.05)] w-full max-w-3xl">
              <div className="flex items-center gap-6">
                <Button size="icon" className="w-16 h-16 rounded-full flex-shrink-0 shadow-sm">
                  <Play className="size-8" />
                </Button>
                <div className="flex-grow flex flex-col gap-2">
                  <div className="flex justify-between items-end mb-1">
                    <span className="font-label-sm text-label-sm text-primary">00:00</span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">45:12</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-dim rounded-full overflow-hidden relative cursor-pointer">
                    <div className="absolute top-0 left-0 h-full bg-tertiary-fixed-dim w-1/3 rounded-full"></div>
                  </div>
                </div>
                <div className="hidden md:flex items-center gap-4 text-on-surface-variant">
                  <button className="hover:text-primary transition-colors"><RotateCcw className="size-5" /></button>
                  <button className="hover:text-primary transition-colors"><FastForward className="size-5" /></button>
                  <button className="hover:text-primary transition-colors"><Volume2 className="size-5" /></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <hr className="border-t border-secondary-container mb-20 md:mb-32" />
      </div>

      {/* Content Structure */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-20 md:mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Main Content Column */}
          <div className="lg:col-span-8 flex flex-col gap-12">
            {/* Show Notes */}
            <article className="prose prose-lg max-w-none">
              <Typography variant="headline-lg" className="text-primary mb-6">Episode Overview</Typography>
              <Typography variant="body-lg" className="text-secondary mb-6 leading-relaxed">
                In this deeply moving episode, we traverse the often-misunderstood landscape of physical and emotional suffering. Dr. Aris Thorne introduces the concept of "Theological Pain"—not merely as a symptom to be eradicated, but as a potential doorway to heightened spiritual consciousness.
              </Typography>
              <Typography variant="headline-md" className="text-primary mt-10 mb-4">Key Insights</Typography>
              <ul className="space-y-4 mb-8 list-none pl-0">
                <li className="flex items-start gap-3">
                  <CircleDot className="text-healing-sage size-4 mt-1 shrink-0" />
                  <div>
                    <strong className="font-medium text-primary block">The Myth of Endless Comfort:</strong>
                    <span className="font-body-md text-body-md text-secondary block mt-1">Why modern wellness culture's obsession with constant comfort may be hindering profound spiritual growth.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CircleDot className="text-healing-sage size-4 mt-1 shrink-0" />
                  <div>
                    <strong className="font-medium text-primary block">Somatic Resonance:</strong>
                    <span className="font-body-md text-body-md text-secondary block mt-1">Techniques for listening to the body's distress signals without immediate judgment or the rush to 'fix' them.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CircleDot className="text-healing-sage size-4 mt-1 shrink-0" />
                  <div>
                    <strong className="font-medium text-primary block">Alchemical Healing:</strong>
                    <span className="font-body-md text-body-md text-secondary block mt-1">Transforming the base metal of trauma into the gold of empathetic wisdom and presence.</span>
                  </div>
                </li>
              </ul>
            </article>

            {/* Transcript Accordion */}
            <div className="bg-surface-cream rounded-2xl border border-secondary-fixed p-6 md:p-8">
              <button 
                className="w-full flex justify-between items-center text-left focus:outline-none" 
                onClick={() => setIsTranscriptOpen(!isTranscriptOpen)}
              >
                <div className="flex items-center gap-3">
                  <FileText className="text-primary size-6" />
                  <Typography variant="headline-md" className="text-primary m-0">Full Transcript</Typography>
                </div>
                <ChevronDown className={`text-primary size-6 transition-transform duration-300 ${isTranscriptOpen ? 'rotate-180' : ''}`} />
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isTranscriptOpen ? 'max-h-[2000px] opacity-100 mt-6' : 'max-h-0 opacity-0'}`}
              >
                <div className="font-body-md text-body-md text-secondary space-y-4 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
                  <p><strong className="text-primary">Host [00:00:05]:</strong> Welcome back to Transcendental Healing. Today we are wading into waters that many try to avoid: the nature of pain.</p>
                  <p><strong className="text-primary">Dr. Thorne [00:00:22]:</strong> Thank you for having me. Yes, it's the elephant in the sanctuary, isn't it? We want the healing, but we often reject the very mechanism that points us toward what needs to heal.</p>
                  <p><strong className="text-primary">Host [00:01:05]:</strong> You call this the 'Theology of Pain' in your recent book. Can you unpack that phrase for our listeners?</p>
                  <p><strong className="text-primary">Dr. Thorne [00:01:18]:</strong> Certainly. When I say 'theology', I don't necessarily mean organized religion. I mean a system of meaning-making regarding the divine or the ultimate reality...</p>
                  <p className="italic opacity-50 mt-4 text-center">Transcript continues...</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            {/* Guest Bio */}
            <div className="bg-surface rounded-2xl p-6 border border-secondary-fixed shadow-[0_10px_30px_-15px_rgba(26,31,53,0.03)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-healing-sage/10 rounded-bl-[100px] -mr-8 -mt-8"></div>
              <h4 className="font-label-sm text-label-sm tracking-widest uppercase text-healing-sage mb-4 relative z-10">Featured Guest</h4>
              <div className="flex items-center gap-4 mb-4 relative z-10">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-surface-cream flex-shrink-0 relative">
                  <Image 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhO5LTEz11rK0IKWUUWEFlE9v84KEPn6u8FVi06HvrXtMaZa-XbmDw1l-mbo6vRZpJjKWeMGKPIHy-xWWgFeAOw05SB-jdA554pK47o-eg-VsoCkkgKd4M0fZT32WE1JnuTIO4zh3XQX-sXzMgDYrc6v4nAkIeifZEjX4vjslxK9wYtBGUofla7bgdhydh7cN-rufEUY_nR1K_6wyGX103st8d_5taw89jmSUZHJXJ4KEPPPVZFkjnd-pmSSYEeoprT63xtecOblIy" 
                    alt="Dr. Aris Thorne" 
                    fill
                    className="object-cover" 
                  />
                </div>
                <div>
                  <Typography variant="headline-md" className="text-primary">Dr. Aris Thorne</Typography>
                  <Typography variant="body-md" className="text-on-surface-variant">Author & Somatic Healer</Typography>
                </div>
              </div>
              <Typography variant="body-md" className="text-secondary mb-6 relative z-10">
                Dr. Thorne holds a Ph.D. in Comparative Religion and has spent two decades integrating Eastern contemplative practices with Western somatic therapy.
              </Typography>
              <Link href="#" className="inline-flex items-center gap-2 font-label-lg text-label-lg text-primary hover:text-healing-sage transition-colors relative z-10">
                Visit Website
                <ArrowRight className="size-4" />
              </Link>
            </div>

            {/* Resources Card */}
            <div className="bg-surface rounded-2xl p-6 border border-secondary-fixed">
              <h4 className="font-headline-md text-headline-md text-primary mb-6 flex items-center gap-2">
                <BookOpen className="text-tertiary-fixed-dim size-5" />
                Mentioned Resources
              </h4>
              <ul className="space-y-4">
                <li>
                  <Link href="#" className="group block p-3 -mx-3 rounded-xl hover:bg-surface-cream transition-colors duration-200">
                    <div className="font-medium text-primary group-hover:text-healing-sage transition-colors">The Anatomy of Sorrow</div>
                    <div className="font-body-md text-body-md text-secondary mt-1">Book by Dr. Aris Thorne</div>
                  </Link>
                </li>
                <li>
                  <Link href="#" className="group block p-3 -mx-3 rounded-xl hover:bg-surface-cream transition-colors duration-200">
                    <div className="font-medium text-primary group-hover:text-healing-sage transition-colors">Vipassana Retreat Centers</div>
                    <div className="font-body-md text-body-md text-secondary mt-1">Global Directory</div>
                  </Link>
                </li>
                <li>
                  <Link href="#" className="group block p-3 -mx-3 rounded-xl hover:bg-surface-cream transition-colors duration-200">
                    <div className="font-medium text-primary group-hover:text-healing-sage transition-colors">Breathwork for Chronic Pain</div>
                    <div className="font-body-md text-body-md text-secondary mt-1">Guided Audio Series</div>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Episodes Carousel */}
      <section className="bg-surface-container-low py-20 border-y border-secondary-container/50">
        <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <Typography variant="headline-lg" className="text-primary">Continue the Journey</Typography>
              <Typography variant="body-lg" className="text-secondary mt-2">More episodes exploring similar themes.</Typography>
            </div>
            <div className="hidden md:flex gap-4">
              <Button variant="outline" size="icon" className="w-12 h-12 rounded-full border-secondary-fixed text-primary hover:bg-surface-cream">
                <ArrowLeft className="size-5" />
              </Button>
              <Button variant="outline" size="icon" className="w-12 h-12 rounded-full border-secondary-fixed text-primary hover:bg-surface-cream">
                <ArrowRight className="size-5" />
              </Button>
            </div>
          </div>
          <div className="flex overflow-x-auto gap-6 pb-8 snap-x" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {[
              { ep: "39", title: "The Architecture of Silence", desc: "Finding structure and safety within profound quietness with architect Maya Lin.", time: "38 min", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAm3GdsZj1ZDDHo0jC1X6P2mN2avkWA1249eEPy8Ax7zOcmnKDvj18jZ_l9WFS1rV0tEAO7WpE-96CRf9vJmzP3CWhRnUHzoSK08B1nQgdcF8IKdY_i58REOAfGfNdyEMTLdppkt_HZoZXUCNkhg3HCgzuzfb_VrWNH2798ZSzXlzVBgvDGg--An9m7mA5m0rS1rSfHIJp60Chy3drfCuCIab2lddFohLNZJLWBsA8vuh4sAMZ8fQ9XoVz98sXFmNA_F0byQS6jWyA4", color: "text-healing-sage" },
              { ep: "41", title: "Fluid Resilience", desc: "Adapting to life's currents without losing your foundational core.", time: "52 min", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBC0zi2bGKCLsC5xZEZ__IO34TbKcUhi0OJvezllnJw-ucN4sSkXb_CNEyJ6dCyvQnn4TcsyrBvt_tn6vCjze7IyFrNf2b7VIH2D_iglzFkWORhAnt2OKd00hXp6lInbhZnSYim0kDMg7s9-RPNPaqn3mN6ZoZnBMPhEc1WQPNHdsCKsexz_zfjIJbtRjD2PC__ugC4E74opzelDEbKQDQqLPDnqOcwKSAeflGU-6EUOJJT1USgSeDIXGbEmirsapgUK7X3LRN8bemS", color: "text-tertiary-fixed-dim" },
              { ep: "35", title: "Rooted Consciousness", desc: "Grounding techniques for highly sensitive individuals navigating dense urban environments.", time: "41 min", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC720lr63xRbpWyCcMXCNV8fbDHCaDD5ALTLWpPC10Ep1hAHxLNQnZxPJOsEv_j20pabg_V-z4IT6BPNelGhqO3iQBFuq-8lJzNNxTDUj_70JMeRekr2-9WnNaf-38D5K4JD4Q2xdi03ifN4kOrH-H1OtYKGXYUPqdI3oi8SvkQIcFHGIZUjilZzOaXV2gNNSk5KWFVBQlndLelwjDnBlThB1hjOAtAQ6utoR8TuIA34c2KUue7lpAOL6DXpV11InM1qtiO43G8pL6i", color: "text-healing-sage" }
            ].map((card, idx) => (
              <Link href={`/podcast/${card.ep}`} key={idx} className="min-w-[300px] md:min-w-[350px] bg-surface-cream rounded-2xl overflow-hidden border border-secondary-fixed snap-start group cursor-pointer hover:shadow-[0_20px_40px_-15px_rgba(26,31,53,0.08)] transition-all duration-300 block">
                <div className="h-48 overflow-hidden relative">
                  <Image src={card.img} alt={card.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-300"></div>
                  <div className="absolute bottom-4 left-4 bg-surface-cream/90 backdrop-blur-sm px-3 py-1 rounded-full font-label-sm text-label-sm text-primary flex items-center gap-1">
                    <Play className="size-3" />
                    {card.time}
                  </div>
                </div>
                <div className="p-6">
                  <span className={`font-label-sm text-label-sm ${card.color} uppercase tracking-widest mb-2 block`}>Episode {card.ep}</span>
                  <Typography variant="headline-md" className="text-primary mb-3 line-clamp-2 group-hover:text-healing-sage transition-colors">{card.title}</Typography>
                  <Typography variant="body-md" className="text-secondary line-clamp-2">{card.desc}</Typography>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="bg-primary rounded-3xl p-10 md:p-16 relative overflow-hidden text-center">
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <span className="material-symbols-outlined text-tertiary-fixed-dim text-5xl mb-6">spa</span>
            <Typography variant="display-lg" className="md:text-display-lg text-display-lg-mobile text-on-primary mb-6">Deepen Your Practice</Typography>
            <Typography variant="body-lg" className="text-primary-fixed-dim mb-10">
              Subscribe to our newsletter for exclusive show notes, somatic exercises, and early access to live workshops. A quiet transmission to your inbox, once a month.
            </Typography>
            <form className="w-full max-w-md flex flex-col sm:flex-row gap-4">
              <div className="relative flex-grow">
                <input 
                  className="w-full bg-surface-cream/10 border border-primary-fixed-dim/30 rounded-full px-6 py-4 text-on-primary placeholder:text-primary-fixed-dim/50 focus:outline-none focus:border-tertiary-fixed-dim focus:ring-1 focus:ring-tertiary-fixed-dim transition-all font-body-md text-body-md" 
                  placeholder="Your email address" 
                  type="email" 
                />
              </div>
              <Button size="lg" className="bg-tertiary-fixed-dim text-on-tertiary-container hover:bg-tertiary-fixed rounded-full whitespace-nowrap">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
