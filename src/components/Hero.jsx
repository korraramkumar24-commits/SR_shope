import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return <section id="home" className="hero-grid border-b border-[#e5e7eb] pt-20">
    <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-[.9fr_1.1fr] lg:px-10 lg:py-20">
      <div className="hero-reveal relative z-10"><p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[.3em] text-[#FF6B00]"><span className="h-px w-10 bg-[#FF6B00]" /> New collection / 2025</p><h1 className="font-display text-6xl leading-[.88] tracking-wide text-[#1A2A4A] sm:text-8xl lg:text-[clamp(76px,9vw,140px)]">Men's Wear <span className="text-[#FF6B00]">Collection</span></h1><p className="mt-8 max-w-md text-sm leading-7 text-[#1A2A4A]/65 sm:text-base">Premium menswear made for every version of you. Designed in Visakhapatnam, made to move with your world.</p><a href="#shop" className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#1A2A4A] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#FF6B00]">Shop Now <ArrowRight size={17} /></a></div>
      <div className="relative h-full min-h-[420px] overflow-hidden rounded-[2rem] bg-[#e5e7eb] shadow-xl"><img src="/assets/hero-photo.png" alt="Men's fashion collection" className="hero-image h-full min-h-[420px] w-full object-cover object-center" /><div className="absolute inset-0 bg-gradient-to-r from-[#f5f6f8]/20 to-transparent" /></div>
    </div>
  </section>
}
