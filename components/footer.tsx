import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-foreground text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Nebraska Equipment</h3>
            <p className="text-sm text-gray-300">Your trusted source for quality industrial machinery and equipment.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/" className="hover:text-white transition">Home</Link></li>
              <li><Link href="/inventory" className="hover:text-white transition">Inventory</Link></li>
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
              <li><a href="#" className="hover:text-white transition">Equipment Rental</a></li>
              <li><a href="#" className="hover:text-white transition">Service & Repair</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p className="text-sm text-gray-300 mb-2">📞 (402) 555-0123</p>
            <p className="text-sm text-gray-300">📧 info@nebraskaequipment.com</p>
            <p className="text-sm text-gray-300 mt-2">Lincoln, Nebraska</p>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 Nebraska Equipment. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
