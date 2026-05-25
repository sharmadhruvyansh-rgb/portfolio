import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100])
  const y2 = useTransform(scrollYProgress, [0, 1], [200, -200])

  return (
    <section ref={containerRef} className="relative min-h-screen py-32 px-4 md:px-16 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Typography */}
        <div className="relative z-10 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-sm tracking-[0.3em] uppercase text-white/40 mb-8">About Me</h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight mb-8">
              A cinematic web designer &<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">AI-enhanced creator.</span>
            </h3>
            
            <div className="space-y-6 text-lg text-white/50 font-light max-w-lg">
              <p>
                I am a futuristic digital artist and motion-focused creative technologist. I believe the web should be an emotional experience, not just a place for information.
              </p>
              <p>
                By blending high-end architecture principles with sci-fi interfaces and Apple-level storytelling, I build digital worlds that leave lasting impressions.
              </p>
            </div>

            <button className="mt-12 group flex items-center gap-4 text-sm uppercase tracking-widest text-white/70 hover:text-white transition-colors">
              <span className="w-12 h-[1px] bg-white/30 group-hover:bg-white group-hover:w-20 transition-all duration-300"></span>
              Read Full Story
            </button>
          </motion.div>
        </div>

        {/* Right Side: Layered Image Composition */}
        <div className="relative h-[600px] w-full hidden md:block">
          {/* Back layer */}
          <motion.div 
            style={{ y: y1 }}
            className="absolute top-10 right-10 w-3/4 h-3/4 bg-blue-900/20 rounded-2xl border border-white/5 backdrop-blur-sm overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 mix-blend-overlay"></div>
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity grayscale"></div>
          </motion.div>
          
          {/* Front layer */}
          <motion.div 
            style={{ y: y2 }}
            className="absolute bottom-10 left-0 w-2/3 h-2/3 bg-black/40 rounded-2xl border border-white/10 backdrop-blur-md overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2064&auto=format&fit=crop')] bg-cover bg-center opacity-60 mix-blend-luminosity"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
          </motion.div>

          {/* Floating abstract element */}
          <motion.div 
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white/5 border border-white/20 rounded-full backdrop-blur-xl flex items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.1)]"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 blur-xl opacity-50"></div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}