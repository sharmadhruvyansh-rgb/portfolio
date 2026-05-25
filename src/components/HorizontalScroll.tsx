import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function HorizontalScroll() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !wrapperRef.current) return

    const sections = gsap.utils.toArray('.horizontal-panel')
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true,
        scrub: 1,
        end: () => `+=${wrapperRef.current?.offsetWidth || 0}`,
      }
    })

    tl.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: "none"
    })

    return () => {
      tl.kill()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <section ref={sectionRef} className="h-screen w-full overflow-hidden bg-[#050505] relative flex items-center">
      <div className="absolute top-10 left-10 z-10 mix-blend-difference text-white/50 tracking-widest uppercase text-sm">
        Selected Showcases
      </div>
      
      <div ref={wrapperRef} className="flex h-full w-[300vw]">
        {[1, 2, 3].map((num) => (
          <div key={num} className="horizontal-panel w-[100vw] h-full flex items-center justify-center p-8 md:p-24 relative">
            <div className="w-full h-full rounded-3xl overflow-hidden relative group cursor-pointer">
              <div className={`absolute inset-0 bg-gradient-to-br from-blue-900/40 to-purple-900/40 opacity-50 mix-blend-overlay z-10 transition-opacity duration-700 group-hover:opacity-0`} />
              <img 
                src={`https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop&sig=${num}`} 
                className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-105"
                alt="" 
              />
              <div className="absolute bottom-10 left-10 z-20">
                <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">
                  Concept 0{num}
                </h2>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}