import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  FileText,
  Video,
  BookOpen,
  MessageSquare,
  ExternalLink,
  ChevronDown,
  Shield,
  Lock,
  CheckCircle,
  Globe,
} from "lucide-react"

const faqs = [
  {
    q: "What is ECA and how does it work?",
    a: "Emosight Conversational Agent (ECA) is a sophisticated AI-powered platform that revolutionizes customer engagement across digital channels. It uses advanced Natural Language Understanding (NLU), machine learning, and contextual awareness to provide human-like conversations. ECA integrates with your existing business systems, accesses real-time data, and maintains conversation context to deliver personalized, accurate responses 24/7. The platform learns from interactions, understands customer intent and sentiment, and can seamlessly escalate complex issues to human agents when needed.",
  },
  {
    q: "Which channels are supported?",
    a: "ECA provides comprehensive omnichannel support including WhatsApp Business API, Instagram Direct Messages, Facebook Messenger, web chat widgets, email integration, Telegram, SMS, and voice channels. Each channel maintains unified conversation history and context, allowing customers to switch between platforms seamlessly. We also offer custom API integrations for proprietary messaging systems and emerging communication platforms. All channels support rich media, interactive elements, and maintain consistent brand voice and experience.",
  },
  {
    q: "How does ECA learn about my business?",
    a: "ECA employs multiple learning mechanisms to understand your business context. It can be trained on your knowledge base, FAQs, product catalogs, policies, SOPs, and historical conversation data. The platform uses machine learning to analyze successful interaction patterns and continuously improves response accuracy. You can upload documents, connect to your CRM for customer data, integrate with your inventory systems for real-time product information, and configure custom business rules. ECA also learns from agent corrections and customer feedback to refine its understanding over time.",
  },
  {
    q: "What integrations are available?",
    a: "ECA offers 200+ pre-built integrations including major CRMs (Salesforce, HubSpot, Pipedrive), helpdesk systems (Zendesk, Freshdesk, ServiceNow), HR platforms (BambooHR, Workday), productivity tools (Google Workspace, Microsoft 365, Slack), e-commerce platforms (Shopify, WooCommerce, Magento), payment processors (Stripe, PayPal), and analytics tools (Google Analytics, Mixpanel). We also provide REST API access for custom integrations, webhook support for real-time data sync, and dedicated integration support for enterprise customers with complex requirements.",
  },
  {
    q: "Is my data secure?",
    a: "ECA implements enterprise-grade security with end-to-end encryption for all data in transit and at rest using AES-256 encryption. We maintain SOC 2 Type II compliance, GDPR compliance, ISO 27001 certification, and HIPAA readiness. Features include SSO/SAML integration, role-based access controls, audit logging, data residency options, regular security audits, and penetration testing. All customer data is isolated in secure environments with strict access controls, and we offer on-premise deployment options for organizations with specific security requirements.",
  },
  {
    q: "Can I customize the AI responses?",
    a: "ECA provides extensive customization capabilities including custom response templates, brand voice configuration, conversation flow builders with drag-and-drop interface, conditional logic for different scenarios, and A/B testing for response optimization. You can set escalation rules, configure sentiment-based responses, create industry-specific templates, and implement multi-language support with cultural context. The platform also allows custom entity recognition, intent classification training, and integration with your existing content management systems for dynamic response generation.",
  },
  {
    q: "How quickly can ECA be deployed?",
    a: "ECA deployment typically takes 2-4 weeks depending on complexity and integration requirements. Our implementation process includes initial consultation and requirements gathering (1-2 days), system configuration and integration setup (1-2 weeks), content training and knowledge base setup (3-5 days), testing and quality assurance (2-3 days), and team training and go-live support (1-2 days). We provide dedicated implementation specialists, project management, and 24/7 support during deployment. For simple setups with standard integrations, deployment can be completed in as little as 1 week.",
  },
  {
    q: "What kind of analytics and reporting does ECA provide?",
    a: "ECA offers comprehensive analytics including conversation volume metrics, response time analysis, resolution rates, customer satisfaction scores, sentiment analysis trends, channel performance comparisons, agent productivity metrics, and ROI calculations. Real-time dashboards provide insights into peak usage times, common query types, escalation patterns, and customer journey analytics. Advanced reporting includes conversation transcripts, performance benchmarking, predictive analytics for demand forecasting, and custom report generation with data export capabilities for further analysis.",
  },
]

const resources = [
  {
    icon: FileText,
    title: "Documentation",
    description: "Complete implementation guides, API references, and best practices for optimal deployment",
    link: "#",
  },
  {
    icon: Video,
    title: "Video Tutorials",
    description: "Step-by-step setup guides, feature walkthroughs, and advanced configuration tutorials",
    link: "#",
  },
  {
    icon: BookOpen,
    title: "Case Studies",
    description: "Real customer success stories with detailed ROI analysis and implementation insights",
    link: "#",
  },
  {
    icon: MessageSquare,
    title: "Community",
    description: "Connect with other ECA users, share best practices, and get expert advice",
    link: "#",
  },
]

