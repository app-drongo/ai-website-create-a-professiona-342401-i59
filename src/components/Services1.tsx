// Services1 Component
// Generated: 2025-08-27T13:45:42.171Z
// Template: services-c002
// Context: Services
// Position: pages.1.sections.1

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  ArrowRight,
  CheckCircle2,
  Star,
  Scale,
  Building2,
  FileText,
  Shield,
  Handshake,
  Users,
  BarChart3,
  Briefcase
} from "lucide-react"

export default function Services1() {
  const services = [
    {
      id: "corporate-law",
      title: "Corporate Law & Governance",
      description: "Comprehensive corporate legal services for businesses of all sizes",
      longDescription: "Our corporate law practice provides strategic legal counsel for entity formation, corporate governance, compliance, and regulatory matters. We help businesses navigate complex legal frameworks while maintaining operational efficiency.",
      icon: Building2,
      benefits: [
        "Entity formation and restructuring",
        "Corporate governance and compliance",
        "Securities law and regulatory matters",
        "Board advisory and fiduciary duties"
      ],
      pricing: "Retainer arrangements available",
      timeline: "Ongoing legal counsel",
      featured: true,
      badge: "Core Practice"
    },
    {
      id: "mergers-acquisitions",
      title: "Mergers & Acquisitions",
      description: "Expert guidance through complex M&A transactions",
      longDescription: "Sterling & Associates provides comprehensive M&A services from initial due diligence through closing and post-transaction integration. Our experienced team ensures smooth transactions while protecting your interests.",
      icon: Handshake,
      benefits: [
        "Transaction structuring and negotiation",
        "Due diligence coordination",
        "Regulatory approval assistance",
        "Post-closing integration support"
      ],
      pricing: "Transaction-based fees",
      timeline: "3-12 months per transaction"
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property Protection",
      description: "Safeguard your innovations and competitive advantages",
      longDescription: "Protect your intellectual assets with our comprehensive IP services. From patent applications to trademark registration and licensing agreements, we help secure and monetize your intellectual property.",
      icon: Shield,
      benefits: [
        "Patent and trademark registration",
        "IP portfolio management",
        "Licensing and technology transfer",
        "IP litigation and enforcement"
      ],
      pricing: "Starting at $2,500 per filing",
      timeline: "6-18 months for registration"
    },
    {
      id: "contract-negotiation",
      title: "Contract Negotiation & Drafting",
      description: "Strategic contract solutions that protect your business interests",
      longDescription: "Our contract specialists draft, review, and negotiate agreements that align with your business objectives while minimizing risk. From simple service agreements to complex commercial transactions.",
      icon: FileText,
      benefits: [
        "Commercial contract drafting",
        "Vendor and supplier agreements",
        "Employment and executive contracts",
        "Risk assessment and mitigation"
      ],
      pricing: "Hourly or flat-fee options",
      timeline: "1-4 weeks per contract",
      badge: "Essential"
    }
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Legal Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Comprehensive Legal Solutions
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              For Your Business Success
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Expert legal counsel tailored to your business needs, from startup formation to complex corporate transactions
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon
            
            return (
              <div key={service.id}>
                <div className={`
                  group relative overflow-hidden rounded-2xl
                  ${service.featured 
                    ? 'border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-transparent p-8' 
                    : 'border border-border/50 p-8 hover:border-primary/20 transition-colors duration-300'
                  }
                `}>
                  {/* Service Content */}
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className={`
                        size-14 rounded-xl flex items-center justify-center
                        ${service.featured 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-primary/10 text-primary'
                        }
                      `}>
                        <Icon className="size-7" />
                      </div>
                    </div>
                    
                    {/* Main Content */}
                    <div className="flex-grow space-y-4">
                      {/* Title and Badges */}
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-semibold">
                          {service.title}
                        </h3>
                        {service.badge && (
                          <Badge variant={service.featured ? "default" : "secondary"}>
                            {service.badge}
                          </Badge>
                        )}
                        {service.featured && (
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="size-4 fill-accent text-accent" />
                            ))}
                          </div>
                        )}
                      </div>
                      
                      {/* Descriptions */}
                      <p className="text-lg text-muted-foreground">
                        {service.description}
                      </p>
                      
                      {service.longDescription && (
                        <p className="text-muted-foreground">
                          {service.longDescription}
                        </p>
                      )}
                      
                      {/* Benefits Grid */}
                      <div className="grid sm:grid-cols-2 gap-3 pt-2">
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="size-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">
                              {benefit}
                            </span>
                          </div>
                        ))}
                      </div>
                      
                      {/* Pricing and Timeline */}
                      <div className="flex flex-wrap gap-6 pt-4">
                        {service.pricing && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Investment:</span>
                            <span className="text-sm font-semibold">
                              {service.pricing}
                            </span>
                          </div>
                        )}
                        {service.timeline && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Timeline:</span>
                            <span className="text-sm font-semibold">
                              {service.timeline}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      {/* CTA Button */}
                      <div className="pt-4">
                        <Button 
                          variant={service.featured ? "default" : "outline"}
                          className="group/btn"
                        >
                          Schedule Consultation
                          <ArrowRight className="ml-2 size-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Separator between items */}
                {index < services.length - 1 && (
                  <Separator className="my-8" />
                )}
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-muted/50 text-center">
          <h3 className="text-2xl font-semibold mb-3">Need Specialized Legal Counsel?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Every business faces unique legal challenges. Let's discuss how Sterling & Associates can provide tailored solutions for your specific needs.
          </p>
          <Button size="lg">
            Request Legal Assessment
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}