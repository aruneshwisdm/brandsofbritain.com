import Button from "@/components/Button";
import Card from "@/components/Card";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For UK Brands | US Market Entry Partner | Brands of Britain",
  description: "Enter the American market with confidence. Full-service distribution, marketing, and retail partnerships for premium British food & beverage brands.",
};

const processSteps = [
  { number: "01", title: "Discovery", description: "We learn your brand story, products, and US market goals." },
  { number: "02", title: "Strategy", description: "Together we develop a go-to-market plan tailored to your brand." },
  { number: "03", title: "Import & Compliance", description: "We handle FDA registration, labeling requirements, and import logistics." },
  { number: "04", title: "Sales & Marketing", description: "Our team presents your products to retail buyers and manages ongoing relationships." },
  { number: "05", title: "Distribution", description: "Dual-coast warehousing ensures fast, reliable delivery nationwide." },
];

const services = [
  { icon: "building", title: "Exclusive US Representation", description: "We become your dedicated partner in the American market." },
  { icon: "truck", title: "Import & Logistics", description: "Ocean freight, customs, FDA compliance, warehousing." },
  { icon: "megaphone", title: "Sales & Marketing", description: "Retail buyer presentations, trade shows, promotional campaigns." },
  { icon: "chart", title: "Market Intelligence", description: "Consumer insights, competitive analysis, pricing strategy." },
  { icon: "store", title: "Retail Partnerships", description: "Access to specialty, grocery, mass, and foodservice channels." },
  { icon: "headphones", title: "Ongoing Support", description: "Account management, reporting, and continuous optimization." },
];

export default function ForBrandsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#1E3A5F] min-h-[70vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A5F] to-[#0F1D2F]" />
        <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
            For UK Brand Owners
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 max-w-4xl mx-auto">
            Bring Your Brand to America
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            We&apos;ve helped premium British brands enter and thrive in the US market for 24 years. From regulatory compliance to retail shelf placement, we handle everything.
          </p>
          <Button href="#contact-form" variant="primary" size="lg">
            Start the Conversation
          </Button>
        </div>
      </section>

      {/* Challenge */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-6">
                US Market Entry Is Complex
              </h2>
              <div className="space-y-4 text-lg text-[#5A5A5A] leading-relaxed">
                <p>
                  FDA regulations, import logistics, retailer relationships, consumer preferences — entering the American market requires expertise and established infrastructure.
                </p>
                <p>
                  Most brands struggle alone. Import costs add up, retail doors stay closed, and products sit in warehouses instead of on shelves.
                </p>
              </div>
              <div className="mt-8 p-6 bg-[#722F37]/10 rounded-xl border-l-4 border-[#722F37]">
                <p className="text-[#722F37] font-semibold">
                  We&apos;ve spent 24 years building the relationships and infrastructure that make US market entry seamless.
                </p>
              </div>
            </div>
            <div className="bg-[#FAFAF8] rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-white rounded-xl">
                  <div className="text-4xl font-bold text-[#722F37] mb-2">24+</div>
                  <div className="text-sm text-[#5A5A5A]">Years Experience</div>
                </div>
                <div className="text-center p-6 bg-white rounded-xl">
                  <div className="text-4xl font-bold text-[#722F37] mb-2">500+</div>
                  <div className="text-sm text-[#5A5A5A]">Retail Partners</div>
                </div>
                <div className="text-center p-6 bg-white rounded-xl">
                  <div className="text-4xl font-bold text-[#722F37] mb-2">2</div>
                  <div className="text-sm text-[#5A5A5A]">Coast Warehouses</div>
                </div>
                <div className="text-center p-6 bg-white rounded-xl">
                  <div className="text-4xl font-bold text-[#722F37] mb-2">6</div>
                  <div className="text-sm text-[#5A5A5A]">Partner Brands</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-[#FAFAF8] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-4">
              Our Approach
            </h2>
            <p className="text-lg text-[#5A5A5A]">
              From initial conversation to retail shelf placement
            </p>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-[#E5E5E3]" />
            <div className="grid md:grid-cols-5 gap-8">
              {processSteps.map((step, index) => (
                <div key={index} className="relative text-center">
                  <div className="w-16 h-16 bg-[#722F37] rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-lg relative z-10">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold text-[#2D2D2D] mb-2">{step.title}</h3>
                  <p className="text-sm text-[#5A5A5A]">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-4">
              What&apos;s Included
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="p-6">
                <div className="w-12 h-12 bg-[#722F37]/10 rounded-xl flex items-center justify-center mb-4 text-[#722F37]">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-[#2D2D2D] mb-2">{service.title}</h3>
                <p className="text-[#5A5A5A]">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="bg-[#722F37] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Brand Success Stories
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur rounded-2xl p-8 text-white">
              <div className="text-2xl font-bold mb-2">Yorkshire Tea</div>
              <p className="text-gray-200 mb-4">From UK favourite to America&apos;s fastest-growing premium tea brand</p>
              <div className="text-[#CFB53B] font-semibold">500+ retail partners</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-8 text-white">
              <div className="text-2xl font-bold mb-2">Tiptree</div>
              <p className="text-gray-200 mb-4">Heritage preserves now available in specialty retailers nationwide</p>
              <div className="text-[#CFB53B] font-semibold">24 years together</div>
            </div>
          </div>
          <div className="text-center mt-12">
            <Button href="/our-brands" variant="secondary" className="border-white text-white hover:bg-white hover:text-[#722F37]">
              See All Brands
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="bg-[#FAFAF8] py-24">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-4">
              Let&apos;s Discuss Your Brand
            </h2>
            <p className="text-lg text-[#5A5A5A]">
              Tell us about your products and US market goals. We&apos;ll respond within 2 business days.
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
                    Brand/Company Name <span className="text-[#C53030]">*</span>
                  </label>
                  <input
                    type="text"
                    id="company"
                    required
                    className="w-full px-4 py-3 border border-[#E5E5E3] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="website" className="block text-sm font-medium text-[#2D2D2D] mb-2">
                    Website
                  </label>
                  <input
                    type="url"
                    id="website"
                    className="w-full px-4 py-3 border border-[#E5E5E3] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-[#2D2D2D] mb-2">
                  Product Category <span className="text-[#C53030]">*</span>
                </label>
                <select
                  id="category"
                  required
                  className="w-full px-4 py-3 border border-[#E5E5E3] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent bg-white"
                >
                  <option value="">Select a category</option>
                  <option value="tea-coffee">Tea & Coffee</option>
                  <option value="preserves">Preserves & Spreads</option>
                  <option value="biscuits">Biscuits & Confectionery</option>
                  <option value="beverages">Beverages</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#2D2D2D] mb-2">
                  Tell us about your brand <span className="text-[#C53030]">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  className="w-full px-4 py-3 border border-[#E5E5E3] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent resize-none"
                  placeholder="What products do you offer? What are your US market goals?"
                />
              </div>
              <Button type="submit" variant="primary" size="lg" className="w-full">
                Send Inquiry
              </Button>
            </form>
          </Card>
        </div>
      </section>
    </>
  );
}
