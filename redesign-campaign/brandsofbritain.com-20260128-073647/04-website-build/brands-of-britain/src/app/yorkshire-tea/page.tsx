import Button from "@/components/Button";
import Card from "@/components/Card";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Yorkshire Tea | Brands of Britain",
  description: "Britain's favourite tea, now America's fastest-growing premium tea brand. Yorkshire Tea is known for its rich, full-bodied flavour.",
};

const products = [
  { name: "Yorkshire Tea Original", description: "The classic blend that made us famous" },
  { name: "Yorkshire Gold", description: "Our finest, richest blend" },
  { name: "Yorkshire Tea Decaf", description: "Same great taste, naturally decaffeinated" },
  { name: "Yorkshire Tea Biscuit Brew", description: "Perfect dunking strength" },
];

export default function YorkshireTeaPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#722F37] min-h-[60vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-[#722F37] to-[#4A1F24]" />
        <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">
          <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mx-auto mb-8">
            <span className="text-4xl font-bold text-[#722F37]">Y</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
            Yorkshire Tea
          </h1>
          <p className="text-xl text-[#CFB53B] font-medium mb-4">
            Let&apos;s have a proper brew
          </p>
          <p className="text-lg text-gray-200 max-w-xl mx-auto">
            Established in 1886
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-6">
                The Yorkshire Tea Story
              </h2>
              <div className="space-y-4 text-lg text-[#5A5A5A] leading-relaxed">
                <p>
                  Yorkshire Tea is a blend that&apos;s been specially crafted to taste great with the water in your area. It&apos;s a proper brew – meaning strong, vibrant and refreshing.
                </p>
                <p>
                  Created by Taylors of Harrogate, Yorkshire Tea has been a British household favourite for generations. From humble beginnings in North Yorkshire, it has grown to become one of the UK&apos;s most beloved tea brands.
                </p>
                <p>
                  Now, through our exclusive partnership with Brands of Britain, Yorkshire Tea is America&apos;s fastest-growing premium tea brand, bringing the authentic taste of Britain to tea lovers across the country.
                </p>
              </div>
            </div>
            <div className="bg-[#FAFAF8] rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-white rounded-xl">
                  <div className="text-4xl font-bold text-[#722F37] mb-2">138+</div>
                  <div className="text-sm text-[#5A5A5A]">Years of Heritage</div>
                </div>
                <div className="text-center p-6 bg-white rounded-xl">
                  <div className="text-4xl font-bold text-[#722F37] mb-2">#1</div>
                  <div className="text-sm text-[#5A5A5A]">In UK Tea Sales</div>
                </div>
                <div className="text-center p-6 bg-white rounded-xl">
                  <div className="text-4xl font-bold text-[#722F37] mb-2">500+</div>
                  <div className="text-sm text-[#5A5A5A]">US Retail Partners</div>
                </div>
                <div className="text-center p-6 bg-white rounded-xl">
                  <div className="text-4xl font-bold text-[#722F37] mb-2">100%</div>
                  <div className="text-sm text-[#5A5A5A]">Rainforest Alliance</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="bg-[#FAFAF8] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-4">
              Featured Products
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <Card key={index} className="p-6 text-center">
                <div className="w-16 h-16 bg-[#722F37] rounded-xl flex items-center justify-center mx-auto mb-4 text-white font-bold">
                  {product.name.charAt(0)}
                </div>
                <h3 className="text-lg font-semibold text-[#2D2D2D] mb-2">{product.name}</h3>
                <p className="text-sm text-[#5A5A5A]">{product.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="p-8 text-center">
              <h3 className="text-xl font-semibold text-[#2D2D2D] mb-4">Stock This Brand</h3>
              <p className="text-[#5A5A5A] mb-6">
                Add Yorkshire Tea to your retail selection.
              </p>
              <Button href="/for-retailers" variant="primary">
                Contact Wholesale
              </Button>
            </Card>
            <Card className="p-8 text-center">
              <h3 className="text-xl font-semibold text-[#2D2D2D] mb-4">Partner With Us</h3>
              <p className="text-[#5A5A5A] mb-6">
                Have a brand like Yorkshire Tea? Let&apos;s talk.
              </p>
              <Button href="/for-brands" variant="secondary">
                Become a Partner
              </Button>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
