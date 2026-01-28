import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1E3A5F] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-[#722F37] font-bold text-lg">B</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight">Brands of Britain</span>
                <span className="text-xs text-gray-300">Since 2000</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm max-w-xs">
              Your trusted US market entry partner for premium British food & beverage brands.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Navigation</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/for-brands" className="text-gray-300 hover:text-white transition-colors">
                  For UK Brands
                </Link>
              </li>
              <li>
                <Link href="/for-retailers" className="text-gray-300 hover:text-white transition-colors">
                  For Retailers
                </Link>
              </li>
              <li>
                <Link href="/our-brands" className="text-gray-300 hover:text-white transition-colors">
                  Our Brands
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Brands */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Our Brands</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/yorkshire-tea" className="text-gray-300 hover:text-white transition-colors">
                  Yorkshire Tea
                </Link>
              </li>
              <li>
                <Link href="/taylors-of-harrogate" className="text-gray-300 hover:text-white transition-colors">
                  Taylors of Harrogate
                </Link>
              </li>
              <li>
                <Link href="/tiptree" className="text-gray-300 hover:text-white transition-colors">
                  Tiptree
                </Link>
              </li>
              <li>
                <Link href="/burtons-biscuit-co" className="text-gray-300 hover:text-white transition-colors">
                  Burton&apos;s Biscuit Co
                </Link>
              </li>
              <li>
                <Link href="/tunnocks" className="text-gray-300 hover:text-white transition-colors">
                  Tunnock&apos;s
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                San Ramon, California
              </li>
              <li>
                <a href="tel:+19258069400" className="flex items-center gap-2 hover:text-white transition-colors">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +1 (925) 806-9400
                </a>
              </li>
              <li>
                <a href="mailto:info@brandsofbritain.com" className="flex items-center gap-2 hover:text-white transition-colors">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  info@brandsofbritain.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-600 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Brands of Britain, LLC. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
