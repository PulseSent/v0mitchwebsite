'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="border-b-4 border-accent bg-white sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-3 px-4 text-sm font-medium">
        <div className="max-w-7xl mx-auto flex justify-center items-center">
          <span>📞 (402) 555-0123 • Nebraska Equipment - HDD Division</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between md:justify-center md:gap-12">
        <Link href="/" className="flex items-center">
          <Image src="/logo.png" alt="Nebraska Equipment HDD Division" width={70} height={70} className="h-20 w-auto hover:scale-105 transition-transform" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <Link href="/" className="text-foreground font-medium hover:text-primary transition">
            Home
          </Link>
          <Link href="/inventory" className="text-foreground font-medium hover:text-primary transition">
            Inventory
          </Link>
          <Link href="/about" className="text-foreground font-medium hover:text-primary transition">
            About
          </Link>
          <Link href="/contact" className="text-foreground font-medium hover:text-primary transition">
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-white">
          <div className="px-4 py-4 flex flex-col gap-4">
            <Link href="/" className="text-foreground font-medium hover:text-primary transition">
              Home
            </Link>
            <Link href="/inventory" className="text-foreground font-medium hover:text-primary transition">
              Inventory
            </Link>
            <Link href="/about" className="text-foreground font-medium hover:text-primary transition">
              About
            </Link>
            <Link href="/contact" className="text-foreground font-medium hover:text-primary transition">
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
