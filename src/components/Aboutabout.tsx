// Aboutabout Component
// Generated: 2025-08-27T13:45:42.171Z
// Template: about-c001
// Context: About
// Position: pages.2.sections.1

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Scale, 
  Users, 
  Award, 
  Globe,
  ArrowRight,
  Quote,
  Star,
  TrendingUp,
  Shield,
  Briefcase
} from "lucide-react"

export default function Aboutabout() {
  const values = [
    {
      icon: Scale,
      title: "Unwavering Integrity",
      description: "We uphold the highest ethical standards in every client relationship, ensuring transparent communication and principled legal counsel."
    },
    {
      icon: Briefcase,
      title: "Strategic Excellence",
      description: "Our approach combines deep legal expertise with business acumen to deliver solutions that protect and advance your corporate interests."
    },
    {
      icon: Shield,
      title: "Client-Centric Focus",
      description: "Your business objectives drive our legal strategy. We tailor our services to meet your unique challenges and opportunities."
    },
    {
      icon: Globe,
      title: "Global Perspective",
      description: "From local enterprises to multinational corporations, we navigate complex legal landscapes across jurisdictions with confidence."
    }
  ]

  const stats = [
    { value: "1998", label: "Established", icon: Award },
    { value: "500+", label: "Corporate Clients", icon: Users },
    { value: "$2.5B+", label: "Deals Closed", icon: TrendingUp },
    { value: "15+", label: "Practice Areas", icon: Briefcase }
  ]

  const team = [
    {
      name: "Margaret Sterling",
      role: "Managing Partner",
      image: "MS",
      bio: "Harvard Law graduate. 25+ years in corporate law and M&A transactions."
    },
    {
      name: "Robert Associates",
      role: "Senior Partner", 
      image: "RA",
      bio: "Former Fortune 500 General Counsel. Expert in intellectual property law."
    },
    {
      name: "Victoria Chen",
      role: "Corporate Law Partner",
      image: "VC",
      bio: "Securities law specialist with extensive experience in public offerings."
    },
    {
      name: "James Morrison",
      role: "M&A Partner",
      image: "JM",
      bio: "Leading authority on mergers, acquisitions, and corporate restructuring."
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Our Legacy
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Defining Excellence in
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Corporate Legal Services
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Sterling & Associates stands as a beacon of legal excellence, providing sophisticated 
            counsel to corporations, executives, and entrepreneurs who demand the highest caliber of legal representation.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Foundation</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 1998 by Margaret Sterling and Robert Associates, our firm emerged from a shared vision: 
                to provide unparalleled legal counsel that seamlessly integrates with our clients' business strategies.
              </p>
              <p>
                What began as a boutique practice focused on emerging technology companies has evolved into a 
                full-service corporate law firm, representing Fortune 500 companies, private equity firms, 
                and innovative startups across diverse industries.
              </p>
              <p>
                Today, we're proud to have facilitated over $2.5 billion in transactions and protected countless 
                intellectual property portfolios, establishing ourselves as trusted advisors to business leaders worldwide.
              </p>
            </div>
            <Button className="group">
              View Our Case Studies
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          
          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "Legal excellence is not just our profession—it's our commitment to your success."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">- Margaret Sterling, Managing Partner</cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="text-center border-border/50 hover:border-primary/20 transition-colors">
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Core Values</h3>
            <p className="text-muted-foreground">
              The fundamental principles that guide our practice and define our commitment to exceptional legal service.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Distinguished Partners</h3>
            <p className="text-muted-foreground">
              Meet the accomplished legal professionals who lead Sterling & Associates with expertise, 
              integrity, and an unwavering commitment to client success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button variant="outline" className="group">
              Meet Our Full Team
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "Sterling & Associates transformed our M&A strategy with their exceptional legal insight and business acumen. 
                Their guidance was instrumental in closing our most significant acquisition to date."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  DW
                </div>
                <div className="text-left">
                  <div className="font-semibold">David Williams</div>
                  <div className="text-sm text-muted-foreground">CEO, TechVentures Corp.</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}