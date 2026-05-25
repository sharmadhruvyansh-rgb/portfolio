import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import type { MouseEvent as ReactMouseEvent } from 'react'

export function HeroSection({ mousePosition }: { mousePosition: { x: number, y: number } }) {
  return (
    <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 overflow-hidden">
      {/* Background glowing effects */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 opacity-40 mix-blend-screen transition-transform duration-1000 ease-out"
        style={{
          background: `radial-gradient(circle 800px at ${mousePosition.x}px ${mousePosition.y}px, rgba(29, 78, 216, 0.15), transparent 40%)`
        }}
      />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>

      <InteractiveGlassCard />

      <div className="mt-16 md:mt-24 text-center max-w-4xl mx-auto z-10 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">
            Dhruvyansh Sharma
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
        >
          <p className="text-lg md:text-xl text-white/60 font-light tracking-wide mb-8 uppercase">
            Creative Developer <span className="mx-2 opacity-30">•</span> AI Designer <span className="mx-2 opacity-30">•</span> Motion Experience Builder
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
        >
          <p className="text-base md:text-lg text-white/40 max-w-2xl mx-auto font-light leading-relaxed mb-12">
            I create immersive digital experiences blending design, motion, storytelling, and AI.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 pointer-events-auto"
        >
          <button className="group relative px-8 py-4 bg-white text-black rounded-full text-sm font-medium tracking-wide overflow-hidden transition-all hover:scale-105">
            <span className="relative z-10 flex items-center gap-2">
              Explore Experience
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          <button className="group px-8 py-4 rounded-full text-sm font-medium tracking-wide text-white/70 hover:text-white transition-colors relative overflow-hidden">
            <span className="relative z-10">View Work</span>
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-full"></div>
            <div className="absolute inset-0 border border-white/10 rounded-full"></div>
          </button>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
      >
        <span className="text-xs uppercase tracking-widest font-light">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  )
}

function InteractiveGlassCard() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    mouseX.set(e.clientX - centerX)
    mouseY.set(e.clientY - centerY)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const springConfig = { damping: 20, stiffness: 150 }
  const rotateX = useSpring(useTransform(mouseY, [-200, 200], [15, -15]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-200, 200], [-15, 15]), springConfig)

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-auto z-0 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-72 h-72 md:w-[500px] md:h-[500px]"
        style={{ perspective: 1000 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          className="w-full h-full relative"
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        >
          <div className="absolute inset-0 rounded-full md:rounded-[4rem] bg-gradient-to-tr from-blue-900/20 via-transparent to-white/5 backdrop-blur-md border border-white/5 shadow-[0_0_120px_rgba(29,78,216,0.15)] transition-all" style={{ transform: "translateZ(0px)" }}>
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent rounded-full md:rounded-[4rem]" />
          </div>
          
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/30 rounded-full blur-3xl mix-blend-screen" style={{ transform: "translateZ(50px)" }} />
          <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl mix-blend-screen" style={{ transform: "translateZ(80px)" }} />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] rounded-full md:rounded-[4rem] opacity-30" style={{ transform: "translateZ(20px)" }} />
        </motion.div>
      </motion.div>
    </div>
  )
}