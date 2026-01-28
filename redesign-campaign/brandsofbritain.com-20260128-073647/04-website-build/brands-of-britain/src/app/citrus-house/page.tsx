import BrandPage from "@/components/BrandPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Citrus House | Brands of Britain",
  description: "Premium British soft drinks. Refreshing beverages made with natural ingredients and traditional recipes.",
};

export default function CitrusHousePage() {
  return (
    <BrandPage
      name="Citrus House"
      tagline="Premium British soft drinks"
      established="Crafted in Britain"
      color="#2D7A4F"
      story={[
        "Citrus House creates refreshing British beverages using natural ingredients and traditional recipes, bringing authentic British taste to every sip.",
        "Their range of soft drinks combines quality ingredients with modern craftsmanship, offering alternatives to mass-produced beverages.",
        "Perfect for those seeking premium, distinctive drinks that stand out from the ordinary."
      ]}
      stats={[
        { value: "Natural", label: "Ingredients" },
        { value: "British", label: "Crafted" },
        { value: "Premium", label: "Quality" },
        { value: "Refreshing", label: "Taste" },
      ]}
      products={[
        { name: "Lemonade", description: "Classic British lemonade" },
        { name: "Ginger Beer", description: "Spicy and refreshing" },
        { name: "Orange Soda", description: "Real citrus flavour" },
        { name: "Elderflower", description: "Delicate floral notes" },
      ]}
    />
  );
}
