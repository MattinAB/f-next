import Image from "next/image";
import styles from "./about.module.css";
export default function AboutPage() {
  return (
    <div className={styles["about-page"]}>
      <div className={styles["about-paragraph"]}>
        <h1 className={styles["about-header"]}>About Page</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore nemo
          quis nesciunt quisquam ea voluptatum placeat cupiditate fuga atque,
          excepturi aut illo enim, neque libero voluptatibus dolorum laudantium
          a, quas adipisci dolor modi. Consequuntur, eveniet quae! Voluptatibus
          voluptatem commodi iste ratione autem, vel quasi in cum distinctio
          numquam asperiores, saepe minima ea deleniti sunt. Vel adipisci
          distinctio molestiae sequi praesentium, minus dolorem, quos vero
          dignissimos, cum impedit ratione eligendi reprehenderit magni rem
          incidunt corrupti consequuntur alias repellendus nostrum? Dicta
          eligendi iure quaerat nisi, exercitationem temporibus molestias quod
          rem illo aut dignissimos debitis molestiae quasi veniam laudantium
          totam qui cumque necessitatibus itaque voluptates tenetur illum
          assumenda quia quibusdam. Minima accusamus recusandae porro ad eveniet
          nemo sapiente aperiam, asperiores maxime doloribus quaerat,
          praesentium tempora est quidem aliquam molestiae? Rerum quo quis iste
          natus officiis ex doloremque nihil provident iure odit soluta mollitia
          assumenda cupiditate aliquam neque quae, enim accusamus culpa
          consectetur sint tenetur ut! Voluptas cum cumque veniam beatae
          sapiente nulla dolores doloribus. Atque nulla accusantium facilis
          quasi quae libero ducimus vel in autem, doloremque aliquid aspernatur
          sapiente eum eligendi doloribus excepturi nam, ex at officiis eos
          pariatur fugit eius expedita debitis! Accusamus possimus dolore eaque
          mollitia repellendus, accusantium magnam est quidem.
        </p>
      </div>
      <div className={styles["image-container"]}>
        <Image
          className={styles["about-image"]}
          width={500}
          height={400}
          src={"https://picsum.photos/seed/picsum/200/300"}
          alt="Page Not Found"
        />
      </div>
    </div>
  );
}
