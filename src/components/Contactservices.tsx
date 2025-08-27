// Contactservices Component
// Generated: 2025-08-27T13:45:42.171Z
// Template: contact-c001
// Context: Services
// Position: pages.1.sections.4

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  MessageSquare,
  Scale,
  Briefcase,
  Building2,
  Calendar
} from "lucide-react"

export default function Contactservices() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    legalMatter: "",
    message: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Legal consultation request submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const contactMethods = [
    {
      icon: Phone,
      title: "Schedule Consultation",
      description: "Speak with our legal experts",
      contact: "+1 (555) 847-3456",
      action: "Call Sterling & Associates"
    },
    {
      icon: Mail,
      title: "Legal Inquiry",
      description: "Send us your legal questions",
      contact: "counsel@sterlinglaw.com",
      action: "Send Legal Inquiry"
    },
    {
      icon: Calendar,
      title: "Emergency Legal Support",
      description: "Urgent legal matters",
      contact: "Available 24/7 for clients",
      action: "Request Emergency Support"
    }
  ]

  const offices = [
    {
      city: "New York City",
      address: "450 Park Avenue, 32nd Floor, Manhattan",
      timezone: "EST (UTC-5)",
      specialties: "Corporate Law, M&A"
    },
    {
      city: "Chicago",
      address: "233 S. Wacker Drive, Suite 4500",
      timezone: "CST (UTC-6)",
      specialties: "Business Law, IP"
    },
    {
      city: "Los Angeles",
      address: "1999 Avenue of the Stars, 27th Floor",
      timezone: "PST (UTC-8)",
      specialties: "Entertainment Law, Corporate"
    }
  ]

  const legalMatters = [
    "Corporate Law & Governance",
    "Mergers & Acquisitions",
    "Intellectual Property",
    "Contract Negotiation",
    "Business Formation",
    "Employment Law",
    "Securities & Finance",
    "Other Legal Matter"
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/20">
            <Scale className="size-3 mr-2" />
            Legal Consultation
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Discuss Your Legal
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Requirements
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Connect with Sterling & Associates' experienced legal team. We provide strategic 
            counsel for complex business matters and corporate legal challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Legal Consultation Form */}
          <Card className="border-border/50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Briefcase className="size-6 text-primary" />
                Request Legal Consultation
              </CardTitle>
              <CardDescription>
                Provide details about your legal matter and we'll connect you with the right attorney within 4 hours.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="company" className="block text-sm font-medium mb-2">
                    Company/Organization *
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    placeholder="Your company name"
                  />
                </div>

                <div>
                  <label htmlFor="legalMatter" className="block text-sm font-medium mb-2">
                    Type of Legal Matter *
                  </label>
                  <select
                    id="legalMatter"
                    name="legalMatter"
                    value={formData.legalMatter}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  >
                    <option value="">Select legal matter type</option>
                    {legalMatters.map((matter, index) => (
                      <option key={index} value={matter}>{matter}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Legal Matter Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                    placeholder="Please describe your legal matter, timeline, and any specific requirements..."
                  />
                </div>

                <div className="p-4 bg-muted/30 rounded-lg border border-border/30">
                  <p className="text-sm text-muted-foreground">
                    <strong>Confidentiality Notice:</strong> All communications are protected by attorney-client privilege 
                    and will be handled with strict confidentiality.
                  </p>
                </div>

                <Button type="submit" className="w-full text-base py-6 group bg-primary hover:bg-primary/90">
                  Request Legal Consultation
                  <Send className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Quick Contact Methods */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <MessageSquare className="size-5 text-primary" />
                Connect with Our Legal Team
              </h3>
              <div className="grid gap-4">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon
                  return (
                    <Card key={index} className="border-border/50 hover:border-primary/20 transition-colors cursor-pointer group">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <Icon className="size-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{method.title}</h4>
                            <p className="text-sm text-muted-foreground mb-2">{method.description}</p>
                            <p className="font-medium text-primary">{method.contact}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>

            {/* Office Locations */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Building2 className="size-5 text-primary" />
                Sterling & Associates Offices
              </h3>
              <div className="space-y-3">
                {offices.map((office, index) => (
                  <div key={index} className="p-4 border border-border/50 rounded-lg hover:border-primary/20 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold">{office.city}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{office.address}</p>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {office.timezone}
                      </Badge>
                    </div>
                    <div className="mt-2">
                      <Badge variant="outline" className="text-xs border-primary/20 text-primary">
                        {office.specialties}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Business Hours */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Clock className="size-5 text-primary" />
                  Office Hours & Availability
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span>8:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span>9:00 AM - 2:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="text-muted-foreground">By Appointment</span>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-primary/10 rounded-lg">
                  <p className="text-sm text-primary font-medium flex items-center gap-2">
                    <Scale className="size-4" />
                    24/7 emergency legal support for existing corporate clients
                  </p>
                </div>
                <div className="mt-3 p-3 bg-accent/10 rounded-lg">
                  <p className="text-sm text-accent font-medium">
                    Initial consultations available within 24 hours for urgent business matters
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}