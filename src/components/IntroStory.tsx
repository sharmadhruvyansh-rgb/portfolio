import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export function IntroStory() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const words = [
    "Design.",
    "Motion.",
    "Immersion.",
    "Future."
  ]

  return (
    <section ref={containerRef} className="h-[400vh] relative bg-[#050505]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {words.map((word, i) => {
          // Calculate when each word should appear and disappear based on scroll progress
          const start = i * 0.25
          const end = (i + 1) * 0.25
          
          // Easing for opacity
          const opacity = useTransform(
            scrollYProgress,
            [start, start + 0.05, end - 0.05, end],
            [0, 1, 1, 0]
          )
          
          // Easing for scale (starts large, scales down slightly)
          const scale = useTransform(
            scrollYProgress,
            [start, end],
            [1.5, 1]
          )

          // Blur effect
          const filter = useTransform(
            scrollYProgress,
            [start, start + 0.1, end - 0.1, end],
            ["blur(20px)", "blur(0px)", "blur(0px)", "blur(20px)"]
          )
          
          const y = useTransform(
            scrollYProgress,
            [start, end],
            [50, -50]
          )

          return (
            <motion.div
              key={word}
              className="absolute text-7xl md:text-9xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 mix-blend-plus-lighter"
              style={{ opacity, scale, filter, y }}
            >
              {word}
            </motion.div>
          )
        })}
        
        {/* Ambient background that pulses */}
        <motion.div 
          className="absolute inset-0 bg-blue-900/10 blur-[150px] rounded-full"
          style={{
            scale: useTransform(scrollYProgress, [0, 1], [0.5, 2]),
            opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.5, 0])
          }}
        />
      </div>
    </section>
  )
}