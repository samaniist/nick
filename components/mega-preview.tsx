import Image from "next/image";
import styles from "./mega-preview.module.css";

type PreviewKind =
  | "design"
  | "growth"
  | "commerce"
  | "shop"
  | "code"
  | "speed"
  | "search"
  | "tools"
  | "guide";

export default function MegaPreview({ kind }: { kind: PreviewKind }) {
  return (
    <div aria-hidden="true" className={styles.preview}>
      <Image
        key={kind}
        className={styles.object}
        src={`/menu/${kind}.webp`}
        alt=""
        fill
        unoptimized
        loading="eager"
      />
    </div>
  );
}
