import BrandPage from "@/components/BrandPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tunnock's | Brands of Britain",
  description: "Scotland's most loved confectionery. Family-run confectionery famous for their iconic Teacakes and Caramel Wafers since 1890.",
};

export default function TunnocksPage() {
  return (
    <BrandPage
      name="Tunnock's"
      tagline="Scotland's most loved confectionery"
      established="Established in 1890"
      color="#C53030"
      story={[
        "Tunnock's has been a family-run business in Uddingston, Scotland since 1890, creating confectionery that has become a beloved part of British culture.",
        "Their iconic red and gold packaging is instantly recognizable, and their Teacakes and Caramel Wafers have earned a devoted following around the world.",
        "Made with the same recipes and commitment to quality for over 130 years, Tunnock's represents the very best of Scottish confectionery tradition."
      ]}
      stats={[
        { value: "134+", label: "Years of Heritage" },
        { value: "Family", label: "Run Business" },
        { value: "Iconic", label: "Red & Gold" },
        { value: "Millions", label: "Made Weekly" },
      ]}
      products={[
        { name: "Teacakes", description: "Marshmallow dome, chocolate covered" },
        { name: "Caramel Wafers", description: "Layers of wafer and caramel" },
        { name: "Caramel Logs", description: "Rolled caramel delight" },
        { name: "Snowballs", description: "Coconut-covered marshmallow" },
      ]}
    />
  );
}
