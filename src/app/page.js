import Image from "next/image";
import styles from "./page.module.css";
import SDKform from "./components/BMRform";

export default function Home() {
  return (
    <div className={styles.page}>
      <SDKform></SDKform>
    </div>
  );
}
