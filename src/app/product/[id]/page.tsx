import { notFound } from "next/navigation";
import { products } from "@/types/products";
import ProductClientComponent from "@/components/ProductClientComponent";

export default function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const product = products.find((p) => p.id === params.id);
  if (!product) return notFound();

  return <ProductClientComponent product={product} />;
}
