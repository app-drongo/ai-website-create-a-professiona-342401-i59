// Features1 Component
// Generated: 2025-08-27T13:45:42.171Z
// Template: features-c001
// Context: Services
// Position: pages.1.sections.2

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Scale, 
  Shield, 
  Clock, 
  Users, 
  Award, 
  FileCheck,
  Briefcase,
  Building,
  Gavel
} from "lucide-react"

export default function Features1() {
  const features = [
    {
      icon: Scale,
      title: "Proven Legal Expertise",
      description: "Over 25 years of combined experience in corporate law, M&A, and intellectual property matters.",
      badge: "Experience"
    },
    {
      icon: Shield,
      title: "Risk Mitigation",
      description: "Comprehensive legal strategies designed to protect your business from potential liabilities and disputes.",
      badge: "Protection"
    },
    {
      icon: Clock,
      title: "Responsive Service",
      description: "Rapid response times with dedicated legal counsel available when critical decisions need to be made.",
      badge: "Availability"
    },
    {
      icon: Users,
      title: "Client-Focused Approach",
      description: "Personalized legal strategies tailored to your business goals and industry-specific requirements.",
      badge: "Service"
    },
    {
      icon: Award,
      title: "Industry Recognition",
      description: "AV-rated attorneys recognized by peers for exceptional legal ability and ethical standards.",
      badge: "Excellence"
    },
    {
      icon: FileCheck,
      title: "Compliance Assurance",
      description: "Stay ahead of regulatory changes with proactive compliance monitoring and advisory services.",
      badge: "Compliance"
    },
    {
      icon: Briefcase,
      title: "Transaction Excellence",
      description: "Seamless execution of complex business transactions with attention to every critical detail.",
      badge: "Execution"
    },
    {
      icon: Building,
      title: "Corporate Governance",
      description: "Expert guidance on board matters, fiduciary duties, and corporate governance best practices.",
      badge: "Governance"
    },
    {
      icon: Gavel,
      title: "Litigation Support",
      description: "Strategic litigation counsel and dispute resolution to protect your business interests.",
      badge: "Advocacy"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Why Choose Sterling & Associates
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Legal Excellence That
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Drives Business Success
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Distinguished legal counsel combining deep expertise with practical business insight 
            to deliver exceptional results for our corporate clients.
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
            Ready to experience exceptional legal counsel?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Schedule Consultation
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              View Case Studies
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}