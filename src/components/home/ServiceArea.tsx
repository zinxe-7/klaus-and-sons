import { Reveal } from "@/components/ui/Reveal"
import { MapPin } from "lucide-react"

export function ServiceArea() {
  const cities = ["Upland", "Claremont", "Montclair", "Ontario", "Rancho Cucamonga", "San Dimas", "Glendora", "Chino", "La Verne", "Pomona", "Chino Hills", "Fontana"]
  
  return (
    <section className="bg-surface-dim py-section-gap">
      <Reveal className="max-w-container-max mx-auto px-4 lg:px-section-gap text-center">
        <MapPin className="w-12 h-12 text-service-blue mx-auto mb-6 pulse-icon" />
        <h2 className="font-headline-lg text-headline-lg text-primary mb-6">Proudly Serving The Inland Empire</h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto mb-12">
          From our headquarters in Montclair, our fleet is ready to dispatch to your home quickly. 
          We cover a wide service area to ensure you get the help you need, when you need it.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4">
          {cities.map((city, idx) => (
            <span 
              key={idx}
              className="bg-white border border-outline-variant px-6 py-3 rounded-full font-label-md text-primary shadow-sm hover:scale-105 transition-transform hover:shadow-md cursor-default hover:border-service-blue"
            >
              {city}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
