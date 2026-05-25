export function Footer() {
  return (
    <footer className="bg-[#050505] pt-20 pb-10 px-4 md:px-16 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold tracking-tighter mb-2">DS.</h2>
          <p className="text-white/40 text-sm font-light">
            Designing the future of immersive digital experiences.
          </p>
        </div>
        
        <div className="flex gap-8 text-sm uppercase tracking-widest text-white/50">
          <a href="#" className="hover:text-white transition-colors relative group">
            Twitter
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-blue-500 group-hover:w-full transition-all"></span>
          </a>
          <a href="#" className="hover:text-white transition-colors relative group">
            LinkedIn
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-blue-500 group-hover:w-full transition-all"></span>
          </a>
          <a href="#" className="hover:text-white transition-colors relative group">
            Instagram
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-blue-500 group-hover:w-full transition-all"></span>
          </a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-white/30 font-mono">
        <p>© 2024 Dhruvyansh Sharma. All rights reserved.</p>
        <p className="mt-2 md:mt-0">System Version 2.0.4</p>
      </div>
    </footer>
  )
}
