import { Reveal } from "@/components/ui/Reveal"
import { ArrowRight, Droplets, Home, Thermometer, Flame } from "lucide-react"

export function ServicesGrid() {
  const services = [
    {
      title: "Residential Plumbing",
      description: "Drain cleaning, pipe repair, and fixture installations by experts.",
      icon: <Droplets className="w-10 h-10 text-service-blue mb-4 transition-transform group-hover:rotate-12" />,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQ3WKNqucGO9NhU4THjOuB9eUfXepWfPBrWV0iuHOpc7tIthPaf2VfY2YPcv8XlB_dFfaFQiq3-i2C3G27v3v5YNlTbrhlAYX7fZveE8WwQsBIZQIDv6gtDiqG5t473EHrxJMOsrqFSbGLgRpY00EbONcquE6OWy_pnL06E-Qq80TXLxobX0wNICra0LPT2ombn3LhDU-Y71litJJps4iVziGw-VgJFOmQi39_wtVgWSaWzRFoeFmvmXUGsS9vKt_oUaf-0eVOTDw",
      dark: false,
    },
    {
      title: "Emergency Plumbing",
      description: "Available 24/7 for leaks, bursts, and backups when you need us most.",
      icon: <Home className="w-10 h-10 text-amber-accent mb-4 transition-transform group-hover:scale-110" />,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBiBrk34KB3gDyekOuC4YTqtCMadABY3LP0pFfWJxIi1WEDSHp8Hu8QwQRPH6eS7Wz73nby9DN5Fol4SFqZIm3899qlmS9CQWhK1WuL0Teg0TMzEbc-lwcqTDZzBEWrDd5etrvRVNxha_6HHt-Lvb_ruVtF38sFnW3pzCJ-bhPE_MkKXCUojQoVBveNjXE-gJpMMMC3lekdLLF-FO7MG4kBdZZWtRge1KpxK9qkOM2eS5v8W2-U_jrF_QJYqqUrYpFCm1T3-1XVR2w",
      dark: true,
      linkText: "Get Help Now",
    },
    {
      title: "Air Conditioning",
      description: "High-efficiency cooling systems, repair, and annual tune-ups.",
      icon: <Thermometer className="w-10 h-10 text-service-blue mb-4 transition-transform group-hover:rotate-180" />,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCj0ypI-GY0Z31P7I2d8OXsTKVCvxUW4sSqCTZz1QFZ8Ic3RcVfj4CtIXJ2Yi_hmBjLXHYKdpTDYnnEKtuhEzGXyBSsp00vBEW5Xbo6h0KeqbJm_wTnFJLnK6_QFtZmYMa-WzJjNz-t5hZwAQxh8fCkppTEYLYv6ln9Mc4LEnjQ1iewZhUwR43Y3CTDQU7Xp3mRTh3Fd98WaOTIZkxbpW_ODlvCzBB-BP2aNVHBtdq2QEtm5HLOhYkyZLK2kvD-QLwSO0f97SYHYw",
      dark: false,
    },
    {
      title: "Heating Systems",
      description: "Furnace installation, heat pump service, and safety inspections.",
      icon: <Flame className="w-10 h-10 text-service-blue mb-4 transition-transform group-hover:scale-110" />,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCknVeObz8bwaZdG9m5Vuk1GA5MHgU3434wnzxSbLH4-TGhZtAAS9_J5WKOfe9nzQhooXjfjpBjXvKXsF4qZ-8i_SUHTTJSk46ihAf-gZJOjQBl9GXfHdaUZI9kTvBQ5xngAQGoy49GatpakxPZ8gxwNpmshBlOtTDRP4tt2CDUM6rPNn0-JpunM0atKSjzqvOWLSIbCmL-F0QXGlOQD5WwSkJ-ugc1gFqT_Ytf1_GdkDXH7rs3RKAb_n4gkkEegVDLT69o4fW74Fg",
      dark: false,
    }
  ]

  return (
    <section className="py-section-gap max-w-container-max mx-auto px-4 lg:px-section-gap">
      <Reveal>
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-4">Complete Home Comfort Solutions</h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto">
            From leaky pipes to full HVAC installations, our master technicians handle it all with precision and care.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {services.map((service, idx) => (
            <div 
              key={idx}
              className={`rounded-lg p-component-padding shadow-sm hover:shadow-lg transition-all group card-lift ${
                service.dark 
                  ? "bg-navy-deep text-white" 
                  : "bg-white border border-outline-variant"
              }`}
            >
              <div className="h-48 rounded overflow-hidden mb-6">
                <img 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src={service.image} 
                />
              </div>
              
              {service.icon}
              
              <h3 className="font-headline-md text-headline-md mb-2">{service.title}</h3>
              <p className={service.dark ? "text-white/70 mb-6" : "text-on-surface-variant mb-6"}>
                {service.description}
              </p>
              
              <a 
                href="#" 
                className={`font-bold flex items-center gap-2 hover:gap-4 transition-all ${
                  service.dark ? "text-amber-accent" : "text-primary"
                }`}
              >
                {service.linkText || "Learn More"} <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
