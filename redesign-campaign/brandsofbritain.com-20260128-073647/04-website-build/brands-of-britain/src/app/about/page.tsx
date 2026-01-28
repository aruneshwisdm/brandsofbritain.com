import Button from "@/components/Button";
import Card from "@/components/Card";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | 24 Years of British Excellence | Brands of Britain",
  description: "Family-owned distributor bringing premium British food & beverage brands to America since 2000. Our story, values, and commitment to quality.",
};

const timeline = [
  { year: "2000", event: "Founded in California" },
  { year: "2005", event: "Became exclusive Yorkshire Tea importer" },
  { year: "2010", event: "Expanded to dual-coast warehousing" },
  { year: "2015", event: "Reached 500+ retail partners" },
  { year: "2024", event: "Celebrating 24 years of excellence" },
];

const values = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "Authenticity",
    description: "We believe in preserving the heritage and quality that makes British brands special.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Partnership",
    description: "We're not just distributors — we're long-term partners invested in our brands' success.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    title: "Excellence",
    description: "From logistics to customer service, we hold ourselves to the highest standards.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1E3A5F] py-32">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
            Since 2000
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 max-w-4xl mx-auto">
            24 Years of British Excellence in America
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            A family-owned business dedicated to bringing the finest British food & beverage to American consumers.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-[#5A5A5A] leading-relaxed">
                <p>
                  Brands of Britain was founded in 2000 with a simple mission: to share the authentic taste of British heritage with American consumers.
                </p>
                <p>
                  From our headquarters in San Ramon, California, we&apos;ve built lasting partnerships with some of Britain&apos;s most beloved food and beverage brands, helping them navigate the complexities of US market entry and achieve nationwide distribution.
                </p>
                <p>
                  Today, we&apos;re proud to be the exclusive US importer for Yorkshire Tea and Taylors of Harrogate, and the trusted distribution partner for brands like Tiptree, Tunnock&apos;s, and more.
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
                  <div className="text-4xl font-bold text-[#722F37] mb-2">6</div>
                  <div className="text-sm text-[#5A5A5A]">Partner Brands</div>
                </div>
                <div className="text-center p-6 bg-white rounded-xl">
                  <div className="text-4xl font-bold text-[#722F37] mb-2">500+</div>
                  <div className="text-sm text-[#5A5A5A]">Retail Partners</div>
                </div>
                <div className="text-center p-6 bg-white rounded-xl">
                  <div className="text-4xl font-bold text-[#722F37] mb-2">2</div>
                  <div className="text-sm text-[#5A5A5A]">Distribution Centers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[#FAFAF8] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-4">
              Our Journey
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#E5E5E3]" />
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={index} className="relative flex items-center gap-8">
                    <div className="w-16 h-16 bg-[#722F37] rounded-full flex items-center justify-center text-white font-bold z-10">
                      {item.year.slice(2)}
                    </div>
                    <Card className="flex-1 p-6" hover={false}>
                      <div className="text-sm text-[#722F37] font-semibold mb-1">{item.year}</div>
                      <div className="text-[#2D2D2D] font-medium">{item.event}</div>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-4">
              What Drives Us
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-8">
                <div className="w-16 h-16 bg-[#722F37]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-[#722F37]">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-[#2D2D2D] mb-4">{value.title}</h3>
                <p className="text-[#5A5A5A] leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#722F37] py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Work Together?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/for-brands" variant="primary" className="bg-white text-[#722F37] hover:bg-gray-100">
              Partner With Us
            </Button>
            <Button href="/for-retailers" variant="secondary" className="border-white text-white hover:bg-white hover:text-[#722F37]">
              Request Catalog
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
