import {
  MessageCircle,
  Heart,
  Globe,
  Database,
  Sparkles,
  Inbox,
  HelpCircle,
  ArrowRightLeft,
  Ticket,
} from "lucide-react"

const capabilities = [
  {
    icon: MessageCircle,
    title: "NLU/NLP & Context",
    description: "Understands slang, typos, mixed languages; remembers context over long dialogs.",
  },
  {
    icon: Heart,
    title: "Sentiment & Tone",
    description: "Detects emotion and adapts; escalates urgent or negative cases.",
  },
  {
    icon: Globe,
    title: "Multilingual",
    description: "50+ languages to serve global audiences.",
  },
  {
    icon: Database,
    title: "Data Integration",
    description: "Live lookups from CRM, Helpdesk, HR, booking, inventory, and custom APIs.",
  },
  {
    icon: Sparkles,
    title: "Personalized Generation",
    description: "Answers, suggestions, and journeys tailored to each user.",
  },
  {
    icon: Inbox,
    title: "Unified Inbox",
    description: "Instagram, WhatsApp, Messenger, email, web chat—one place, one timeline.",
  },
  {
    icon: HelpCircle,
    title: "FAQ Automation",
    description: "Instant answers with a managed knowledge base; learns from gaps.",
  },
  {
    icon: ArrowRightLeft,
    title: "Smart Handoff",
    description: "Transfers to the right human with full context and transcripts.",
  },
  {
    icon: Ticket,
    title: "Ticketing & Workflow",
    description: "Auto-create, route, track, and resolve with SLAs and escalations.",
  },
]

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-balance mb-6">Capabilities that scale with you</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            From first reply to closed ticket, ECA covers the entire conversation lifecycle.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((capability, index) => (
            <div key={index} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                  <capability.icon className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-balance">{capability.title}</h3>
                  <p className="text-sm text-muted-foreground text-pretty leading-relaxed">{capability.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
