import { Headphones, Inbox, ShoppingCart, Search, Settings, UserPlus } from "lucide-react"

const useCases = [
  {
    icon: Headphones,
    title: "CX Assistant",
    description: "Reduce wait times and boost CSAT with instant, accurate answers.",
  },
  {
    icon: Inbox,
    title: "Smart Inbox",
    description: "Consolidate all channels; prioritize by intent and sentiment.",
  },
  {
    icon: ShoppingCart,
    title: "Commerce Agent",
    description: "Drive sales with guided discovery, recommendations, and checkout support.",
  },
  {
    icon: Search,
    title: "R&D Helper",
    description: "Summarize research, extract insights, and speed internal knowledge discovery.",
  },
  {
    icon: Settings,
    title: "IT & HR Desk",
    description: "Automate password resets, policy questions, time-off, device requests.",
  },
  {
    icon: UserPlus,
    title: "Lead Capture & Qualification",
    description: "Progressive profiling, routing, and CRM enrichment.",
  },
]

export function UseCasesSection() {
  return (
    <section id="use-cases" className="py-20 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-balance mb-6">Built for every team</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="glass rounded-xl p-8 hover:shadow-lg transition-all duration-300 group text-center"
            >
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                <useCase.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-balance">{useCase.title}</h3>
              <p className="text-muted-foreground text-pretty leading-relaxed">{useCase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
