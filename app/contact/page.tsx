import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ContactForm } from '@/components/contact-form'

export const metadata = {
  title: 'Contact Us - Nebraska Equipment',
  description: 'Get in touch with Nebraska Equipment for quotes and equipment inquiries.',
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* Page Header */}
        <section className="bg-foreground text-white py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-bold mb-2">Contact Us</h1>
            <p className="text-gray-300">Get in touch with our sales team for quotes and inquiries</p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-8">Get in Touch</h2>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="font-bold text-foreground text-lg mb-2">Phone</h3>
                    <p className="text-muted-foreground">
                      <a href="tel:+14025550123" className="text-primary hover:underline">
                        (402) 555-0123
                      </a>
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-foreground text-lg mb-2">Email</h3>
                    <p className="text-muted-foreground">
                      <a href="mailto:info@nebraskaequipment.com" className="text-primary hover:underline">
                        info@nebraskaequipment.com
                      </a>
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-foreground text-lg mb-2">Location</h3>
                    <p className="text-muted-foreground">
                      Nebraska Equipment<br />
                      Lincoln, Nebraska<br />
                      United States
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-foreground text-lg mb-2">Hours</h3>
                    <p className="text-muted-foreground">
                      Monday - Friday: 8:00 AM - 5:00 PM<br />
                      Saturday: 9:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <div className="bg-secondary border border-border p-8 rounded-sm">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Send us a Message</h3>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
