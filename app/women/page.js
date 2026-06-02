import CategoryBanner from "@/components/CategoryBanner";
import CategoryClient from "@/components/CategoryClient";
import { genderMeta, getCategories } from "@/lib/products";

export const metadata = {
  title: "Women's Fashion — Fashionly",
  description: "Shop women's dresses, tops, ethnic wear, footwear and more at Fashionly.",
};

export default function WomenPage() {
  const meta = genderMeta.women;
  return (
    <>
      <CategoryBanner label={meta.label} tagline={meta.tagline} kw="woman,fashion,clothing" lock={52} />
      <CategoryClient meta={meta} categories={getCategories("women")} />
    </>
  );
}
