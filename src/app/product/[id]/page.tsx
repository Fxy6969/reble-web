import { products } from "@/types/products";
import ProductClientComponent from "@/components/ProductClientComponent";
import { notFound } from "next/navigation";

type Props = {
  params: {
    id: string;
  };
};

export default function ProductPage({ params }: Props) {
  const product = products.find((p) => p.id === params.id);

  if (!product) return notFound();

  return <ProductClientComponent product={product} />;
}
