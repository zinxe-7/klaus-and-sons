"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { CheckCircle2, Loader2 } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { Input } from "@/components/ui/Input"
import { Select } from "@/components/ui/Select"
import { Button } from "@/components/ui/Button"

const formSchema = z.object({
  serviceType: z.string().min(1, { message: "Please select a service type" }),
  zipCode: z.string().regex(/^\d{5}$/, { message: "Must be a valid 5-digit zip code" }),
  fullName: z.string().min(2, { message: "Name is required" }),
  phoneNumber: z.string().regex(/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/, { 
    message: "Must be a valid phone number" 
  }),
})

type FormValues = z.infer<typeof formSchema>

export function QuoteForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: "onBlur"
  })

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    console.log("Form submitted:", data)
    setIsSubmitting(false)
    setIsSuccess(true)
  }

  return (
    <section className="py-section-gap max-w-container-max mx-auto px-4 lg:px-section-gap">
      <Reveal className="bg-navy-deep rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
        <div className="flex-1 p-12 text-white">
          <h2 className="font-headline-lg text-headline-lg mb-6">Get Your Free Service Quote</h2>
          <p className="text-white/70 mb-8">
            Tell us about your project and we'll get back to you with a detailed estimate. Fast, professional, and no-obligation.
          </p>
          
          <ul className="space-y-4">
            <li className="flex items-center gap-3 hover:translate-x-2 transition-transform">
              <CheckCircle2 className="text-amber-accent w-6 h-6" />
              No Hidden Fees
            </li>
            <li className="flex items-center gap-3 hover:translate-x-2 transition-transform">
              <CheckCircle2 className="text-amber-accent w-6 h-6" />
              Flexible Financing Options
            </li>
            <li className="flex items-center gap-3 hover:translate-x-2 transition-transform">
              <CheckCircle2 className="text-amber-accent w-6 h-6" />
              Expert Advice Included
            </li>
          </ul>
        </div>
        
        <div className="flex-[1.5] bg-white p-8 lg:p-12 relative">
          {isSuccess ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-white/95 backdrop-blur-sm z-10">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-headline-md font-headline-md text-navy-deep mb-2">Request Received!</h3>
              <p className="text-on-surface-variant">
                Thank you for reaching out. One of our specialists will contact you shortly with your estimate.
              </p>
              <Button 
                variant="outline" 
                className="mt-6 border-navy-deep text-navy-deep hover:bg-navy-deep/5"
                onClick={() => setIsSuccess(false)}
              >
                Send Another Request
              </Button>
            </div>
          ) : null}

          <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-full md:col-span-1">
              <Select 
                label="Service Type"
                options={[
                  { label: "Select Service", value: "" },
                  { label: "Plumbing Repair", value: "plumbing" },
                  { label: "AC Installation", value: "ac" },
                  { label: "Heating Service", value: "heating" },
                  { label: "Maintenance Plan", value: "maintenance" }
                ]}
                {...register("serviceType")}
                error={errors.serviceType?.message}
                disabled={isSubmitting}
              />
            </div>
            
            <div className="col-span-full md:col-span-1">
              <Input 
                label="Zip Code"
                placeholder="e.g. 91763"
                {...register("zipCode")}
                error={errors.zipCode?.message}
                disabled={isSubmitting}
              />
            </div>
            
            <div className="col-span-full md:col-span-1">
              <Input 
                label="Full Name"
                placeholder="Your Name"
                {...register("fullName")}
                error={errors.fullName?.message}
                disabled={isSubmitting}
              />
            </div>
            
            <div className="col-span-full md:col-span-1">
              <Input 
                label="Phone Number"
                type="tel"
                placeholder="(000) 000-0000"
                {...register("phoneNumber")}
                error={errors.phoneNumber?.message}
                disabled={isSubmitting}
              />
            </div>
            
            <Button 
              type="submit" 
              variant="shimmer" 
              className="col-span-full mt-2 w-full uppercase tracking-widest"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  Processing...
                </>
              ) : "Get My Free Quote"}
            </Button>
          </form>
        </div>
      </Reveal>
    </section>
  )
}
