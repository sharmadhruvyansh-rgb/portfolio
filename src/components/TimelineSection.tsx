import { motion } from 'framer-motion'

export function TimelineSection() {
  const milestones = [
    { year: "2024", title: "Future Vision", desc: "Building immersive AI web experiences" },
    { year: "2023", title: "Creative Developer", desc: "Mastered WebGL & Advanced Motion" },
    { year: "2022", title: "Motion Designer", desc: "Fluid animations & storytelling" },
    { year: "2021", title: "UI/UX Origins", desc: "Began the digital journey" },
  ]

  return (
    <section className="relative py-32 px-4 md:px-16 bg-[#050505]">
      <div className="max-w-4xl mx-auto relative">
        {/* Glowing timeline line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-blue-500/50 to-transparent -translate-x-1/2"></div>
        
        {milestones.map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className={`relative flex flex-col md:flex-row items-start md:items-center justify-between mb-24 ${
              i % 2 === 0 ? 'md:flex-row-reverse' : ''
            }`}
          >
            {/* Timeline dot */}
            <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-[#050505] border border-blue-500 -translate-x-1/2 mt-1 md:mt-0 shadow-[0_0_15px_rgba(59,130,246,0.5)] z-10"></div>
            
            <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
              <span className="text-blue-400 font-mono text-sm tracking-widest">{item.year}</span>
              <h3 className="text-2xl md:text-3xl font-light mt-2 mb-4">{item.title}</h3>
              <p className="text-white/40 font-light leading-relaxed">{item.desc}</p>
            </div>
            
            <div className="hidden md:block w-[45%]"></div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}