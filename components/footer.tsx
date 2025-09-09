import Image from "next/image"
import { Facebook, Instagram, Linkedin, Twitter as X, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
          {/* Left side - Logos and tagline */}
          <div className="space-y-6">
            <div className="flex items-center gap-6">
              <Image
                src="/images/emosight-white.png"
                alt="Emosight"
                width={120}
                height={40}
                className="h-8 w-auto"
              />
              <div className="w-px h-8 bg-white/20" />
              <Image
                src="/images/emojot-white.png"
                alt="Emojot"
                width={120}
                height={40}
                className="h-8 w-auto"
              />
            </div>
            <p className="text-lg font-medium">AI That Understands. Acts. Learns.</p>
          </div>

          {/* Right side - Description and social */}
          <div className="space-y-4 max-w-md">
            <p className="text-white/80 leading-relaxed">
              ECA unifies customer and employee conversations across channels, turning messages into measurable outcomes
              with AI, workflows, and analytics.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="X"
              >
                <X className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
