import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export function WowSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.5, 3])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 90])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 0.8, 1], [0, 1, 1, 0])
  
  return (
    <section ref={containerRef} className="h-[200vh] bg-[#050505] relative">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        
        {/* The Portal / Digital Universe effect */}
        <motion.div 
          style={{ scale, rotate, opacity }}
          className="w-[50vw] h-[50vw] rounded-full border-[20px] border-white/5 flex items-center justify-center"
        >
          <div className="w-[80%] h-[80%] rounded-full border-[10px] border-blue-500/20 flex items-center justify-center">
            <div className="w-[80%] h-[80%] rounded-full bg-gradient-to-tr from-purple-600/30 to-blue-600/30 blur-2xl"></div>
          </div>
        </motion.div>

        <motion.div 
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          style={{ opacity: useTransform(scrollYProgress, [0.4, 0.5, 0.6], [0, 1, 0]) }}
        >
          <h2 className="text-7xl md:text-9xl font-bold tracking-tighter text-white mix-blend-difference">
            BEYOND
          </h2>
          <p className="text-xl tracking-[0.5em] uppercase text-white/50 mix-blend-difference mt-4">
            The Digital Frontier
          </p>
        </motion.div>

      </div>
    </section>
  )
}