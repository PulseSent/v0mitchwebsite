'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="border-b border-border bg-white">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span>📞 (402) 555-0123 • Nebraska Equipment - HDD Division</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.png" alt="Nebraska Equipment HDD Division" width={60} height={60} className="h-16 w-auto" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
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
