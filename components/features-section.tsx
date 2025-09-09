"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Zap, Users, Brain, Globe, Target } from "lucide-react"
import Image from "next/image"

const features = [
  {
    icon: MessageSquare,
    title: "Advanced Natural Language Understanding",
    description:
      "ECA comprehends user messages in natural language with 95% accuracy, accurately deciphering intent, entities (names, dates, locations), and sentiment, even with informal language, typos, or slang. Our advanced NLU engine processes complex queries and maintains context across multi-turn conversations.",
    details: [
      "Intent recognition with 95% accuracy across 50+ languages",
      "Entity extraction for names, dates, locations, and custom business entities",
      "Real-time sentiment analysis with emotional tone detection and escalation triggers",
      "Robust handling of typos, colloquialisms, and context-dependent meanings",
    ],
    image: "/ai-natural-language-processing-interface.jpg",
  },
  {
    icon: Brain,
    title: "Contextual Awareness & Memory",
    description:
      "ECA maintains comprehensive context throughout conversations, remembering previous statements, user preferences, interaction history, and business context. This enables coherent, multi-turn dialogues that feel natural and avoid repetitive questioning, creating smoother conversational flows that increase customer satisfaction.",
    details: [
      "Multi-turn conversation memory with unlimited context retention",
      "User preference tracking and behavioral pattern recognition",
      "Complete interaction history analysis across all channels",
      "Coherent dialogue management with intelligent topic switching",
    ],
    image: "/contextual-conversation-memory-dashboard.jpg",
  },
  {
    icon: Globe,
    title: "Multilingual Global Support",
    description:
      "Native support for 50+ languages with cultural context awareness and regional nuance understanding. ECA understands regional expressions, cultural contexts, and local business practices, enabling businesses to serve global audiences in their preferred language while maintaining consistent quality and brand voice.",
    details: [
      "50+ languages supported natively with cultural context awareness",
      "Regional expression understanding and local business practice integration",
      "Automatic language detection and seamless switching mid-conversation",
      "Consistent quality and brand voice across all supported languages",
    ],
    image: "/multilingual-support-interface.jpg",
  },
  {
    icon: Zap,
    title: "Dynamic Data Integration",
    description:
      "Seamless real-time connectivity with CRMs, booking systems, inventory management, payment processors, and custom APIs. ECA accesses live data to provide up-to-the-minute information like order statuses, product availability, personalized recommendations, account details, and transaction history directly within conversations.",
    details: [
      "Real-time CRM integration with customer data synchronization",
      "Live inventory, booking, and pricing data with automatic updates",
      "Custom API connectivity with webhook support for instant notifications",
      "Personalized recommendations engine powered by machine learning algorithms",
    ],
    image: "/dynamic-data-integration-dashboard.jpg",
  },
  {
    icon: Target,
    title: "Deep Personalization Engine",
    description:
      "Every interaction is tailored using comprehensive customer history, preferences, behavioral insights, and real-time context. ECA creates meaningful, relevant experiences that drive engagement by leveraging dynamic data, purchase history, and interaction patterns for contextually appropriate responses that feel genuinely helpful.",
    details: [
      "Customer history analysis with behavioral pattern recognition",
      "Real-time personalization based on current context and past interactions",
      "Dynamic response adaptation based on customer segment and preferences",
      "Engagement optimization with A/B testing and continuous learning",
    ],
    image: "/personalization-engine-interface.jpg",
  },
  {
    icon: Users,
    title: "Omnichannel Unified Management",
    description:
      "Manage all customer interactions from Instagram, WhatsApp, Messenger, web chat, email, SMS, voice, and 15+ channels within a single, intuitive interface. Seamless handoffs between channels with complete conversation history preservation, unified customer profiles, and consistent brand experience across all touchpoints.",
    details: [
      "Unified inbox for 15+ communication channels with real-time synchronization",
      "Seamless channel switching with complete conversation history preservation",
      "Unified customer profiles with interaction timeline across all channels",
      "Consistent brand voice and experience with channel-specific optimizations",
    ],
    image: "/omnichannel-unified-inbox.jpg",
  },
]

const useCases = [
  {
    title: "Intelligent Customer Support",
    description:
      "24/7 automated support that handles complex queries, escalates appropriately based on sentiment and complexity, and maintains context across interactions. Advanced ticket routing, priority management, and SLA tracking ensure optimal resolution times while reducing support costs by up to 70%.",
    metrics: "80% faster response times",
    benefits: [
      "70% reduction in support costs",
      "95% customer satisfaction",
      "24/7 availability with human-level quality",
    ],
    image: "/intelligent-customer-support-dashboard.jpg",
  },
  {
    title: "Sales & Lead Qualification",
    description:
      "Automated lead qualification with advanced scoring algorithms, demo scheduling with calendar integration, and prospect nurturing across all channels. Intelligent conversation flows guide prospects through optimized sales funnels while capturing detailed qualification data and behavioral insights.",
    metrics: "3x more qualified leads",
    benefits: [
      "300% increase in qualified leads",
      "50% higher conversion rates",
      "Automated pipeline optimization with predictive analytics",
    ],
    image: "/sales-lead-qualification-interface.jpg",
  },
  {
    title: "E-commerce Intelligence",
    description:
      "Personalized product recommendations powered by AI, real-time order tracking with shipping updates, inventory queries with availability alerts, and intelligent shopping assistance. Advanced analytics provide insights into customer preferences, buying patterns, and cart abandonment recovery opportunities.",
    metrics: "25% increase in conversions",
    benefits: [
      "35% increase in average order value",
      "60% reduction in cart abandonment",
      "Personalized upselling with 40% success rate",
    ],
    image: "/ecommerce-intelligence-dashboard.jpg",
  },
  {
    title: "HR & Internal Automation",
    description:
      "Comprehensive employee onboarding with interactive workflows, policy queries with instant answers, leave management with approval routing, and internal process automation. Streamlined workflows reduce HR workload by 60% while improving employee experience and compliance tracking.",
    metrics: "60% reduction in HR tickets",
    benefits: [
      "Automated onboarding with 90% completion rate",
      "Instant policy compliance checking",
      "Employee self-service with 24/7 availability",
    ],
    image: "/hr-internal-automation-interface.jpg",
  },
]

