// Abouthomepage Component
// Generated: 2025-08-27T13:45:42.171Z
// Template: about-c001
// Context: Homepage
// Position: pages.0.sections.3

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

export default function Abouthomepage() {
  const values = [
    {
      icon: Scale,
      title: "Unwavering Integrity",
      description: "We uphold the highest ethical standards in all our legal practices, ensuring transparent and honest counsel for every client."
    },
    {
      icon: Shield,
      title: "Client Protection",
      description: "Your interests are our priority. We provide robust legal strategies designed to protect and advance your business objectives."
    },
    {
      icon: Briefcase,
      title: "Strategic Excellence",
      description: "We deliver sophisticated legal solutions tailored to complex corporate challenges, from startups to Fortune 500 companies."
    },
    {
      icon: Globe,
      title: "Global Perspective",
      description: "Our international expertise helps clients navigate cross-border transactions and global regulatory environments with confidence."
    }
  ]

  const stats = [
    { value: "1985", label: "Established", icon: Award },
    { value: "500+", label: "Corporate Clients", icon: Users },
    { value: "98%", label: "Success Rate", icon: TrendingUp },
    { value: "$50B+", label: "Deals Closed", icon: Globe }
  ]

  const team = [
    {
      name: "Margaret Sterling",
      role: "Managing Partner",
      image: "MS",
      bio: "Harvard Law graduate with 25+ years in corporate law and M&A transactions."
    },
    {
      name: "Robert Associates",
      role: "Senior Partner", 
      image: "RA",
      bio: "Former SEC attorney specializing in securities law and regulatory compliance."
    },
    {
      name: "Victoria Chen",
      role: "IP Practice Lead",
      image: "VC",
      bio: "Patent attorney with extensive experience in technology and pharmaceutical IP."
    },
    {
      name: "James Morrison",
      role: "Corporate Counsel",
      image: "JM",
      bio: "Expert in international business law and cross-border transactions."
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            About Sterling & Associates
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Trusted Legal Counsel for
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Corporate Excellence
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            For nearly four decades, Sterling & Associates has been the premier choice for corporations, 
            executives, and entrepreneurs seeking sophisticated legal representation and strategic counsel.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Legacy</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 1985 by Margaret Sterling, our firm was built on the principle that exceptional 
                legal counsel should combine deep expertise with unwavering commitment to client success.
              </p>
              <p>
                From our early days representing emerging technology companies to today's complex 
                international mergers and acquisitions, we've consistently delivered results that 
                exceed expectations and protect our clients' most valuable interests.
              </p>
              <p>
                Today, we're proud to serve as trusted advisors to over 500 corporate clients worldwide, 
                having successfully closed over $50 billion in transactions and protected countless 
                intellectual property portfolios.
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
                      "Excellence in legal counsel means anticipating challenges before they arise and crafting solutions that drive success."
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
              The fundamental principles that guide our legal practice and define our commitment to excellence.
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
            <h3 className="text-3xl font-bold mb-4">Our Legal Team</h3>
            <p className="text-muted-foreground">
              Distinguished attorneys with decades of experience in corporate law, mergers & acquisitions, and intellectual property.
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
              Meet All Our Attorneys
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
                "Sterling & Associates guided us through our most complex acquisition with exceptional expertise and attention to detail. 
                Their strategic counsel was invaluable in closing a $2.3 billion transaction successfully."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  DT
                </div>
                <div className="text-left">
                  <div className="font-semibold">David Thompson</div>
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