import { motion } from 'framer-motion'
import { useRef, useState } from 'react'

export function SkillsSection() {
  const skills = [
    "UI/UX Design", "GSAP Animation", "Framer Motion", "Three.js", 
    "Scroll Storytelling", "AI Workflow Systems", "Motion Design", 
    "Branding", "Creative Development", "Interactive Experiences"
  ]

  return (
    <section className="relative py-32 px-4 md:px-16 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tighter mb-4"
          >
            Capabilities
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/40 uppercase tracking-widest text-sm"
          >
            Futuristic Skillset
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={skill} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillCard({ skill, index }: { skill: string, index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      className="group relative p-8 rounded-2xl bg-white/[0.02] border border-white/5 overflow-hidden transition-colors hover:bg-white/[0.04]"
    >
      {/* Magnetic glow effect following cursor */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.06), transparent 40%)`
        }}
      />
      
      {/* Border glow */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(200px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59, 130, 246, 0.3), transparent 40%)`,
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          padding: "1px"
        }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <h3 className="text-lg font-light tracking-wide text-white/80 group-hover:text-white transition-colors">
          {skill}
        </h3>
        <span className="text-white/20 font-mono text-sm group-hover:text-blue-400 transition-colors">
          {(index + 1).toString().padStart(2, '0')}
        </span>
      </div>
    </motion.div>
  )
}
