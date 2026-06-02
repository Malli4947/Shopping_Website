import CategoryBanner from "@/components/CategoryBanner";
import CategoryClient from "@/components/CategoryClient";
import { genderMeta, getCategories } from "@/lib/products";

export const metadata = {
  title: "Kids' Fashion — Fashionly",
  description: "Shop kids' t-shirts, dresses, ethnic wear, footwear and more at Fashionly.",
};

export default function KidsPage() {
  const meta = genderMeta.kids;
  return (
    <>
      <CategoryBanner label={meta.label} tagline={meta.tagline} kw="kids,children,fashion" lock={18} />
      <CategoryClient meta={meta} categories={getCategories("kids")} />
    </>
  );
}
