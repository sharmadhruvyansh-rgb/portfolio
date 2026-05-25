import { motion } from 'framer-motion'

export function Testimonials() {
  const reviews = [
    { name: "Elena R.", role: "Founder, Architecture Studio", text: "Dhruvyansh didn't just build a website, he built a digital world. The immersive scroll and lighting effects transformed our brand." },
    { name: "Mark T.", role: "CEO, AI Startup", text: "The perfect blend of futuristic design and deep tech. Our new interface feels like it's from 2030." }
  ]

  return (
    <section className="py-32 px-4 md:px-16 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/10 to-transparent mix-blend-overlay pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-16 text-center">
          Social Proof
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="p-10 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-xl relative group hover:bg-white/[0.05] transition-colors"
            >
              <div className="absolute top-10 right-10 text-6xl text-white/10 font-serif leading-none group-hover:text-blue-500/20 transition-colors">"</div>
              <p className="text-lg md:text-xl font-light leading-relaxed text-white/70 mb-8 relative z-10">
                {review.text}
              </p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-500/50 to-purple-500/50 flex items-center justify-center font-bold text-white shadow-inner">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-medium text-white/90">{review.name}</h4>
                  <p className="text-sm text-white/40">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}