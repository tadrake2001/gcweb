import Link from "next/link"
import Image from "next/image"

const footerLinks = {
  products: [
    { name: "Tất cả sản phẩm", href: "/products" },
    { name: "Bàn di chuột", href: "/products?category=mouse-pad" },
    { name: "Sweatbag", href: "/sweatbag" },
  ],
  support: [
    { name: "support@godchosen.store", href: "mailto:contact@godchosen.store" },
  ],
  contact: [
    { name: "contact@godchosen.store", href: "mailto:contact@godchosen.store" },
    { name: "0586666388", href: "tel:+840586666388" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/gc1.png"
                alt="GC Logo"
                width={120}
                height={40}
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Godchosen Gaming Gear for competitive gamers.
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Tất cả sản phẩm</h3>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-red-600 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-red-600 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              {footerLinks.contact.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-red-600 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex justify-center">
            <p className="text-sm text-gray-400">© {new Date().getFullYear()} GODCHOSEN. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
