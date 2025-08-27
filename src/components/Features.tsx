// Features Component
// Generated: 2025-08-27T13:45:42.170Z
// Template: features-c001
// Context: Homepage
// Position: pages.0.sections.2

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Scale, 
  Shield, 
  FileText, 
  Building, 
  Handshake, 
  Briefcase,
  Users,
  Gavel,
  Lock
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Building,
      title: "Corporate Law",
      description: "Comprehensive corporate legal services including entity formation, governance, and compliance matters.",
      badge: "Business"
    },
    {
      icon: Handshake,
      title: "Mergers & Acquisitions",
      description: "Expert guidance through complex M&A transactions, due diligence, and deal structuring.",
      badge: "M&A"
    },
    {
      icon: Shield,
      title: "Intellectual Property",
      description: "Protect your innovations with trademark, patent, and copyright registration and enforcement.",
      badge: "IP Protection"
    },
    {
      icon: FileText,
      title: "Contract Law",
      description: "Drafting, reviewing, and negotiating contracts to protect your business interests.",
      badge: "Contracts"
    },
    {
      icon: Scale,
      title: "Regulatory Compliance",
      description: "Navigate complex regulatory landscapes with confidence and avoid costly violations.",
      badge: "Compliance"
    },
    {
      icon: Briefcase,
      title: "Employment Law",
      description: "Comprehensive employment legal services from hiring practices to dispute resolution.",
      badge: "Employment"
    },
    {
      icon: Users,
      title: "Partnership Agreements",
      description: "Structure successful business partnerships with clear agreements and exit strategies.",
      badge: "Partnerships"
    },
    {
      icon: Gavel,
      title: "Litigation Support",
      description: "Experienced trial attorneys ready to defend your business interests in court.",
      badge: "Litigation"
    },
    {
      icon: Lock,
      title: "Data Privacy",
      description: "Ensure GDPR, CCPA, and other data privacy regulation compliance for your business.",
      badge: "Privacy"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Legal Expertise
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Comprehensive Legal Solutions for
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Modern Enterprises
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Sterling & Associates provides strategic legal counsel across all aspects of business law, 
            helping corporations navigate complex legal challenges with confidence and precision.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to discuss your legal needs?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Schedule Consultation
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              View Practice Areas
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}