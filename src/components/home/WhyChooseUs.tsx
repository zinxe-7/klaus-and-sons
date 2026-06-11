import { Reveal } from "@/components/ui/Reveal"
import { ShieldCheck, Clock, Wrench } from "lucide-react"

export function WhyChooseUs() {
  return (
    <section className="bg-surface-container-low py-section-gap">
      <Reveal className="max-w-container-max mx-auto px-4 lg:px-section-gap">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center p-8 bg-white rounded-xl shadow-sm card-lift group">
            <div className="w-16 h-16 bg-navy-deep text-white rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Wrench className="w-8 h-8" />
            </div>
            <h4 className="font-headline-md text-headline-md mb-4">Highly Trained Technicians</h4>
            <p className="text-on-surface-variant">
              Our team undergoes continuous education to stay at the forefront of HVAC and plumbing technology.
            </p>
          </div>
          
          <div className="text-center p-8 bg-white rounded-xl shadow-sm card-lift group">
            <div className="w-16 h-16 bg-navy-deep text-white rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Clock className="w-8 h-8" />
            </div>
            <h4 className="font-headline-md text-headline-md mb-4">On-Time & Clean</h4>
            <p className="text-on-surface-variant">
              We respect your home. We arrive on schedule and use protective covers to keep your space pristine.
            </p>
          </div>
          
          <div className="text-center p-8 bg-white rounded-xl shadow-sm card-lift group">
            <div className="w-16 h-16 bg-navy-deep text-white rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h4 className="font-headline-md text-headline-md mb-4">100% Satisfaction</h4>
            <p className="text-on-surface-variant">
              We aren't done until you're happy. Our 50-year reputation is built on standing behind our work.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
