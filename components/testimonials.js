export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Marketing Manager",
      text: "AutoBotWA transformed how we engage with customers. Response times dropped by 80% and our team can focus on strategy instead of routine messages.",
      rating: 5,
      avatar: "SC",
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      role: "Business Owner",
      text: "The automation capabilities are incredible. We've increased our customer satisfaction scores significantly without hiring additional staff.",
      rating: 5,
      avatar: "MR",
    },
    {
      id: 3,
      name: "Emma Johnson",
      role: "Customer Success Lead",
      text: "Setting up was seamless and the support team is amazing. AutoBotWA is now essential to our daily operations.",
      rating: 5,
      avatar: "EJ",
    },
  ]

  return (
    <section className="py-20 px-4 md:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Loved by Teams Worldwide</h2>
          <p className="text-lg text-muted-foreground">See what our customers have to say about AutoBotWA</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-shadow duration-300"
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-yellow-400" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Review Text */}
              <p className="text-muted-foreground mb-8 leading-relaxed">"{testimonial.text}"</p>

              {/* Customer Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-border">
                {/* Circular Avatar */}
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-semibold text-sm">{testimonial.avatar}</span>
                </div>

                {/* Name and Role */}
                <div>
                  <h3 className="font-semibold text-foreground">{testimonial.name}</h3>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
