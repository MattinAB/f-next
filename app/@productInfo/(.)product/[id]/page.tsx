import { productList } from "@/app/product/page";
import ProductModal from "@/components/ui/productModal";
import ProductInfo from "@/components/product-info";

export default async function CardInfoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = productList.filter((product) => {
    return product.id === parseInt(id);
  });

  return (
    <ProductModal>
      <ProductInfo name={product[0].name} price={product[0].price} />
    </ProductModal>
  );
}
