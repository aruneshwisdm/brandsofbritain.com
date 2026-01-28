import Button from "@/components/Button";
import Card from "@/components/Card";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Brands | Premium British Food & Beverage | Brands of Britain",
  description: "Explore our portfolio of premium British brands including Yorkshire Tea, Taylors of Harrogate, Tiptree, Tunnock's, and more.",
};

const brands = [
  {
    id: "yorkshire-tea",
    name: "Yorkshire Tea",
    category: "Tea",
    tagline: "Let's have a proper brew",
    description: "Britain's favourite tea, now America's fastest-growing premium tea brand. Known for its rich, full-bodied flavour.",
    color: "#722F37",
  },
  {
    id: "taylors-of-harrogate",
    name: "Taylors of Harrogate",
    category: "Tea & Coffee",
    tagline: "Quality tea and coffee since 1886",
    description: "Family-owned tea and coffee merchant with over 130 years of expertise in sourcing the world's finest blends.",
    color: "#1E3A5F",
  },
  {
    id: "tiptree",
    name: "Tiptree",
    category: "Preserves",
    tagline: "The art of preserving since 1885",
    description: "Traditional English preserves made from fruit grown in their own Essex orchards. A Royal Warrant holder.",
    color: "#8B3A44",
  },
  {
    id: "burtons-biscuit-co",
    name: "Burton's Biscuit Co",
    category: "Biscuits",
    tagline: "Britain's favourite biscuits",
    description: "Home to iconic British biscuit brands loved by generations. Perfect companions for tea time.",
    color: "#CFB53B",
  },
  {
    id: "tunnocks",
    name: "Tunnock's",
    category: "Confectionery",
    tagline: "Scotland's most loved confectionery",
    description: "Family-run confectionery from Scotland, famous for their iconic Teacakes and Caramel Wafers since 1890.",
    color: "#C53030",
  },
  {
    id: "citrus-house",
    name: "Citrus House",
    category: "Beverages",
    tagline: "Premium British soft drinks",
    description: "Refreshing British-crafted beverages made with natural ingredients and traditional recipes.",
    color: "#2D7A4F",
  },
];

export default function OurBrandsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#FAFAF8] py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-6">
            Our Brand Portfolio
          </h1>
          <p className="text-xl text-[#5A5A5A] max-w-2xl mx-auto">
            We partner with heritage brands that represent the finest in British food & beverage craftsmanship.
          </p>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {brands.map((brand) => (
              <Link key={brand.id} href={`/${brand.id}`} className="group">
                <Card className="p-0 overflow-hidden h-full">
                  <div
                    className="h-48 flex items-center justify-center"
                    style={{ backgroundColor: brand.color }}
                  >
                    <span className="text-6xl font-bold text-white/30">{brand.name.charAt(0)}</span>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h2 className="text-xl font-semibold text-[#2D2D2D] group-hover:text-[#722F37] transition-colors">
                        {brand.name}
                      </h2>
                      <span className="text-xs bg-[#FAFAF8] text-[#5A5A5A] px-3 py-1 rounded-full">
                        {brand.category}
                      </span>
                    </div>
                    <p className="text-sm text-[#722F37] font-medium mb-3">{brand.tagline}</p>
                    <p className="text-[#5A5A5A] text-sm leading-relaxed">{brand.description}</p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#722F37] py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Looking to Partner With Us?
          </h2>
          <p className="text-gray-200 mb-8 max-w-2xl mx-auto">
            Whether you&apos;re a UK brand seeking US distribution or a retailer looking to stock these products, we&apos;d love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/for-brands" variant="primary" className="bg-white text-[#722F37] hover:bg-gray-100">
              I&apos;m a UK Brand
            </Button>
            <Button href="/for-retailers" variant="secondary" className="border-white text-white hover:bg-white hover:text-[#722F37]">
              I&apos;m a Retailer
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
