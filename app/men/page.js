import CategoryBanner from "@/components/CategoryBanner";
import CategoryClient from "@/components/CategoryClient";
import { genderMeta, getCategories } from "@/lib/products";

export const metadata = {
  title: "Men's Fashion — Fashionly",
  description: "Shop men's shirts, t-shirts, jeans, jackets, footwear and more at Fashionly.",
};

export default function MenPage() {
  const meta = genderMeta.men;
  return (
    <>
      <CategoryBanner label={meta.label} tagline={meta.tagline} kw="man,fashion,clothing" lock={45} />
      <CategoryClient meta={meta} categories={getCategories("men")} />
    </>
  );
}
