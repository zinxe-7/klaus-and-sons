import { Reveal } from "@/components/ui/Reveal"
import { Star } from "lucide-react"

export function Reviews() {
  const reviews = [
    {
      text: "Klaus & Sons saved our weekend! Our AC went out during the hottest day of July. The technician arrived within an hour, explained the issue clearly, and had it running perfectly. True professionals.",
      author: "Sarah M.",
      rating: 5,
      date: "August 2023"
    },
    {
      text: "I've used them for 15 years. They just replaced our entire plumbing system in our 1950s home. The crew was respectful, clean, and the craftsmanship is outstanding. Worth every penny.",
      author: "James T.",
      rating: 5,
      date: "October 2023"
    },
    {
      text: "Honest pricing and no high-pressure sales. They repaired my furnace instead of pushing me to buy a new one like the other company did. This is how you build trust.",
      author: "Robert L.",
      rating: 5,
      date: "December 2023"
    }
  ]

  return (
    <section className="bg-white py-section-gap border-y border-outline-variant">
      <Reveal className="max-w-container-max mx-auto px-4 lg:px-section-gap">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-xl">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-4">Loved By Our Community</h2>
            <p className="text-on-surface-variant">
              Don't just take our word for it. See what your neighbors in the Inland Empire have to say about our service.
            </p>
          </div>
          <div className="mt-6 md:mt-0 flex items-center gap-4 bg-surface-container py-3 px-6 rounded-full border border-outline-variant">
            <div className="flex text-amber-accent">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <span className="font-bold">4.9/5 Average Rating</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 card-lift">
              <div className="flex text-amber-accent mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="italic text-on-surface mb-8 text-lg font-body-md leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex justify-between items-center border-t border-outline-variant/30 pt-6">
                <span className="font-bold text-primary font-headline-md">{review.author}</span>
                <span className="text-sm text-on-surface-variant">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
