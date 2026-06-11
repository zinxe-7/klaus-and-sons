import { Reveal } from "@/components/ui/Reveal"
import { ShieldCheck } from "lucide-react"

export function TrustBar() {
  return (
    <section className="bg-white py-12 border-b border-outline-variant">
      <Reveal className="max-w-container-max mx-auto px-4 lg:px-section-gap">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center opacity-70 hover:opacity-100 transition-opacity">
          <div className="flex flex-col items-center hover:scale-110 transition-transform cursor-default">
            <span className="text-primary font-bold text-xl">BBB A+</span>
            <span className="text-[10px] uppercase tracking-tighter">Accredited</span>
          </div>
          
          <div className="flex items-center gap-2 hover:scale-110 transition-transform cursor-default">
            <ShieldCheck className="text-amber-accent w-6 h-6" />
            <span className="font-bold">Google Guaranteed</span>
          </div>
          
          <div className="text-center font-bold text-sm hover:scale-110 transition-transform cursor-default">
            NATE CERTIFIED
          </div>
          
          <div className="text-center italic font-serif hover:scale-110 transition-transform cursor-default">
            Lennox Partner
          </div>
          
          <div className="flex flex-col items-center hover:scale-110 transition-transform cursor-default">
            <span className="text-service-blue font-bold text-xl">50+ YEARS</span>
            <span className="text-[10px] uppercase tracking-tighter">Inland Empire</span>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
