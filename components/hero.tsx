'use client'

import Link from 'next/link'

export function Hero() {
  return (
    <section
      className="relative h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{
        backgroundImage: 'url(/drill-hero.webp)',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-3xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-balance">
          Professional HDD Equipment & Solutions
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-balance">
          Quality directional drilling equipment from industry leaders Ditch Witch and Vermeer
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/inventory"
            className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-3 rounded font-bold text-lg transition"
          >
            Browse Equipment
          </Link>
          <Link
            href="/contact"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded font-bold text-lg transition"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  )
}
