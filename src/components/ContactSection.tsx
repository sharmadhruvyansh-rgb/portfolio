import { motion } from 'framer-motion'

export function ContactSection() {
  return (
    <section className="relative py-32 px-4 md:px-16 bg-[#050505] min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none mix-blend-screen"></div>
      
      <div className="max-w-3xl w-full relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="p-8 md:p-16 rounded-[3rem] bg-white/[0.02] border border-white/10 backdrop-blur-3xl shadow-2xl relative overflow-hidden"
        >
          {/* subtle moving gradient inside card */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50"></div>
          
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 relative z-10">
            Let's Build Something <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Extraordinary.</span>
          </h2>
          
          <p className="text-white/50 mb-12 relative z-10 font-light">
            Ready to push the boundaries of the digital world?
          </p>

          <form className="flex flex-col gap-6 relative z-10 max-w-md mx-auto">
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-black/50 border border-white/10 rounded-full px-6 py-4 text-white placeholder-white/30 focus:outline-none focus:border-blue-500/50 transition-colors"
              />
              <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-md -z-10 opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
            </div>
            
            <button type="button" className="group relative w-full bg-white text-black font-medium tracking-wide rounded-full px-6 py-4 overflow-hidden">
              <span className="relative z-10 flex items-center justify-center gap-2">
                Initiate Connection
              </span>
              <div className="absolute inset-0 bg-blue-100 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}