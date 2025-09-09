"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { CheckCircle, Play, X } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)

  const openVideoModal = () => setIsVideoModalOpen(true)
  const closeVideoModal = () => setIsVideoModalOpen(false)

  return (
    <>
      <section id="home" className="pt-32 pb-20 px-6 hero-bg">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-slide-in-left">
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-6xl font-bold text-balance leading-tight animated-gradient">
                  Emojot Conversational Agent
                </h1>
                <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                  Turn every conversation into action—across web, social, and messaging—powered by AI that understands
                  your business and delivers exceptional customer experiences at scale.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  "Unified inbox for WhatsApp, Instagram, Messenger, web chat, and 15+ channels with complete conversation history.",
                  "AI trained on your knowledge base, policies, and SOPs with 95% accuracy in intent recognition and response generation.",
                  "Seamless handoff to humans with full context, integrated ticketing, and advanced workflow automation.",
                ].map((bullet, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 animate-fade-in-up"
                    style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                  >
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-foreground">{bullet}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
                <Button
                  size="lg"
                  className="bg-primary text-white hover:bg-white hover:text-primary border border-primary transition-all duration-300"
                >
                  Book a Demo
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="hover-lift bg-transparent hover:bg-foreground hover:text-background transition-all duration-300"
                >
                  Sign In
                </Button>
              </div>
            </div>

            <div className="relative animate-slide-in-right">
              <div className="relative z-10 rounded-2xl overflow-hidden hover-lift">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-09-08%20214227-GC91wMdQEzuP8CRWTLCQsWmIEHVXiN.png"
                  alt="ECA Demo - Customer-centric Companies Worldwide"
                  width={600}
                  height={400}
                  className="w-full h-[400px] object-cover cursor-pointer"
                  onClick={openVideoModal}
                />

                {/* Play button overlay */}
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors cursor-pointer"
                  onClick={openVideoModal}
                >
                  <div className="glass rounded-full p-4 hover:scale-110 transition-transform">
                    <Play className="h-8 w-8 text-primary" />
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-3xl opacity-30 animate-pulse" />
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl blur-2xl opacity-20 float-animation" />
              <div
                className="absolute -inset-8 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl blur-3xl opacity-10"
                style={{ animation: "float 8s ease-in-out infinite reverse" }}
              />
            </div>
          </div>
        </div>
      </section>

      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl mx-4">
            <button
              onClick={closeVideoModal}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <X className="h-8 w-8" />
            </button>
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <iframe
                src="https://www.youtube.com/embed/K4x2BWpefh0?autoplay=1"
                title="ECA Demo Video"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
