import Image from "next/image";
import styles from "./productInfo.module.css";

interface Props {
  name: string;
  price: number;
}

export default function ProductInfo({ name, price }: Props) {
  const priceFormat = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format;

  return (
    <div className={styles["card-container"]}>
      <div className={styles["card-image-container"]}>
        <Image
          fill
          className={styles["card-image"]}
          src={"https://picsum.photos/seed/picsum/1024/1024"}
          alt="card Image not found !"
        />
      </div>
      <div className={styles["card-details"]}>
        <h2 className={styles["card-title"]}>{name}</h2>
        <p className={styles["card-price"]}>{priceFormat(price)}</p>
      </div>
    </div>
  );
}
