import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { NewsletterForm } from "@/components/forms/NewsletterForm"

export function Footer() {
  return (
    <footer className="bg-surface-cream dark:bg-primary-container w-full pt-20 pb-10 border-t border-secondary-container">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        {/* Brand Column */}
        <div className="col-span-1 md:col-span-1 space-y-6">
          <div className="font-headline-lg text-headline-lg text-primary dark:text-primary-fixed-dim">
            Transcendental Healing
          </div>
          <p className="font-body-md text-body-md text-secondary dark:text-on-secondary-container text-sm">
            A sanctuary for profound self-discovery and holistic recovery.
          </p>
        </div>

        {/* Links Column 1 */}
        <div className="col-span-1 md:col-span-1">
          <h4 className="font-label-lg text-label-lg text-primary mb-4">Services</h4>
          <ul className="space-y-3 font-body-md text-body-md text-secondary dark:text-on-secondary-container">
            <li>
              <Link href="/services/addiction-recovery" className="hover:text-healing-sage transition-colors duration-300 focus:outline-none focus:ring-1 focus:ring-healing-sage rounded-sm">
                Addiction Recovery
              </Link>
            </li>
            <li>
              <Link href="/services/ayurveda" className="hover:text-healing-sage transition-colors duration-300 focus:outline-none focus:ring-1 focus:ring-healing-sage rounded-sm">
                Ayurvedic Healing
              </Link>
            </li>
            <li>
              <Link href="/services/ayurveda" className="hover:text-healing-sage transition-colors duration-300 focus:outline-none focus:ring-1 focus:ring-healing-sage rounded-sm">
                Reflexology
              </Link>
            </li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="col-span-1 md:col-span-1">
          <h4 className="font-label-lg text-label-lg text-primary mb-4">Practice</h4>
          <ul className="space-y-3 font-body-md text-body-md text-secondary dark:text-on-secondary-container">
            <li>
              <Link href="/services/yoga-breathwork" className="hover:text-healing-sage transition-colors duration-300 focus:outline-none focus:ring-1 focus:ring-healing-sage rounded-sm">
                Yoga & Breathwork
              </Link>
            </li>
            <li>
              <Link href="/services/tarot" className="hover:text-healing-sage transition-colors duration-300 focus:outline-none focus:ring-1 focus:ring-healing-sage rounded-sm">
                Tarot
              </Link>
            </li>
            <li>
              <Link href="/education" className="hover:text-healing-sage transition-colors duration-300 focus:outline-none focus:ring-1 focus:ring-healing-sage rounded-sm">
                Professional Training
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="col-span-1 md:col-span-1">
          <h4 className="font-label-lg text-label-lg text-primary mb-4">Stay Connected</h4>
            <li>
              <Link href="/contact" className="hover:text-healing-sage transition-colors duration-300 focus:outline-none focus:ring-1 focus:ring-healing-sage rounded-sm">
                Contact & Consultation
              </Link>
            </li>
            <li>
              <Link href="/testimonials" className="hover:text-healing-sage transition-colors duration-300 focus:outline-none focus:ring-1 focus:ring-healing-sage rounded-sm">
                Testimonials
              </Link>
            </li>
            <NewsletterForm />
        </div>
      </div>
      <div className="mt-16 pt-8 border-t border-secondary-container/50 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center font-body-md text-body-md text-secondary dark:text-on-secondary-container text-sm">
        © {new Date().getFullYear()} Transcendental Healing. All Rights Reserved.
      </div>
    </footer>
  )
}
