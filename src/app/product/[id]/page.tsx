import { products } from "@/types/products";
import ProductClientComponent from "@/components/ProductClientComponent";
import { notFound } from "next/navigation";

export default async function ProductDetailPage({
  params,
}: {
  // match the generated PageProps exactly:
  params: Promise<{ id: string }>;
}) {
  // await the incoming params promise
  const { id } = await params;

  const product = products.find((p) => p.id === id);
  if (!product) return notFound();

  return <ProductClientComponent product={product} />;
}
