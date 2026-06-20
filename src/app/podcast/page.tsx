import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Typography } from "@/components/ui/typography"
import { Play, ArrowRight, Podcast, AudioLines, Headphones } from "lucide-react"

export default function PodcastHubPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[819px] flex items-center justify-center overflow-hidden px-margin-mobile md:px-margin-desktop py-20">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center opacity-10"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBUYL1NmvQMhXpgaTRPNVLvOoz8IMj3WE0d7Ztm-dJFT9-i-7YF0LUGiEnuvlxy9RZabMDZzy_WkXwUMb-kN5iQE6L2k7BEfbzsZZaPGUMqMIJE0XvC97InJERov3Mg2blbZDVXVEy61zCp3ZmnM_Frdq3m-KVMsgOxai6MMY_n9LKEEv2apDk8NC1E-lMmwFmxVoIbfc9UbXVpfOOvqMRYylspuNASr1gN6uvaXSw29uyj3g_Fl27RZimqPGdQbDZaOG115K7Vx6Zf')" }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-b from-surface-cream via-surface-cream/80 to-surface-cream"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-surface-variant text-on-surface-variant font-label-sm text-label-sm mb-6 uppercase tracking-wider">
            Original Series
          </span>
          <Typography variant="display-lg" className="md:text-display-lg text-display-lg-mobile text-primary mb-8 tracking-tight leading-tight">
            The Unveiled Mind: <br /> Conversations on the Edge of Consciousness
          </Typography>
          <Typography variant="body-lg" className="text-on-surface-variant mb-12 max-w-2xl mx-auto">
            Dive into provocative, unfiltered dialogues exploring spirituality, profound healing, and the taboo edges of human experience. We leave no stone unturned in the pursuit of radical truth.
          </Typography>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto rounded-full group" asChild>
              <Link href="#latest" className="flex items-center gap-2">
                <Play className="size-5 group-hover:scale-110 transition-transform" />
                Listen to Latest Episode
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full text-primary border-outline hover:bg-surface-variant" asChild>
              <Link href="#episodes">View All Episodes</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Listening Platforms */}
      <section className="py-12 border-y border-secondary-container bg-surface px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <Typography variant="headline-md" className="text-primary shrink-0">Listen On</Typography>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-4 md:gap-8 w-full">
            <Link href="#" className="flex items-center gap-2 px-6 py-3 rounded-full border border-secondary-container hover:border-healing-sage hover:bg-surface-container-low transition-all duration-300 text-on-surface-variant group">
              <Podcast className="size-5 group-hover:text-healing-sage" />
              <Typography variant="label-lg">Apple Podcasts</Typography>
            </Link>
            <Link href="#" className="flex items-center gap-2 px-6 py-3 rounded-full border border-secondary-container hover:border-healing-sage hover:bg-surface-container-low transition-all duration-300 text-on-surface-variant group">
              <AudioLines className="size-5 group-hover:text-healing-sage" />
              <Typography variant="label-lg">Spotify</Typography>
            </Link>
            <Link href="#" className="flex items-center gap-2 px-6 py-3 rounded-full border border-secondary-container hover:border-healing-sage hover:bg-surface-container-low transition-all duration-300 text-on-surface-variant group">
              <Headphones className="size-5 group-hover:text-healing-sage" />
              <Typography variant="label-lg">Amazon Music</Typography>
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Episodes (Bento Grid) */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop bg-surface-cream max-w-container-max mx-auto" id="latest">
        <div className="flex justify-between items-end mb-12">
          <div>
            <Typography variant="headline-lg" className="text-primary mb-2">Latest Episodes</Typography>
            <Typography variant="body-md" className="text-on-surface-variant">Recent dispatches from the frontier of thought.</Typography>
          </div>
          <Link href="#episodes" className="hidden md:flex items-center gap-2 text-primary hover:text-healing-sage font-label-lg text-label-lg transition-colors group">
            See all episodes
            <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(250px,_auto)]">
          {/* Featured Episode */}
          <article className="bg-surface-cream/60 backdrop-blur-md border border-secondary-container rounded-xl p-8 flex flex-col justify-between md:col-span-2 group hover:border-healing-sage transition-all duration-500 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-700">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB9X88QWm0pXwXC2kLJhXXS01N6zPMYS2U3h6cH8u0RcADF4rZ2bWkjCGP5fykdbfDKZptwBdND_ix7aFtzMrcs2TPGig8TlTb4BlhtEYproowNTPc2oREiPpHBMofbTgRFxbamvuToo0uuUjMOpK-cYsjaJGg7ADYGhiVFFZX9jfpmOTKHmYtHTzQBeUM3fGE1OI-eu0sr_wbWwSL7gnw_8QuzlHLZ-7FPLct5Bsba0jR1hYrv02TqTdy552182T9AHCUm2M6-yYS4')" }}
              ></div>
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-healing-sage/20 text-tertiary-container rounded-full font-label-sm text-label-sm">Ep. 42</span>
                <span className="text-on-surface-variant font-label-sm text-label-sm">Oct 12 • 1h 45m</span>
              </div>
              <Link href="/podcast/42">
                <Typography variant="headline-lg" className="text-primary mb-4 pr-12 group-hover:text-healing-sage transition-colors">
                  Deconstructing Identity in a Post-Physical World
                </Typography>
              </Link>
              <Typography variant="body-md" className="text-on-surface-variant max-w-lg mb-8">
                A profound conversation with philosopher Alex Thorne exploring how digital avatars and disembodied consciousness challenge our fundamental understanding of self and soul.
              </Typography>
            </div>
            <div className="relative z-10 flex items-center justify-between mt-auto">
              <Button size="icon" className="w-12 h-12 rounded-full shadow-lg" asChild>
                <Link href="/podcast/42">
                  <Play className="size-5" />
                </Link>
              </Button>
              <Typography variant="label-lg" className="text-primary border-b border-transparent group-hover:border-primary transition-colors">Listen Now</Typography>
            </div>
          </article>

          {/* Standard Episode 1 */}
          <article className="bg-surface-cream/60 backdrop-blur-md border border-secondary-container rounded-xl p-6 flex flex-col justify-between group hover:border-healing-sage transition-all duration-500">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-surface-variant text-on-surface-variant rounded-full font-label-sm text-label-sm">Ep. 41</span>
              </div>
              <Link href="/podcast/41">
                <Typography variant="headline-md" className="text-primary mb-3 group-hover:text-healing-sage transition-colors leading-tight">
                  The Alchemy of Grief: Transmuting Pain into Avant-Garde Art
                </Typography>
              </Link>
              <Typography variant="body-md" className="text-on-surface-variant line-clamp-3 mb-6">
                Visual artist Elara Vance discuses using visceral, confronting installations as a mechanism for radical trauma processing.
              </Typography>
            </div>
            <div className="flex items-center gap-4 mt-auto border-t border-secondary-container/50 pt-4">
              <Button variant="outline" size="icon" className="w-10 h-10 rounded-full border-primary text-primary hover:bg-primary hover:text-on-primary transition-colors" asChild>
                <Link href="/podcast/41">
                  <Play className="size-4" />
                </Link>
              </Button>
              <span className="text-on-surface-variant font-label-sm text-label-sm">Oct 5 • 52m</span>
            </div>
          </article>

          {/* Standard Episode 2 */}
          <article className="bg-surface-cream/60 backdrop-blur-md border border-secondary-container rounded-xl p-6 flex flex-col justify-between group hover:border-healing-sage transition-all duration-500">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-surface-variant text-on-surface-variant rounded-full font-label-sm text-label-sm">Ep. 40</span>
              </div>
              <Link href="/podcast/40">
                <Typography variant="headline-md" className="text-primary mb-3 group-hover:text-healing-sage transition-colors leading-tight">
                  Sacred Sexuality: Unlearning Shame and Reclaiming the Body
                </Typography>
              </Link>
              <Typography variant="body-md" className="text-on-surface-variant line-clamp-3 mb-6">
                A raw exploration of somatic experiencing and how societal taboos restrict spiritual liberation.
              </Typography>
            </div>
            <div className="flex items-center gap-4 mt-auto border-t border-secondary-container/50 pt-4">
              <Button variant="outline" size="icon" className="w-10 h-10 rounded-full border-primary text-primary hover:bg-primary hover:text-on-primary transition-colors" asChild>
                <Link href="/podcast/40">
                  <Play className="size-4" />
                </Link>
              </Button>
              <span className="text-on-surface-variant font-label-sm text-label-sm">Sep 28 • 1h 10m</span>
            </div>
          </article>
        </div>
        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" size="lg" className="w-full rounded-full border-outline text-primary hover:bg-surface-variant transition-all duration-300">
            View All Episodes
          </Button>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-32 px-margin-mobile md:px-margin-desktop bg-surface-container relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div
            className="w-full h-full bg-repeat"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCZTsRH0my-7q2flKPyVmFIbSWpSQCGmP5YdZKUHoj5C6Wr-SoPxlIHpfZko_WRD_8GnIMZXzStpTWgWZ9nvru4aL9yNv5ZnBcplvKb8m3izWQVkSaB11y0krGcCx-GEDoUruOMIUqyU_AYpJZP7hbupFP-IX8uKbtRwOQUNDch2v0R_xNHmJ6FPevzyKi7iL8gx_HG1hxeyH8bpMxusQhJLXnC9PCTGX4bQsJTQNoiOObcgUYESMyv8ghfIUsasCz3fRAI4VoezGVF')" }}
          ></div>
        </div>
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <AudioLines className="text-healing-sage size-10 mx-auto mb-6" />
          <Typography variant="display-lg" className="md:text-headline-lg text-display-lg-mobile text-primary mb-4">
            Eavesdrop on the Soul
          </Typography>
          <Typography variant="body-lg" className="text-on-surface-variant mb-10">
            Subscribe to 'The Unveiled Mind' newsletter for exclusive episode notes, further reading on taboo topics, and intimate reflections from the host.
          </Typography>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="flex-grow">
              <label className="sr-only" htmlFor="email">Email address</label>
              <input
                className="w-full bg-surface-cream border-b border-outline-variant px-4 py-3 focus:outline-none focus:border-primary focus:ring-0 transition-colors font-body-md text-body-md text-primary placeholder:text-on-surface-variant/50 rounded-t-md"
                id="email"
                placeholder="Enter your email"
                required
                type="email"
              />
            </div>
            <Button size="lg" className="rounded-md whitespace-nowrap" type="submit">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </>
  )
}
