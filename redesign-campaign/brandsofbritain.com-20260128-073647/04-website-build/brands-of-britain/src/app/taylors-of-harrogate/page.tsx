import BrandPage from "@/components/BrandPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Taylors of Harrogate | Brands of Britain",
  description: "Quality tea and coffee since 1886. Family-owned tea and coffee merchant with over 130 years of expertise.",
};

export default function TaylorsPage() {
  return (
    <BrandPage
      name="Taylors of Harrogate"
      tagline="Quality tea and coffee since 1886"
      established="Established in 1886"
      color="#1E3A5F"
      story={[
        "Taylors of Harrogate has been a family-owned tea and coffee merchant for over 130 years, building a reputation for sourcing and blending the world's finest teas and coffees.",
        "From their base in the spa town of Harrogate in North Yorkshire, they've developed lasting relationships with growers around the world, ensuring every cup delivers exceptional quality.",
        "Their commitment to quality and sustainability has made them a beloved brand across the UK, and now through Brands of Britain, American consumers can experience their exceptional range."
      ]}
      stats={[
        { value: "138+", label: "Years of Heritage" },
        { value: "30+", label: "Countries Sourced" },
        { value: "Family", label: "Owned & Operated" },
        { value: "100%", label: "Certified Sustainable" },
      ]}
      products={[
        { name: "Lazy Sunday", description: "Medium roast coffee blend" },
        { name: "Hot Lava Java", description: "Bold, intense espresso" },
        { name: "Earl Grey", description: "Classic bergamot infusion" },
        { name: "Green Tea with Jasmine", description: "Delicate floral notes" },
      ]}
    />
  );
}
