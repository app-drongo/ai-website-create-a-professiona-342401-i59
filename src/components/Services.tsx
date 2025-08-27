// Services Component
// Generated: 2025-08-27T13:45:42.169Z
// Template: services-c002
// Context: Homepage
// Position: pages.0.sections.1

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  ArrowRight,
  CheckCircle2,
  Star,
  Building2,
  Scale,
  Shield,
  Briefcase,
  FileText,
  Users,
  TrendingUp,
  Gavel
} from "lucide-react"

export default function Services() {
  const services = [
    {
      id: "mergers-acquisitions",
      title: "Mergers & Acquisitions",
      description: "Strategic transaction guidance from due diligence to closing",
      longDescription: "Our M&A practice provides comprehensive legal support for complex transactions, ensuring seamless deals that maximize value while minimizing risk. We guide clients through every phase of the transaction lifecycle.",
      icon: TrendingUp,
      benefits: [
        "Due diligence and risk assessment",
        "Transaction structuring and negotiation",
        "Regulatory compliance and approvals",
        "Post-merger integration support"
      ],
      pricing: "Engagement-based fees",
      timeline: "3-12 months per transaction",
      featured: true,
      badge: "Flagship Service"
    },
    {
      id: "corporate-governance",
      title: "Corporate Governance & Compliance",
      description: "Comprehensive governance frameworks for sustainable growth",
      longDescription: "We help organizations establish robust governance structures that ensure regulatory compliance, mitigate risks, and support strategic objectives while maintaining stakeholder confidence.",
      icon: Building2,
      benefits: [
        "Board governance and fiduciary duties",
        "Securities law compliance",
        "Executive compensation planning",
        "Shareholder relations management"
      ],
      pricing: "Retainer arrangements available",
      timeline: "Ongoing advisory relationship"
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property Protection",
      description: "Safeguard your innovations and competitive advantages",
      longDescription: "Our IP practice protects your most valuable assets through strategic patent prosecution, trademark registration, licensing agreements, and enforcement actions that preserve market position.",
      icon: Shield,
      benefits: [
        "Patent and trademark portfolio management",
        "IP licensing and technology transfer",
        "Trade secret protection strategies",
        "IP litigation and enforcement"
      ],
      pricing: "Project and portfolio-based",
      timeline: "Varies by IP type and scope"
    },
    {
      id: "business-law",
      title: "Business Law & Contracts",
      description: "Essential legal foundation for business operations",
      longDescription: "From entity formation to complex commercial agreements, we provide the legal infrastructure that enables businesses to operate efficiently while protecting their interests in every transaction.",
      icon: FileText,
      benefits: [
        "Entity formation and restructuring",
        "Commercial contract drafting and review",
        "Employment law compliance",
        "Dispute resolution and litigation"
      ],
      pricing: "Flexible fee structures",
      timeline: "1-4 weeks typical turnaround",
      badge: "Essential"
    }
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Legal Excellence
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Comprehensive Legal Services
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Tailored for Business Success
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Sterling & Associates provides strategic legal counsel across all aspects of corporate law, delivering results that drive business growth and protect your interests.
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
                            <span className="text-sm text-muted-foreground">Fee Structure:</span>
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
                          Request Legal Consultation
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
          <h3 className="text-2xl font-semibold mb-3">Complex Legal Challenge?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our experienced attorneys provide tailored legal strategies for unique business situations. Let's discuss how Sterling & Associates can protect and advance your interests.
          </p>
          <Button size="lg">
            Schedule Strategic Consultation
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}