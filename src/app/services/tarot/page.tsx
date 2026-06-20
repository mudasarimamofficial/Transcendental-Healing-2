import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Typography } from "@/components/ui/typography"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowDown, Mail, Video, ArrowRight, Brain, Users, Sparkles } from "lucide-react"
import Image from "next/image"

export default function TarotSpiritualGuidancePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full min-h-[716px] flex items-center justify-center px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-32">
        <div className="absolute inset-0 z-0 overflow-hidden rounded-xl">
          <div
            className="w-full h-full bg-cover bg-center opacity-40"
            style={{
              backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBFqQumkmnxbl2pDCEXcJtaKVqytzwvaOQ_UXighfUTNd5eDaVAAAgpyw9ThwfoxzYRJSpTapPrr73rNWTXT8q-SeGj1BrbfIYqF8_kIPVlla5YRcfIBrqAp3_OBxGA9EGo0WgKawVQnvruejs4QXzd-obO5xTkiUdnXvbRpfXKqKbSU4cXf6l6HOAPXS8fnJFex-yX0maqNih5KNosoJrkyEy5odbCFrm3jpP1xM-ZYldTXuOvvjLNz70TD_EA19mS-ni48-Z_E3kd')",
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-b from-surface-cream/50 to-surface-cream"></div>
        </div>
        <div className="relative z-10 text-center max-w-3xl mx-auto flex flex-col items-center pt-24">
          <span className="font-label-lg text-label-lg text-healing-sage tracking-widest uppercase mb-6 block">Tarot & Spiritual Guidance</span>
          <Typography variant="display-lg" className="md:text-display-lg text-display-lg-mobile text-primary mb-8 leading-tight">
            Clarity Through <br /><i className="text-tertiary-fixed-dim">Intuitive Wisdom</i>
          </Typography>
          <Typography variant="body-lg" className="text-secondary mb-12 max-w-2xl text-balance">
            Experience profound revelations in a safe, quiet space. We use the ancient symbolism of tarot as a mirror for your soul, helping you navigate life's complexities with grace and newfound direction.
          </Typography>
          <Button size="lg" className="bg-ether-indigo-light text-tertiary-fixed-dim hover:bg-primary shadow-[0_20px_40px_-15px_rgba(42,49,77,0.3)] rounded-sm" asChild>
            <Link href="#options" className="flex items-center gap-3">
              Explore Readings
              <ArrowDown className="size-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* The Ethics Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-gutter items-center">
          <div className="md:col-span-5 order-2 md:order-1 relative">
            <div className="aspect-[4/5] rounded-xl overflow-hidden border border-secondary-container p-2 bg-surface-cream relative">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTB52C8hKw9utF9Ng4MNuxZFNbgJHloN4Jx7Id1rrsHNzkfX9RQlG0kR_WNltH-O01m6LJyfYjPx6rolbgiR8VXZOxCkrLhWXVvVMUGpOC5PVMNy4PLWUHejpHsDcMXvuOymA_sxBDViBp0O0lj9sFEy-BOTOgMwacmeI886XI4FdytAufXtC_IQJwnuDXkoK8O4JgAWwg1nfyBdrtFU_Jq8Peo3rGYqe2INrcdGrX5OZDrwth53WzcEGYfJmZzYb3Zp5MeRgdwZfF"
                alt="Tarot reading setup"
                fill
                className="object-cover rounded-lg p-2"
              />
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7 order-1 md:order-2">
            <Typography variant="headline-lg" className="text-primary mb-6">A Therapeutic Approach to Mysticism</Typography>
            <Typography variant="body-lg" className="text-secondary mb-8">
              My practice is rooted in the belief that true healing occurs when we feel entirely seen and profoundly safe. This space is strictly non-judgmental and radically inclusive.
            </Typography>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center shrink-0 text-healing-sage">
                  <Brain className="size-6" />
                </div>
                <div>
                  <Typography variant="label-lg" className="text-primary mb-1">Trauma-Informed Insight</Typography>
                  <Typography variant="body-md" className="text-on-surface-variant">Readings focus on empowerment and emotional safety, never fear-mongering or fatalism.</Typography>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center shrink-0 text-healing-sage">
                  <Users className="size-6" />
                </div>
                <div>
                  <Typography variant="label-lg" className="text-primary mb-1">Radically Inclusive</Typography>
                  <Typography variant="body-md" className="text-on-surface-variant">Welcoming to all identities, backgrounds, and spiritual paths. You are honored here.</Typography>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center shrink-0 text-healing-sage">
                  <Sparkles className="size-6" />
                </div>
                <div>
                  <Typography variant="label-lg" className="text-primary mb-1">Actionable Clarity</Typography>
                  <Typography variant="body-md" className="text-on-surface-variant">Translating esoteric symbols into practical, grounded steps for your daily life.</Typography>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Reading Options */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-32" id="options">
        <div className="text-center mb-16">
          <Typography variant="headline-lg" className="text-primary mb-4">Reading Offerings</Typography>
          <Typography variant="body-md" className="text-secondary max-w-2xl mx-auto">Choose the depth of guidance that serves you best in this moment.</Typography>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-surface-cream p-8 md:p-12 hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.05)] transition-shadow duration-300 flex flex-col h-full rounded-xl border-secondary-container">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 rounded-full bg-primary-fixed text-primary flex items-center justify-center">
                <Mail className="size-6" />
              </div>
              <span className="bg-healing-sage/20 text-healing-sage font-label-sm text-label-sm px-3 py-1 rounded-full">Most Popular</span>
            </div>
            <Typography variant="headline-md" className="text-primary mb-2">6-Card Email Reading</Typography>
            <Typography variant="body-md" className="text-secondary mb-8 flex-grow">
              A comprehensive look at your current situation, obstacles, and potential paths forward. Delivered directly to your inbox as a beautifully formatted PDF for you to keep and reflect upon.
            </Typography>
            <div className="flex items-end justify-between mt-auto pt-8 border-t border-secondary-container/50">
              <div>
                <Typography variant="label-sm" className="text-on-surface-variant mb-1">Investment</Typography>
                <Typography variant="headline-md" className="text-primary">
                  $15 <span className="text-sm text-secondary font-normal">/ Base</span> <span className="text-secondary mx-1">|</span> $25 <span className="text-sm text-secondary font-normal">/ Expedited</span>
                </Typography>
              </div>
              <Link href="/book" className="text-healing-sage font-label-lg text-label-lg hover:text-primary transition-colors flex items-center gap-2">
                Request <ArrowRight className="size-4" />
              </Link>
            </div>
          </Card>

          <Card className="bg-surface-container-low p-8 md:p-12 hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.05)] transition-shadow duration-300 flex flex-col h-full relative overflow-hidden rounded-xl border-secondary-container">
            <div className="absolute top-0 right-0 w-64 h-64 bg-healing-sage/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
            <div className="flex justify-between items-start mb-6 relative z-10">
              <div className="w-12 h-12 rounded-full bg-tertiary-fixed text-tertiary-container flex items-center justify-center">
                <Video className="size-6" />
              </div>
            </div>
            <Typography variant="headline-md" className="text-primary mb-2 relative z-10">Deep Dive Session</Typography>
            <Typography variant="body-md" className="text-secondary mb-8 flex-grow relative z-10">
              A 60-minute live exploration via Zoom. We'll pull cards collaboratively, allowing for dynamic dialogue, deeper emotional processing, and immediate clarification of your most pressing questions.
            </Typography>
            <div className="flex items-end justify-between mt-auto pt-8 border-t border-secondary-container/50 relative z-10">
              <div>
                <Typography variant="label-sm" className="text-on-surface-variant mb-1">Investment</Typography>
                <Typography variant="headline-md" className="text-primary">
                  $120 <span className="text-sm text-secondary font-normal">/ 60 mins</span>
                </Typography>
              </div>
              <Button className="bg-ether-indigo-light text-tertiary-fixed-dim hover:bg-primary rounded-sm shadow-sm" asChild>
                <Link href="/book">Book Time</Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Sample Reading Showcase */}
      <section className="bg-primary text-on-primary py-24 mb-32 relative overflow-hidden">
        <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="font-label-lg text-label-lg text-tertiary-fixed-dim tracking-widest uppercase mb-4 block">A Glimpse into the Process</span>
            <Typography variant="headline-lg" className="text-white mb-6">The Architecture of Insight</Typography>
            <Typography variant="body-md" className="text-primary-fixed-dim max-w-2xl mx-auto">This sample spread illustrates how distinct archetypes converse with one another to form a cohesive, healing narrative.</Typography>
          </div>
          <div className="flex flex-col md:flex-row justify-center items-center md:items-stretch gap-8 md:gap-12 mt-20">
            {/* Cards layout */}
            {[
              {
                title: "Hope & Healing", desc: "Illuminates the presence of profound spiritual renewal and trust in the universe after a period of difficulty.",
                name: "The Star", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmN5C4jJpwOjhoPnRBCqEa5N4x1pEXGdZZSmCbESTC97mxGLbS_HkCkuIDBIZOSxVVThQJOUlNMYU7p_ZO5tPf3KRIOwOtG5PbogHl4AEV4Uai-Wy4mv9YqrhlwXqFZsKeBJY1S1Y4Wn1VK0fux5kuGnj0bXeTz5xr_3w6QTNVM5nmlkNEJ7zdWhWDj9JEekXI3NcJh8s8ywtttKBIuyM8Q9TZn63wTy1QD7yh5KQ2EagoBNtYU3vgmwGT33eO-davfLzPMcfnIXGx"
              },
              {
                title: "Radiant Vitality", desc: "Signifies pure joy, success, and the clear, warm light of truth illuminating your current situation.",
                name: "The Sun", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBpslEC0NjKpzddMrggT-TNc1NGbYRgLR7rnL7VEa_IIBQmY_5FP06GH7HwAfNqzHj6HaT47EFYjsj-8_X4Ns5Q_KPjwpbvnkgsiTokJ4ZNbwpMaiTQnp-i6m3z0FYFO1TShEW03fVM4GZ4xaYQ6LJCDKLgX0VTVkeuKucq2uXEL4g6T1ZlGosrA1ABFjx7HAa8Y_FBJNNXuRNXvNdGGWaDhcT6uroHi5QM63_1i9uxqbSSMNc8AvvBsRbER3S-yN83Cmkbr8eTAugB"
              },
              {
                title: "Cyclic Destiny", desc: "A reminder that life is in constant motion. What was down will rise, urging you to embrace change.",
                name: "The Wheel", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAVIKcScdkJ-pi6cJSss8xeOFdE8xe9dg6o0O68fPHOYkGt2D6NaKg7LvEO1m7NKk_m5ooudz0XPLx8-s7kdER3GBIC3q0PCPAqvydt1LYXQq09GNKQTIXl-UsMMMFWY75WEsZVoyZ6p7-wIyB_krU5vBD-tixVRVkiIa-PHWNtbKWC5wwblkN_WcSRgFs5IvRrXdKXrTF61wVBekoDgSKb-JOgzlqJ1c9QYxtgvkHrJyLC9pctQxq5FtVJrlRSDFNSDP_Ted0uy2Js"
              }
            ].map((card, idx) => (
              <div key={idx} className={`w-64 flex flex-col items-center group transition-transform hover:-translate-y-2 ${idx === 1 ? 'md:-mt-8' : ''}`}>
                <div className="w-full aspect-[2/3] bg-surface-cream rounded-xl p-3 border border-secondary-fixed/20 shadow-2xl relative overflow-hidden mb-6">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface-cream/90 z-10"></div>
                  <Image className="object-cover rounded-lg p-3" alt={card.name} src={card.img} fill />
                  <div className="absolute bottom-4 left-0 w-full text-center z-20">
                    <span className="font-label-sm text-label-sm tracking-widest text-primary uppercase bg-surface-cream/80 px-3 py-1 rounded-full backdrop-blur-sm">{card.name}</span>
                  </div>
                </div>
                <Typography variant="headline-md" className="text-tertiary-fixed-dim mb-2 text-center">{card.title}</Typography>
                <Typography variant="body-md" className="text-primary-fixed-dim text-center text-sm">{card.desc}</Typography>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-3xl mx-auto mb-32">
        <Typography variant="headline-lg" className="text-primary mb-12 text-center">Frequently Asked Questions</Typography>
        <div className="space-y-6">
          <div className="border-b border-secondary-container pb-6">
            <Typography variant="label-lg" className="text-primary mb-3">What is the turnaround time for an email reading?</Typography>
            <Typography variant="body-md" className="text-secondary">Standard email readings are delivered as a comprehensive PDF within 3 business days. If you select the expedited option, your reading will be delivered within 24 hours of your request.</Typography>
          </div>
          <div className="border-b border-secondary-container pb-6">
            <Typography variant="label-lg" className="text-primary mb-3">How should I prepare my questions?</Typography>
            <Typography variant="body-md" className="text-secondary">The best questions are open-ended and focused on personal growth. Instead of asking "Will I get the job?", try asking "What do I need to know about my current career trajectory?" or "How can I best align myself with opportunities?"</Typography>
          </div>
          <div className="border-b border-secondary-container pb-6">
            <Typography variant="label-lg" className="text-primary mb-3">Do I need prior experience with Tarot?</Typography>
            <Typography variant="body-md" className="text-secondary">Not at all. My readings are designed to be accessible, clear, and grounded. I explain the symbolism in plain, therapeutic language so you can immediately apply the insights to your life.</Typography>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-32">
        <div className="bg-surface-cream border border-secondary-container rounded-2xl p-12 md:p-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
            <Sparkles className="w-full h-full" />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <Typography variant="display-lg" className="md:text-display-lg text-display-lg-mobile text-primary mb-6">Unlock Your Insights</Typography>
            <Typography variant="body-lg" className="text-secondary mb-10">Step into a space of quiet reflection. Let the cards provide the clarity and confirmation your intuition has been seeking.</Typography>
            <Button size="lg" className="bg-ether-indigo-light text-tertiary-fixed-dim hover:bg-primary shadow-[0_15px_30px_-10px_rgba(42,49,77,0.2)] rounded-sm" asChild>
              <Link href="#options">Begin Your Reading</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
