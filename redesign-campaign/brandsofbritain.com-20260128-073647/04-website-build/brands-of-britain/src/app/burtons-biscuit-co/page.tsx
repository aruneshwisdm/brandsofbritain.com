import BrandPage from "@/components/BrandPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Burton's Biscuit Co | Brands of Britain",
  description: "Britain's favourite biscuits. Home to iconic British biscuit brands loved by generations.",
};

export default function BurtonsPage() {
  return (
    <BrandPage
      name="Burton's Biscuit Co"
      tagline="Britain's favourite biscuits"
      established="Established in 1935"
      color="#CFB53B"
      story={[
        "Burton's Biscuit Company is home to some of Britain's most iconic biscuit brands, crafting delicious treats that have been enjoyed by generations.",
        "From their bakeries across the UK, they produce millions of biscuits each day, maintaining the quality and taste that has made them household favourites.",
        "Whether it's tea time or a well-deserved treat, Burton's biscuits are the perfect companion for every occasion."
      ]}
      stats={[
        { value: "89+", label: "Years of Heritage" },
        { value: "5", label: "UK Bakeries" },
        { value: "Millions", label: "Biscuits Daily" },
        { value: "Iconic", label: "British Brands" },
      ]}
      products={[
        { name: "Jammie Dodgers", description: "Jam-filled favourites" },
        { name: "Wagon Wheels", description: "Chocolate-covered treats" },
        { name: "Maryland Cookies", description: "Chunky chocolate chip" },
        { name: "Cadbury Fingers", description: "Chocolate-covered fingers" },
      ]}
    />
  );
}
