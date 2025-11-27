"use client"

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800 px-4 py-12">
      <div className="max-w-7xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="flex flex-col justify-center space-y-8">
 
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight text-balance">
                AutoBotWA
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl text-balance">
                Automate your WhatsApp workflows with intelligent bots. Save time, reduce errors, and scale your
                business effortlessly.
              </p>
            </div>


            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors duration-200 text-center">
                Get Started
              </button>

              <button className="px-8 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-colors duration-200 text-center">
                Learn More
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="w-full aspect-square max-w-md bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900 dark:to-blue-800 rounded-2xl flex items-center justify-center">
              <img
                src="watsapp bot.jpg"
                alt="AutoBotWA Interface"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
