"use client"

export default function Features() {
  const features = [
    {
      id: 1,
      title: "Instant Automation",
      description: "Set up WhatsApp workflows in minutes with our intuitive interface. No coding required.",
      icon: "⚡",
    },
    {
      id: 2,
      title: "24/7 Support",
      description: "Automated responses available round the clock. Keep your customers engaged anytime.",
      icon: "🕐",
    },
    {
      id: 3,
      title: "Scale Effortlessly",
      description: "Handle thousands of messages simultaneously. Grow your business without infrastructure stress.",
      icon: "📈",
    },
  ]

  return (
    <section className="py-20 px-4 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Why Choose AutoBotWA?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Powerful features designed to transform your WhatsApp communication into a growth engine
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="p-8 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:shadow-lg hover:border-primary/50 transition-all duration-300"
            >
              {/* Icon Placeholder */}
              <div className="text-5xl mb-6">{feature.icon}</div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-foreground mb-3">{feature.title}</h3>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