export function ResourcesSection() {
  return (
    <section id="resources" className="py-20 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        {/* Security & Compliance */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              Security & Compliance
            </Badge>
            <h2 className="text-4xl font-bold mb-6 text-balance">Enterprise-Grade Security by Default</h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto text-pretty">
              Built with security and compliance at the core, ECA meets the highest industry standards and is trusted by
              enterprises worldwide. Our comprehensive security framework ensures your data remains protected while
              enabling seamless customer interactions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "SOC 2 Type II", desc: "Comprehensive security controls audit", icon: Shield },
              { name: "GDPR Compliant", desc: "European data protection standards", icon: Globe },
              { name: "ISO 27001", desc: "Information security management", icon: Lock },
              { name: "HIPAA Ready", desc: "Healthcare data protection", icon: CheckCircle },
            ].map((cert, index) => (
              <div key={index} className="glass rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <cert.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{cert.name}</h3>
                <p className="text-sm text-muted-foreground">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Integrations */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              Integrations & Connectivity
            </Badge>
            <h2 className="text-4xl font-bold mb-6 text-balance">Connect to Your Entire Tech Stack in Minutes</h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto text-pretty">
              200+ pre-built connectors for popular business tools, custom API integrations, and real-time data
              synchronization. ECA seamlessly integrates with your existing workflows and systems.
            </p>
          </div>

          <div className="glass rounded-xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
              {/* Communication Channels */}
              <div className="text-center group hover:scale-105 transition-transform">
                <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
                    />
                  </svg>
                </div>
                <p className="text-sm font-medium">WhatsApp</p>
              </div>

              <div className="text-center group hover:scale-105 transition-transform">
                <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-pink-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z"
                    />
                  </svg>
                </div>
                <p className="text-sm font-medium">Instagram</p>
              </div>

              <div className="text-center group hover:scale-105 transition-transform">
                <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
                    />
                  </svg>
                </div>
                <p className="text-sm font-medium">Messenger</p>
              </div>

              <div className="text-center group hover:scale-105 transition-transform">
                <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                </div>
                <p className="text-sm font-medium">Email</p>
              </div>

              <div className="text-center group hover:scale-105 transition-transform">
                <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-orange-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
                    />
                  </svg>
                </div>
                <p className="text-sm font-medium">Web Chat</p>
              </div>

              <div className="text-center group hover:scale-105 transition-transform">
                <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-blue-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                    />
                  </svg>
                </div>
                <p className="text-sm font-medium">Telegram</p>
              </div>

              {/* Business Tools */}
              <div className="text-center group hover:scale-105 transition-transform">
                <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-blue-700"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.183a2.25 2.25 0 00-1.423-1.423L14.25 6l1.036-.259a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
                    />
                  </svg>
                </div>
                <p className="text-sm font-medium">Salesforce</p>
              </div>

              <div className="text-center group hover:scale-105 transition-transform">
                <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-orange-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9.813 15.904L9 18.75l-.813-2.846a2.31 2.31 0 01-.75-0 2.31 2.31 0 01-.75 0zm0 0H8.25m4.125 0a2.31 2.31 0 01-.75 0 2.31 2.31 0 01-.75 0zm0 0H12m4.125 0a2.31 2.31 0 01-.75 0 2.31 2.31 0 01-.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3C9.608 3 7.25 3.175 4.957 3.513 3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
                    />
                  </svg>
                </div>
                <p className="text-sm font-medium">HubSpot</p>
              </div>

              <div className="text-center group hover:scale-105 transition-transform">
                <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3C9.608 3 7.25 3.175 4.957 3.513 3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
                    />
                  </svg>
                </div>
                <p className="text-sm font-medium">Zendesk</p>
              </div>

              <div className="text-center group hover:scale-105 transition-transform">
                <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
                    />
                  </svg>
                </div>
                <p className="text-sm font-medium">Slack</p>
              </div>

              <div className="text-center group hover:scale-105 transition-transform">
                <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3s-4.5 4.03-4.5 9 2.015 9 4.5 9z"
                    />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9" />
                  </svg>
                </div>
                <p className="text-sm font-medium">Microsoft</p>
              </div>

              <div className="text-center group hover:scale-105 transition-transform">
                <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-red-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3s-4.5 4.03-4.5 9 2.015 9 4.5 9z"
                    />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9" />
                  </svg>
                </div>
                <p className="text-sm font-medium">Google</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              Frequently Asked Questions
            </Badge>
            <h2 className="text-4xl font-bold mb-6 text-balance">Everything You Need to Know</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Get answers to common questions about ECA implementation, features, security, and support.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <details key={index} className="glass rounded-xl group">
                <summary className="p-6 cursor-pointer flex items-center justify-between">
                  <h3 className="font-semibold pr-4">{faq.q}</h3>
                  <ChevronDown className="h-5 w-5 text-muted-foreground group-open:rotate-180 transition-transform flex-shrink-0" />
                </summary>
                <div className="px-6 pb-6">
                  <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* Resources */}
        <div>
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              Resources & Support
            </Badge>
            <h2 className="text-4xl font-bold mb-6 text-balance">Everything You Need to Succeed</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Comprehensive resources, expert support, and community knowledge to maximize your ECA implementation
              success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((resource, index) => (
              <a
                key={index}
                href={resource.link}
                className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                  <resource.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{resource.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{resource.description}</p>
                <ExternalLink className="h-4 w-4 text-muted-foreground mt-4 group-hover:text-primary transition-colors" />
              </a>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-20">
          <div className="glass rounded-xl p-12 max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 text-balance">Ready to Transform Your Customer Conversations?</h2>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Tell us about your channels, volumes, and goals—we'll tailor a personalized walkthrough and implementation
              plan just for your business needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Book a Demo
              </Button>
              <Button size="lg" variant="outline">
                Contact Sales
              </Button>
              <Button size="lg" variant="outline">
                View Documentation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
