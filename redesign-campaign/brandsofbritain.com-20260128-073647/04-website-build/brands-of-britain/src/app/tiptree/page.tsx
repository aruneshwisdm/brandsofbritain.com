import BrandPage from "@/components/BrandPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tiptree | Brands of Britain",
  description: "The art of preserving since 1885. Traditional English preserves made from fruit grown in their own Essex orchards.",
};

export default function TiptreePage() {
  return (
    <BrandPage
      name="Tiptree"
      tagline="The art of preserving since 1885"
      established="Established in 1885"
      color="#8B3A44"
      story={[
        "For over 135 years, Tiptree has been making preserves in the village of Tiptree, Essex, using fruit grown in their own orchards and farms.",
        "Their commitment to quality earned them a Royal Warrant, and their preserves are served in the finest hotels and restaurants around the world.",
        "Each jar contains the essence of British countryside tradition, made with care and craftsmanship that has been passed down through generations."
      ]}
      stats={[
        { value: "139+", label: "Years of Heritage" },
        { value: "Royal", label: "Warrant Holder" },
        { value: "Own", label: "Orchards & Farms" },
        { value: "100+", label: "Preserve Varieties" },
      ]}
      products={[
        { name: "Strawberry Preserve", description: "Classic English strawberry" },
        { name: "Orange Marmalade", description: "Traditional thick cut" },
        { name: "Lemon Curd", description: "Rich, creamy, tangy" },
        { name: "Raspberry Preserve", description: "Whole fruit, full flavour" },
      ]}
    />
  );
}
