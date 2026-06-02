import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { allProducts, getProductById, getRelated } from "@/lib/products";

export function generateStaticParams() {
  return allProducts.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }) {
  const product = getProductById(params.id);
  if (!product) return { title: "Product not found — Fashionly" };
  return {
    title: `${product.name} — Fashionly`,
    description: `Buy ${product.name} by ${product.brand} at Fashionly.`,
  };
}

export default function ProductPage({ params }) {
  const product = getProductById(params.id);
  if (!product) notFound();
  const related = getRelated(product, 4);
  return <ProductDetail product={product} related={related} />;
}
