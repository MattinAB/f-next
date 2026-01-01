import ProductCard from "@/components/productCard";
import styles from "./product.module.css";
import Link from "next/link";

export const productList = [
  { id: 1, name: "Product 1", price: 10.0 },
  { id: 2, name: "Product 2", price: 20.0 },
  { id: 3, name: "Product 3", price: 30.0 },
  { id: 4, name: "Product 4", price: 40.0 },
  { id: 5, name: "Product 5", price: 50.0 },
  { id: 6, name: "Product 6", price: 60.0 },
  { id: 7, name: "Product 7", price: 70.0 },
  { id: 8, name: "Product 8", price: 80.0 },
  { id: 9, name: "Product 9", price: 90.0 },
  { id: 10, name: "Product 10", price: 100.0 },
  { id: 11, name: "Product 11", price: 110.0 },
  { id: 12, name: "Product 12", price: 120.0 },
];
export default function ProductPage() {
  return (
    <div className={styles["product-page"]}>
      <aside className={styles["product-category"]}>Product Category</aside>
      <main className={styles["product-list"]}>
        <h1 style={{ fontSize: 20, padding: 10 }}>Product List</h1>
        <div className={styles["product-list-items"]}>
          {productList.map((product) => (
            <Link href={`/product/${product.id}`} key={product.id}>
              <ProductCard name={product.name} price={product.price} />
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
