"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/education", label: "Education" },
  { href: "/podcast", label: "Podcast" },
  { href: "/marketplace", label: "Marketplace" },
]

export function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)

  // Close mobile menu on route change
  React.useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface-cream/90 backdrop-blur-md dark:bg-primary/80 border-b border-secondary-container/30">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
        {/* Brand */}
        <Link
          href="/"
          className="font-headline-md text-headline-md font-medium tracking-tight text-primary dark:text-primary-fixed-dim focus:outline-none focus:ring-1 focus:ring-healing-sage rounded-sm"
        >
          Transcendental Healing
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (pathname?.startsWith(link.href) && link.href !== "/")
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "font-label-lg text-label-lg transition-colors duration-300",
                  isActive
                    ? "text-primary dark:text-primary-fixed-dim border-b-2 border-healing-sage pb-1 opacity-80"
                    : "text-on-secondary-container dark:text-on-primary-container hover:text-healing-sage"
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* CTA */}
        <div className="hidden md:flex">
          <Button asChild>
            <Link href="/book">Book a Session</Link>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          aria-label={isOpen ? "Close Menu" : "Open Menu"}
          className="md:hidden text-primary focus:outline-none p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-surface-cream dark:bg-primary border-b border-secondary-container/30 shadow-lg py-4 px-margin-mobile flex flex-col space-y-4">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (pathname?.startsWith(link.href) && link.href !== "/")
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "font-label-lg text-label-lg py-2",
                  isActive
                    ? "text-primary dark:text-primary-fixed-dim font-bold"
                    : "text-on-secondary-container dark:text-on-primary-container"
                )}
              >
                {link.label}
              </Link>
            )
          })}
          <div className="pt-4 border-t border-secondary-container/30">
            <Button className="w-full" asChild>
              <Link href="/book">Book a Session</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}
