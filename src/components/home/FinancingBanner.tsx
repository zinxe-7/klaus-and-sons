import { Reveal } from "@/components/ui/Reveal"
import { Button } from "@/components/ui/Button"
import { ArrowRight, Landmark } from "lucide-react"

export function FinancingBanner() {
  return (
    <section className="bg-service-blue py-16 relative overflow-hidden">
      <div className="absolute inset-0 technical-texture opacity-20"></div>
      
      <Reveal className="max-w-container-max mx-auto px-4 lg:px-section-gap relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center shrink-0">
            <Landmark className="w-10 h-10 text-white" />
          </div>
          <div>
            <h2 className="font-headline-lg text-headline-md text-white mb-2">Need a New System? Ask About Financing</h2>
            <p className="text-white/80 font-body-md max-w-xl">
              We offer flexible payment options with approved credit so you can invest in your home's comfort today without breaking the bank.
            </p>
          </div>
        </div>
        
        <Button variant="outline" className="whitespace-nowrap group">
          View Financing Options <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Button>
      </Reveal>
    </section>
  )
}
