import Link from "next/link";
import styles from "./productModal.module.css";
import { IoIosClose } from "react-icons/io";

export default function ProductModal({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles["model-overlay"]}>
      <div className={styles["model-content"]}>
        <Link className={styles["model-link"]} href="../product/">
          <IoIosClose size={40} />
        </Link>
        {children}
      </div>
    </div>
  );
}
