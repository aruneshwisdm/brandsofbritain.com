import Button from "@/components/Button";
import Card from "@/components/Card";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For US Retailers | Premium British Products | Brands of Britain",
  description: "Source premium British food & beverage products for your retail shelves. Yorkshire Tea, Tiptree, Tunnock's and more from a trusted US distributor.",
};

const categories = [
  { name: "Tea & Coffee", brands: ["Yorkshire Tea", "Taylors of Harrogate"], color: "#722F37" },
  { name: "Preserves & Spreads", brands: ["Tiptree"], color: "#1E3A5F" },
  { name: "Biscuits & Confectionery", brands: ["Burton's Biscuit Co", "Tunnock's"], color: "#CFB53B" },
  { name: "Beverages", brands: ["Citrus House"], color: "#2D7A4F" },
];

const benefits = [
  "Exclusive US importer for Yorkshire Tea & Taylors of Harrogate",
  "Dual-coast warehousing for fast nationwide delivery",
  "Competitive wholesale pricing",
  "Marketing support and point-of-sale materials",
  "Dedicated account management",
  "24+ years of reliability",
];

export default function ForRetailersPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#722F37] min-h-[70vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-[#722F37] to-[#4A1F24]" />
        <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
            For US Retail Buyers
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 max-w-4xl mx-auto">
            Premium British Products for Your Shelves
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
            Source authentic British food & beverage products from a trusted, reliable distributor. Heritage brands your customers will love.
          </p>
          <Button href="#catalog-form" variant="primary" size="lg" className="bg-white text-[#722F37] hover:bg-gray-100">
            Request Product Catalog
          </Button>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-4">
              Why British Products?
            </h2>
            <p className="text-lg text-[#5A5A5A]">
              Growing consumer demand for authentic, premium imports
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center p-8">
              <div className="text-5xl font-bold text-[#722F37] mb-2">42%</div>
              <div className="text-[#5A5A5A]">Growth in specialty food imports</div>
            </Card>
            <Card className="text-center p-8">
              <div className="text-5xl font-bold text-[#722F37] mb-2">#1</div>
              <div className="text-[#5A5A5A]">British tea preference among tea enthusiasts</div>
            </Card>
            <Card className="text-center p-8">
              <div className="text-5xl font-bold text-[#722F37] mb-2">87%</div>
              <div className="text-[#5A5A5A]">Consumer trust in heritage brands</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-[#FAFAF8] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-4">
              Our Product Categories
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Card key={index} className="p-6 text-center">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white"
                  style={{ backgroundColor: category.color }}
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-[#2D2D2D] mb-3">{category.name}</h3>
                <div className="space-y-1">
                  {category.brands.map((brand, i) => (
                    <div key={i} className="text-sm text-[#5A5A5A]">{brand}</div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button href="/our-brands" variant="secondary">
              View Full Portfolio
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-4">
              Easy Ordering Process
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#722F37] rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                1
              </div>
              <h3 className="text-xl font-semibold text-[#2D2D2D] mb-2">Request Catalog</h3>
              <p className="text-[#5A5A5A]">Get our complete product catalog with pricing.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#722F37] rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                2
              </div>
              <h3 className="text-xl font-semibold text-[#2D2D2D] mb-2">Place Order</h3>
              <p className="text-[#5A5A5A]">Minimum orders start at $500 for new accounts.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#722F37] rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                3
              </div>
              <h3 className="text-xl font-semibold text-[#2D2D2D] mb-2">Fast Delivery</h3>
              <p className="text-[#5A5A5A]">Ships from CA or NJ warehouse within 48 hours.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-[#1E3A5F] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why Order From Us
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-4 text-white">
                <div className="w-6 h-6 bg-[#CFB53B] rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-[#1E3A5F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catalog Form */}
      <section id="catalog-form" className="bg-[#FAFAF8] py-24">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-4">
              Request Product Catalog
            </h2>
            <p className="text-lg text-[#5A5A5A]">
              Get our complete product catalog with wholesale pricing.
            </p>
          </div>
          <Card className="p-8" hover={false}>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#2D2D2D] mb-2">
                    Your Name <span className="text-[#C53030]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-4 py-3 border border-[#E5E5E3] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#2D2D2D] mb-2">
                    Email Address <span className="text-[#C53030]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-4 py-3 border border-[#E5E5E3] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-[#2D2D2D] mb-2">
                    Company/Store Name <span className="text-[#C53030]">*</span>
                  </label>
                  <input
                    type="text"
                    id="company"
                    required
                    className="w-full px-4 py-3 border border-[#E5E5E3] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="business-type" className="block text-sm font-medium text-[#2D2D2D] mb-2">
                    Business Type <span className="text-[#C53030]">*</span>
                  </label>
                  <select
                    id="business-type"
                    required
                    className="w-full px-4 py-3 border border-[#E5E5E3] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent bg-white"
                  >
                    <option value="">Select type</option>
                    <option value="specialty">Specialty Retailer</option>
                    <option value="grocery">Grocery Chain</option>
                    <option value="hospitality">Restaurant/Hotel</option>
                    <option value="ecommerce">E-commerce</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-[#2D2D2D] mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 border border-[#E5E5E3] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent"
                />
              </div>
              <Button type="submit" variant="primary" size="lg" className="w-full">
                Send Me the Catalog
              </Button>
            </form>
          </Card>
        </div>
      </section>
    </>
  );
}
