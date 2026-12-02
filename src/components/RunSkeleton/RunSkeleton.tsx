import styles from "./RunSkeleton.module.css";

function RunSkeleton() {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.name} />
        <div className={styles.status} />
      </div>

      <div className={styles.line} />
      <div className={styles.line} />
      <div className={styles.lineShort} />
    </div>
  );
}

export default RunSkeleton;
