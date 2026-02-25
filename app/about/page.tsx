import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'

export const metadata = {
  title: 'About Nebraska Equipment - Your Industrial Machinery Partner',
  description: 'Learn about Nebraska Equipment and our commitment to quality industrial machinery and customer service.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* Page Header */}
        <section className="bg-foreground text-white py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-bold mb-2">About Nebraska Equipment</h1>
            <p className="text-gray-300">Your trusted partner in industrial machinery since 1995</p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                  Founded in 1995, Nebraska Equipment has been a trusted source for quality industrial machinery
                  and equipment across the Great Plains. What started as a small operation has grown into one of
                  the region's leading suppliers of heavy equipment.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                  Our commitment to excellence, customer service, and fair pricing has earned us the loyalty of
                  contractors, mining operations, and construction companies throughout Nebraska and the surrounding states.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  We believe in building long-term relationships with our customers by providing quality equipment,
                  expert advice, and reliable support.
                </p>
              </div>
              <div className="bg-muted border-2 border-primary h-96 flex items-center justify-center">
                <p className="text-muted-foreground">Company History Display</p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-secondary border-b border-t border-border py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Core Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="border border-border bg-white p-8 rounded-sm">
                <h3 className="text-xl font-bold text-foreground mb-4">Quality First</h3>
                <p className="text-muted-foreground">
                  Every piece of equipment is thoroughly inspected and maintained to the highest standards before sale or rental.
                </p>
              </div>
              <div className="border border-border bg-white p-8 rounded-sm">
                <h3 className="text-xl font-bold text-foreground mb-4">Customer Success</h3>
                <p className="text-muted-foreground">
                  Your success is our success. We go beyond transactions to become true partners in your operations.
                </p>
              </div>
              <div className="border border-border bg-white p-8 rounded-sm">
                <h3 className="text-xl font-bold text-foreground mb-4">Integrity & Trust</h3>
                <p className="text-muted-foreground">
                  Fair pricing, transparent communication, and honest dealing are the foundation of our business.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Team</h2>
            <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
              With over 200 years of combined experience in industrial equipment, our team is equipped to help you
              find the right machinery for any project.
            </p>
            <div className="grid md:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-secondary border border-border p-6 rounded-sm text-center">
                  <div className="bg-muted h-40 mb-4 flex items-center justify-center">
                    <p className="text-muted-foreground">Team Member {i}</p>
                  </div>
                  <h3 className="font-bold text-foreground text-lg mb-1">Professional Name</h3>
                  <p className="text-muted-foreground text-sm">Role & Specialty</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-foreground text-white py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-4xl font-bold mb-2">29+</p>
                <p className="text-gray-300">Years in Business</p>
              </div>
              <div>
                <p className="text-4xl font-bold mb-2">500+</p>
                <p className="text-gray-300">Satisfied Customers</p>
              </div>
              <div>
                <p className="text-4xl font-bold mb-2">200+</p>
                <p className="text-gray-300">Equipment Inventory</p>
              </div>
              <div>
                <p className="text-4xl font-bold mb-2">50K+</p>
                <p className="text-gray-300">Operating Hours Experience</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-6">Ready to Work With Us?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Contact our team to learn how we can support your equipment needs.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 transition"
            >
              Get in Touch
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
