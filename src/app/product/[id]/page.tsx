import { notFound } from "next/navigation";
import { products } from "@/types/products";
import ProductClientComponent from "@/components/ProductClientComponent";

interface PageProps {
  params: {
    id: string;
  };
}

export default function ProductDetailPage({ params }: PageProps) {
  const product = products.find((p) => p.id === params.id);
  if (!product) return notFound();

  return <ProductClientComponent product={product} />;
}
