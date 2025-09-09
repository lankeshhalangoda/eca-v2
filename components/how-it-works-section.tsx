import { Eye, Brain, Zap } from "lucide-react"

const steps = [
  {
    icon: Eye,
    title: "Understand",
    description: "Detect intent, entities, and sentiment; recall user history.",
    step: "1",
  },
  {
    icon: Brain,
    title: "Reason & Fetch",
    description: "Retrieve knowledge; call tools/APIs for live data.",
    step: "2",
  },
  {
    icon: Zap,
    title: "Act & Learn",
    description: "Respond, create/update tickets, trigger workflows; learn from outcomes.",
    step: "3",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-balance mb-6">From message to outcome—automatically</h2>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary opacity-30 -translate-y-1/2" />

          <div className="grid lg:grid-cols-3 gap-12">
            {steps.map((step, index) => (
              <div key={index} className="relative text-center">
                <div className="glass rounded-xl p-8 hover:shadow-lg transition-all duration-300 group">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                      <step.icon className="h-10 w-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-white text-sm font-bold flex items-center justify-center">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 text-balance">{step.title}</h3>
                  <p className="text-muted-foreground text-pretty leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
