import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { equipment } from '@/lib/equipment'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export function generateStaticParams() {
  return equipment.map((item) => ({
    id: item.id,
  }))
}

export default function EquipmentDetailPage({ params }: { params: { id: string } }) {
  const item = equipment.find((e) => e.id === params.id)

  if (!item) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Equipment Not Found</h1>
            <Link href="/inventory" className="text-primary hover:underline">
              Back to Inventory
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const conditionLabels = {
    new: 'Like New - Unused',
    excellent: 'Excellent - Minimal Use',
    good: 'Good - Well Maintained',
    fair: 'Fair - Operational',
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Link href="/inventory" className="flex items-center gap-2 text-primary hover:underline mb-6">
            <ArrowLeft size={18} />
            Back to Inventory
          </Link>
        </div>

        {/* Equipment Detail */}
        <section className="max-w-7xl mx-auto px-4 pb-16">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Image */}
            <div>
              <div className="bg-muted border-2 border-primary aspect-square flex items-center justify-center rounded-sm mb-6">
                <p className="text-muted-foreground text-center">{item.name}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-secondary border border-border aspect-square flex items-center justify-center">
                    <p className="text-muted-foreground text-sm">Image {i}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Details */}
            <div>
              <div className="mb-6">
                <h1 className="text-4xl font-bold text-foreground mb-3">{item.name}</h1>
                <p className="text-muted-foreground text-lg mb-4">{item.description}</p>
                
                <div className="inline-block bg-green-50 px-4 py-2 rounded-sm mb-6">
                  <p className="text-green-800 font-semibold">
                    {conditionLabels[item.condition]}
                  </p>
                </div>
              </div>

              {/* Specifications */}
              <div className="bg-secondary border border-border p-6 rounded-sm mb-6">
                <h2 className="text-xl font-bold text-foreground mb-4">Specifications</h2>
                <div className="space-y-3">
                  <div className="flex justify-between border-b border-border pb-3">
                    <span className="text-muted-foreground">Category</span>
                    <span className="font-semibold text-foreground">{item.category}</span>
                  </div>
                  {item.year && (
                    <div className="flex justify-between border-b border-border pb-3">
                      <span className="text-muted-foreground">Year</span>
                      <span className="font-semibold text-foreground">{item.year}</span>
                    </div>
                  )}
                  {item.hours && (
                    <div className="flex justify-between border-b border-border pb-3">
                      <span className="text-muted-foreground">Operating Hours</span>
                      <span className="font-semibold text-foreground">{item.hours.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-b border-border pb-3">
                    <span className="text-muted-foreground">Condition</span>
                    <span className="font-semibold text-foreground">{item.condition}</span>
                  </div>
                </div>
              </div>

              {/* Price and CTA */}
              <div className="bg-primary text-white p-8 rounded-sm mb-6">
                <p className="text-gray-100 text-sm mb-2">Starting Price</p>
                <p className="text-5xl font-bold mb-6">${item.price.toLocaleString()}</p>
                <Link
                  href="/contact"
                  className="block w-full bg-white text-primary hover:bg-gray-100 font-bold py-3 px-6 text-center transition rounded-sm"
                >
                  Get a Quote
                </Link>
              </div>

              {/* Description */}
              <div className="border border-border p-6 rounded-sm">
                <h3 className="text-lg font-bold text-foreground mb-4">Additional Information</h3>
                <p className="text-muted-foreground leading-relaxed">
                  For more details about this {item.name}, delivery options, financing, or to schedule an inspection,
                  please contact our sales team. We offer competitive pricing, flexible terms, and professional delivery
                  services throughout the region.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Related Equipment */}
        <section className="bg-secondary border-y border-border py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-foreground mb-8">Related Equipment</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {equipment
                .filter((e) => e.category === item.category && e.id !== item.id)
                .slice(0, 3)
                .map((relatedItem) => (
                  <Link
                    key={relatedItem.id}
                    href={`/inventory/${relatedItem.id}`}
                    className="bg-white border border-border p-4 rounded-sm hover:shadow-lg transition"
                  >
                    <div className="bg-muted h-32 mb-4 flex items-center justify-center">
                      <p className="text-muted-foreground text-sm text-center">{relatedItem.name}</p>
                    </div>
                    <h3 className="font-bold text-foreground mb-2">{relatedItem.name}</h3>
                    <p className="text-primary font-bold text-lg">${relatedItem.price.toLocaleString()}</p>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
