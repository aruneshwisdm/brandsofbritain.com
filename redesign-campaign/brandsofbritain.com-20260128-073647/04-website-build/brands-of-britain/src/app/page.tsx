import Button from "@/components/Button";
import Card from "@/components/Card";
import Link from "next/link";

const brands = [
  { id: "yorkshire-tea", name: "Yorkshire Tea", tagline: "Let's have a proper brew", category: "Tea" },
  { id: "taylors-of-harrogate", name: "Taylors of Harrogate", tagline: "Quality since 1886", category: "Tea & Coffee" },
  { id: "tiptree", name: "Tiptree", tagline: "The art of preserving", category: "Preserves" },
  { id: "burtons-biscuit-co", name: "Burton's Biscuit Co", tagline: "Britain's favourites", category: "Biscuits" },
  { id: "tunnocks", name: "Tunnock's", tagline: "Scotland's most loved", category: "Confectionery" },
  { id: "citrus-house", name: "Citrus House", tagline: "Premium soft drinks", category: "Beverages" },
];

const valueProps = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    title: "Sales & Marketing",
    description: "Dedicated account management, retail buyer relationships, and strategic marketing that positions your brand for US success.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: "Logistics & Warehousing",
    description: "Dual-coast distribution centers in California and New Jersey ensure fast, reliable delivery nationwide.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Retail Partnerships",
    description: "Access to specialty retailers, grocery chains, mass merchants, and foodservice channels across America.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#FAFAF8] min-h-[90vh] flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#CFB53B]/20 text-[#8B6914] px-4 py-2 rounded-full text-sm font-medium mb-6">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              24 Years of Excellence
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2D2D2D] leading-tight mb-6">
              Bringing the Best of Britain to America
            </h1>
            <p className="text-lg text-[#5A5A5A] mb-8 max-w-xl leading-relaxed">
              We help premium British food & beverage brands enter and thrive in the US market with end-to-end distribution, marketing, and retail partnerships.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/for-brands" variant="primary" size="lg">
                For UK Brands
              </Button>
              <Button href="/for-retailers" variant="secondary" size="lg">
                For US Retailers
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-[#722F37] rounded-2xl h-48 flex items-center justify-center p-6">
                  <div className="text-center text-white">
                    <div className="text-4xl font-bold mb-1">24+</div>
                    <div className="text-sm opacity-90">Years Experience</div>
                  </div>
                </div>
                <div className="bg-white rounded-2xl h-64 border border-[#E5E5E3] p-6 flex flex-col justify-center">
                  <div className="text-sm text-[#8A8A8A] mb-2">Featured Brand</div>
                  <div className="text-xl font-semibold text-[#2D2D2D] mb-2">Yorkshire Tea</div>
                  <div className="text-sm text-[#5A5A5A]">America&apos;s fastest-growing premium tea brand</div>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="bg-white rounded-2xl h-64 border border-[#E5E5E3] p-6 flex flex-col justify-center">
                  <div className="text-sm text-[#8A8A8A] mb-2">Heritage</div>
                  <div className="text-xl font-semibold text-[#2D2D2D] mb-2">Tiptree Preserves</div>
                  <div className="text-sm text-[#5A5A5A]">Crafted in England since 1885</div>
                </div>
                <div className="bg-[#1E3A5F] rounded-2xl h-48 flex items-center justify-center p-6">
                  <div className="text-center text-white">
                    <div className="text-4xl font-bold mb-1">500+</div>
                    <div className="text-sm opacity-90">Retail Partners</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-white py-12 border-b border-[#E5E5E3]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm text-[#8A8A8A] mb-8">Trusted Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {brands.map((brand) => (
              <div key={brand.id} className="text-[#5A5A5A] font-semibold text-lg hover:text-[#722F37] transition-colors">
                {brand.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="bg-[#FAFAF8] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-4">
              Everything You Need to Succeed in America
            </h2>
            <p className="text-lg text-[#5A5A5A] max-w-2xl mx-auto">
              From warehouse to shelf, we handle the complexity so you can focus on your brand.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {valueProps.map((prop, index) => (
              <Card key={index} className="text-center p-8">
                <div className="w-16 h-16 bg-[#722F37]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-[#722F37]">
                  {prop.icon}
                </div>
                <h3 className="text-xl font-semibold text-[#2D2D2D] mb-4">{prop.title}</h3>
                <p className="text-[#5A5A5A] leading-relaxed">{prop.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Brands */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-4">
              Premium British Brands
            </h2>
            <p className="text-lg text-[#5A5A5A] max-w-2xl mx-auto">
              We partner with heritage brands that represent the finest in British food & beverage.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                href={`/${brand.id}`}
                className="group"
              >
                <Card className="p-8 h-full">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-[#722F37] rounded-xl flex items-center justify-center text-white font-bold text-lg">
                      {brand.name.charAt(0)}
                    </div>
                    <span className="text-xs bg-[#FAFAF8] text-[#5A5A5A] px-3 py-1 rounded-full">
                      {brand.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-[#2D2D2D] mb-2 group-hover:text-[#722F37] transition-colors">
                    {brand.name}
                  </h3>
                  <p className="text-[#5A5A5A]">{brand.tagline}</p>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button href="/our-brands" variant="secondary">
              View All Brands
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-[#1E3A5F] py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <svg className="w-12 h-12 text-[#CFB53B] mx-auto mb-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <blockquote className="text-2xl md:text-3xl text-white font-medium leading-relaxed mb-8">
            Brands of Britain understood our brand heritage and translated it perfectly for the American market. Their relationships with major retailers opened doors we couldn&apos;t have opened alone.
          </blockquote>
          <div className="text-[#CFB53B] font-semibold">Brand Partner</div>
          <div className="text-gray-300 text-sm">UK Premium Tea Brand</div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#FAFAF8] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-4">
              Ready to Enter the American Market?
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="p-8 text-center">
              <h3 className="text-xl font-semibold text-[#2D2D2D] mb-4">UK Brand Owners</h3>
              <p className="text-[#5A5A5A] mb-6">
                Explore how we can bring your products to American consumers.
              </p>
              <Button href="/for-brands" variant="primary">
                Partner With Us
              </Button>
            </Card>
            <Card className="p-8 text-center">
              <h3 className="text-xl font-semibold text-[#2D2D2D] mb-4">US Retail Buyers</h3>
              <p className="text-[#5A5A5A] mb-6">
                Discover premium British products for your shelves.
              </p>
              <Button href="/for-retailers" variant="secondary">
                Request Catalog
              </Button>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
