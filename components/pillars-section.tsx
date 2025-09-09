import { Brain, Users, MessageSquare, BarChart3 } from "lucide-react"

const pillars = [
  {
    icon: Brain,
    title: "Intelligent Automation",
    description:
      "Advanced NLU/NLP for intent, entities, and multi-turn context, plus sentiment awareness for empathy and routing.",
  },
  {
    icon: Users,
    title: "Deep Personalization",
    description: "Dynamic data + customer history to tailor replies, offers, and flows in real time.",
  },
  {
    icon: MessageSquare,
    title: "Omnichannel Engagement",
    description: "One inbox across social, messaging, email, and web—consistent voice everywhere.",
  },
  {
    icon: BarChart3,
    title: "Actionable Insights",
    description: "Out-of-the-box analytics and workflow hooks that turn chat into business outcomes.",
  },
]

export function PillarsSection() {
  return (
    <section id="pillars" className="py-20 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-4">Foundation</p>
          <h2 className="text-4xl font-bold text-balance mb-6">Four Pillars of Excellence</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            ECA is engineered around four pillars that deliver measurable business impact.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, index) => (
            <div key={index} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300 group">
              <div className="mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <pillar.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-balance">{pillar.title}</h3>
              <p className="text-muted-foreground text-pretty leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