const testimonials = [
  {
    quote:
      "ECA transformed our customer support operations completely. Response times dropped by 80% and customer satisfaction scores increased to 4.8/5. The AI understands complex queries and provides accurate solutions that previously required human agents.",
    author: "Sarah Johnson",
    role: "Head of Customer Success",
    company: "TechCorp",
    metric: "80% faster responses",
  },
  {
    quote:
      "The multi-channel integration saved us months of development time and thousands in integration costs. Our customers love the seamless experience across WhatsApp, Instagram, and web chat with complete conversation history.",
    author: "Michael Chen",
    role: "CTO",
    company: "StartupXYZ",
    metric: "6 months saved",
  },
  {
    quote:
      "ROI was evident within the first month of deployment. ECA handles 90% of our inquiries without human intervention, allowing our team to focus on complex strategic initiatives and high-value customer relationships.",
    author: "Emily Rodriguez",
    role: "Operations Director",
    company: "RetailPlus",
    metric: "90% automation rate",
  },
  {
    quote:
      "The analytics insights helped us identify critical gaps in our customer journey we never knew existed. We've optimized our entire support process based on conversation data and sentiment analysis.",
    author: "David Park",
    role: "VP of Customer Experience",
    company: "FinanceFlow",
    metric: "40% process improvement",
  },
  {
    quote:
      "Implementation was seamless with excellent support from the ECA team. The drag-and-drop conversation builder allowed us to create complex workflows without any coding knowledge or technical expertise.",
    author: "Lisa Wang",
    role: "Marketing Director",
    company: "GrowthLab",
    metric: "Zero coding required",
  },
  {
    quote:
      "Security and compliance were our biggest concerns, but ECA exceeded all our enterprise requirements. SOC 2 compliance, data encryption, and role-based access controls gave us complete confidence.",
    author: "James Miller",
    role: "CISO",
    company: "SecureBank",
    metric: "100% compliance",
  },
]

export function FeaturesSection() {
  const [activeFeature, setActiveFeature] = useState(0)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const getVisibleTestimonials = () => {
    const visible = []
    for (let i = 0; i < 3; i++) {
      visible.push(testimonials[(currentTestimonial + i) % testimonials.length])
    }
    return visible
  }

  return (
    <section id="features" className="py-20 px-6 scrolling-bg">
      <div className="max-w-7xl mx-auto">
        {/* Core Features */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="outline" className="mb-4">
            Features & Capabilities
          </Badge>
          <h2 className="text-4xl font-bold mb-6 text-balance">
            Advanced AI Capabilities for Enterprise-Scale Deployment
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto text-pretty">
            Experience the power of next-generation conversational AI with features designed for enterprise-scale
            deployment and maximum user satisfaction. Our comprehensive suite includes advanced natural language
            understanding, contextual awareness, sentiment analysis, and seamless integration with your existing
            business systems.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`glass rounded-xl p-6 cursor-pointer transition-all duration-300 hover-lift animate-slide-up ${
                  activeFeature === index ? "ring-2 ring-primary shadow-lg" : ""
                }`}
                onClick={() => setActiveFeature(index)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground mb-4">{feature.description}</p>
                    {activeFeature === index && (
                      <ul className="space-y-2 animate-fade-in">
                        {feature.details.map((detail, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="sticky top-8">
            <div className="glass rounded-xl p-4 overflow-hidden hover-lift float-animation">
              <Image
                src={features[activeFeature].image || "/placeholder.svg"}
                alt={features[activeFeature].title}
                width={600}
                height={500}
                className="w-full h-[500px] object-cover rounded-lg transition-all duration-500"
              />
            </div>
          </div>
        </div>

        {/* Use Cases */}
        <div className="mb-20">
          <div className="text-center mb-12 animate-fade-in">
            <Badge variant="outline" className="mb-4">
              Use Cases & Applications
            </Badge>
            <h2 className="text-4xl font-bold mb-6 text-balance">Built for Every Industry and Use Case</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              From customer support to sales automation, ECA adapts to your specific business needs with
              industry-optimized templates and workflows.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="glass rounded-xl overflow-hidden hover-lift animate-slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative">
                  <Image
                    src={useCase.image || "/placeholder.svg"}
                    alt={useCase.title}
                    width={500}
                    height={300}
                    className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3">{useCase.title}</h3>
                  <p className="text-muted-foreground mb-4">{useCase.description}</p>
                  <div className="space-y-2">
                    {useCase.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
                        {benefit}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Success Stories */}
        <div className="text-center mb-12 animate-fade-in">
          <Badge variant="outline" className="mb-4">
            Customer Success Stories
          </Badge>
          <h2 className="text-4xl font-bold mb-12 text-balance">What Our Customers Say</h2>
        </div>

        <div className="relative overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-1000 ease-in-out"
            style={{ transform: `translateX(-${currentTestimonial * 33.333}%)` }}
          >
            {testimonials.map((testimonial, index) => (
              <div key={index} className="min-w-[calc(33.333%-16px)] glass rounded-xl p-6 hover-lift">
                <p className="text-lg text-muted-foreground italic mb-6 text-pretty">"{testimonial.quote}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial navigation dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentTestimonial ? "bg-primary" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
