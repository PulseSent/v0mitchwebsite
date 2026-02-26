import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { EquipmentCard } from '@/components/equipment-card'
import { equipment } from '@/lib/equipment'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'

export const metadata = {
  title: 'Nebraska Equipment HDD Division - Quality Directional Drilling Equipment',
  description: 'Buy and rent quality directional drilling equipment from industry leaders Ditch Witch and Vermeer.',
}

export default function Home() {
  const featuredEquipment = equipment.slice(0, 6)

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <Hero />

      {/* Trust Section */}
      <section className="py-12 md:py-16 bg-secondary border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex gap-4">
              <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-bold text-foreground text-lg mb-2">Certified Quality</h3>
                <p className="text-foreground">All equipment inspected and certified for operational excellence.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-bold text-foreground text-lg mb-2">Expert Support</h3>
                <p className="text-foreground">Dedicated team with decades of industry experience ready to help.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-bold text-foreground text-lg mb-2">Competitive Pricing</h3>
                <p className="text-foreground">Best value for quality equipment backed by fair warranties.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Equipment */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Equipment</h2>
            <p className="text-muted-foreground text-lg">
              Explore our selection of top-quality industrial machinery and equipment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {featuredEquipment.map((item) => (
              <EquipmentCard key={item.id} equipment={item} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/inventory"
              className="inline-block bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 transition"
            >
              View All Equipment →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-12 md:py-16 mb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Find Your Equipment?</h2>
          <p className="text-lg mb-8 text-gray-100">
            Contact our sales team today for availability, pricing, and delivery options.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary hover:bg-gray-100 font-bold py-3 px-8 transition"
          >
            Contact Sales Team
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
