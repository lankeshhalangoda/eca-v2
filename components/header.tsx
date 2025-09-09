"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Sun, Moon } from "lucide-react"
import Image from "next/image"

const menuItems = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Build Your Agent", href: "#build-your-agent" },
  { label: "Resources", href: "#resources" },
  { label: "FAQ", href: "#faq" },
]

/** Reusable glass class string */
const glass =
  // base glass
  "backdrop-blur-xl backdrop-saturate-150 " +
  // light/dark transparent bg (with supports fallback)
  "bg-white/60 dark:bg-zinc-900/50 supports-[backdrop-filter]:bg-white/10 supports-[backdrop-filter]:dark:bg-black/30 " +
  // border + shadow for the frosted edge
  "border border-white/20 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.15)]"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      setIsDarkMode(true)
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleDarkMode = () => {
    setIsDarkMode((v) => !v)
    if (!isDarkMode) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  const scrollToSection = (href: string) => {
    let targetId = href
    if (href === "#faq") targetId = "#resources"
    const element = document.querySelector(targetId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "mt-2" : "mt-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <nav
            className={`${glass} rounded-xl px-6 py-4 transition-all duration-300 ${
              isScrolled
                ? // Stronger glass when scrolled
                  "shadow-lg bg-white/70 dark:bg-zinc-900/60 supports-[backdrop-filter]:bg-white/15 supports-[backdrop-filter]:dark:bg-black/35"
                : "shadow-md"
            }`}
          >
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex-shrink-0">
                <Image src="/images/emojot.png" alt="Emojot" width={120} height={40} className="h-8 w-auto" />
              </div>

              {/* Desktop Menu */}
              <div className="hidden lg:flex items-center space-x-8">
                {menuItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.href)}
                    className="text-sm font-medium text-foreground/90 hover:text-primary transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* CTAs */}
              <div className="hidden lg:flex items-center space-x-4">
                <Button variant="ghost" size="sm" onClick={toggleDarkMode} className="p-2 hover:bg-white/10">
                  {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="hover:bg-foreground hover:text-background transition-all duration-300 bg-transparent"
                >
                  Sign In
                </Button>
                <Button
                  size="sm"
                  className="bg-primary text-white hover:bg-white hover:text-primary border border-primary transition-all duration-300"
                >
                  Book a Demo
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />
          <div className={`fixed top-4 left-4 right-4 ${glass} rounded-xl p-6 max-h-[80vh] overflow-y-auto`}>
            <div className="flex items-center justify-between mb-6">
              <Image src="/images/emojot.png" alt="Emojot" width={120} height={40} className="h-8 w-auto" />
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="block w-full text-left py-2 text-sm font-medium text-foreground/90 hover:text-primary transition-colors"
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-4 border-t border-white/15 dark:border-white/10 space-y-3">
                <Button variant="ghost" size="sm" onClick={toggleDarkMode} className="w-full justify-start gap-2">
                  {isDarkMode ? (
                    <>
                      <Sun className="h-4 w-4" />
                      Light Mode
                    </>
                  ) : (
                    <>
                      <Moon className="h-4 w-4" />
                      Dark Mode
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full bg-transparent hover:bg-foreground hover:text-background transition-all duration-300"
                >
                  Sign In
                </Button>
                <Button
                  size="sm"
                  className="w-full bg-primary text-white hover:bg-white hover:text-primary border border-primary transition-all duration-300"
                >
                  Book a Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
