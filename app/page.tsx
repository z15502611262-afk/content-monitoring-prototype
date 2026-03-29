import styles from "./page.module.css";
import { Workbench } from "@/components/workbench/workbench";

export default function Page() {
  return (
    <main className={styles.page}>
      <Workbench />
    </main>
  );
}
