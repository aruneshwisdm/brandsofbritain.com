import Button from "@/components/Button";
import Card from "@/components/Card";

interface BrandPageProps {
  name: string;
  tagline: string;
  established: string;
  color: string;
  story: string[];
  stats: { value: string; label: string }[];
  products: { name: string; description: string }[];
}

export default function BrandPage({
  name,
  tagline,
  established,
  color,
  story,
  stats,
  products,
}: BrandPageProps) {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center" style={{ backgroundColor: color }}>
        <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom right, ${color}, ${color}dd)` }} />
        <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">
          <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mx-auto mb-8">
            <span className="text-4xl font-bold" style={{ color }}>{name.charAt(0)}</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
            {name}
          </h1>
          <p className="text-xl text-white/80 font-medium mb-4">
            {tagline}
          </p>
          <p className="text-lg text-white/60">
            {established}
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-6">
                The {name} Story
              </h2>
              <div className="space-y-4 text-lg text-[#5A5A5A] leading-relaxed">
                {story.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="bg-[#FAFAF8] rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-6 bg-white rounded-xl">
                    <div className="text-4xl font-bold mb-2" style={{ color }}>{stat.value}</div>
                    <div className="text-sm text-[#5A5A5A]">{stat.label}</div>
                  </div>
                ))}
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
                <div className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 text-white font-bold" style={{ backgroundColor: color }}>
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
                Add {name} to your retail selection.
              </p>
              <Button href="/for-retailers" variant="primary">
                Contact Wholesale
              </Button>
            </Card>
            <Card className="p-8 text-center">
              <h3 className="text-xl font-semibold text-[#2D2D2D] mb-4">Partner With Us</h3>
              <p className="text-[#5A5A5A] mb-6">
                Have a brand like {name}? Let&apos;s talk.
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
