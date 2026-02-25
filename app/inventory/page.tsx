'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { EquipmentCard } from '@/components/equipment-card'
import { equipment, categories } from '@/lib/equipment'
import { useState } from 'react'

export default function InventoryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('name')

  const filteredEquipment = equipment.filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  )

  const sortedEquipment = [...filteredEquipment].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'name':
      default:
        return a.name.localeCompare(b.name)
    }
  })

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* Page Header */}
        <section className="bg-foreground text-white py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-bold mb-2">Equipment Inventory</h1>
            <p className="text-gray-300">Browse our complete selection of industrial machinery</p>
          </div>
        </section>

        {/* Filters and Results */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-6">
              {/* Sidebar Filters */}
              <div className="md:col-span-1">
                <div className="bg-secondary border border-border p-6 rounded-sm">
                  <h3 className="font-bold text-foreground text-lg mb-4">Category</h3>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`block w-full text-left px-4 py-2 rounded-sm transition ${
                          selectedCategory === cat
                            ? 'bg-primary text-white font-semibold'
                            : 'bg-white text-foreground hover:bg-gray-50'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="mt-8 pt-8 border-t border-border">
                    <h3 className="font-bold text-foreground text-lg mb-4">Sort By</h3>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full px-4 py-2 border border-border bg-white text-foreground rounded-sm"
                    >
                      <option value="name">Name (A-Z)</option>
                      <option value="price-low">Price (Low to High)</option>
                      <option value="price-high">Price (High to Low)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Equipment Grid */}
              <div className="md:col-span-3">
                <div className="mb-6 flex items-center justify-between">
                  <p className="text-muted-foreground">
                    Showing {sortedEquipment.length} equipment
                    {selectedCategory !== 'All' && ` in ${selectedCategory}`}
                  </p>
                </div>

                {sortedEquipment.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sortedEquipment.map((item) => (
                      <EquipmentCard key={item.id} equipment={item} />
                    ))}
                  </div>
                ) : (
                  <div className="bg-secondary border border-border rounded-sm p-12 text-center">
                    <p className="text-muted-foreground text-lg">No equipment found in this category.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
