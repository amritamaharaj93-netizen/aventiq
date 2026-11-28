"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const DEFAULT_NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
  const [navLinks, setNavLinks] = React.useState(DEFAULT_NAV_LINKS)
  const [logoUrl, setLogoUrl] = React.useState("/img/logo_transparent.png")
  const [ctaText, setCtaText] = React.useState("Start a Project")
  const [ctaLink, setCtaLink] = React.useState("/contact")
  const pathname = usePathname()
  const isLightPage = pathname?.startsWith("/privacy-policy") || pathname?.startsWith("/terms-conditions")
  const useDarkText = isScrolled || isLightPage

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Load dynamic Home Settings
  React.useEffect(() => {
    const saved = localStorage.getItem("aventiq_admin_home")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (parsed && typeof parsed === "object") {
          if (Array.isArray(parsed.navLinks) && parsed.navLinks.length > 0) {
            setNavLinks(parsed.navLinks)
          }
          if (parsed.headerLogoUrl) setLogoUrl(parsed.headerLogoUrl)
          if (parsed.headerCtaText) setCtaText(parsed.headerCtaText)
          if (parsed.headerCtaLink) setCtaLink(parsed.headerCtaLink)
        }
      } catch (e) {
        console.error("Failed to load header settings")
      }
    }
  }, [])

  // Close mobile menu on route change
  React.useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled 
          ? "shadow-md border-b border-border/40 bg-white" 
          : isLightPage 
            ? "border-b border-slate-200/80 bg-white/95 backdrop-blur-md" 
            : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 md:px-8 h-20 flex items-center">
        {/* Left: Logo */}
        <div className="flex-1 flex items-center">
          <Link href="/" className="flex items-center gap-2 relative z-50">
            <div className="relative flex items-center">
               <Image 
                  src={logoUrl} 
                  alt="Apex Logo" 
                  width={240} 
                  height={80} 
                  className={cn(
                    "h-14 md:h-20 w-auto object-contain transition-all duration-300",
                    !useDarkText ? "drop-shadow-[0_0_15px_rgba(255,255,255,0.7)] drop-shadow-[0_0_5px_rgba(255,255,255,0.9)]" : "drop-shadow-none"
                  )}
                  priority
               />
            </div>
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex flex-none items-center justify-center">
          <ul className="flex items-center gap-8">
            {navLinks.filter((l: any) => l.isActive !== false).map((link: any) => {
              const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== "/")
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={cn(
                      "text-base font-semibold transition-colors",
                      isActive 
                        ? (useDarkText ? "text-[#0067D9]" : "text-white")
                        : (useDarkText ? "text-[#475569] hover:text-[#0067D9]" : "text-white/80 hover:text-white")
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Right: CTA & Mobile Toggle */}
        <div className="flex-1 flex justify-end items-center gap-4">
          <div className="hidden md:block">
            <Button asChild variant="default" className="rounded-full px-6 bg-[#0067D9] hover:bg-[#00C6F7] hover:text-[#020B1C] transition-all">
              <Link href={ctaLink}>{ctaText}</Link>
            </Button>
          </div>

        {/* Mobile Toggle */}
        <button
          className={cn(
            "md:hidden relative z-50 p-2", 
            !useDarkText && !isMobileMenuOpen ? "text-white" : "text-[#020B1C]"
          )}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 right-0 h-screen bg-white dark:bg-[#020B1C] pt-24 px-4 pb-8 flex flex-col md:hidden border-b border-border shadow-lg"
          >
            <nav className="flex flex-col gap-6 items-center text-center">
              {navLinks.filter((l: any) => l.isActive !== false).map((link: any) => {
                const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== "/")
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={cn(
                      "text-xl font-medium transition-colors",
                      isActive ? "text-primary" : "text-foreground hover:text-primary"
                    )}
                  >
                    {link.name}
                  </Link>
                )
              })}
              <Button asChild variant="default" size="lg" className="mt-4 rounded-full w-full max-w-sm">
                <Link href={ctaLink}>{ctaText}</Link>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
