import type { Run } from "../../types/run";
import styles from "./RunCard.module.css";
import StatusBadge from "../StatusBadge/StatusBadge";
import { formatDate } from "../../utils/formatDate";

type RunCardProps = {
  run: Run;
  onSelect: (run: Run) => void;
};

function RunCard({ run, onSelect }: RunCardProps) {
  return (
    <article
      className={styles.card}
      onClick={() => onSelect(run)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(run);
        }
      }}
    >
      <div className={styles.header}>
        <h2 className={styles.title}>{run.name}</h2>

        <StatusBadge status={run.status} />
      </div>

      <p className={styles.info}>Репозиторий: {run.repository}</p>

      <p className={styles.info}>Ветка: {run.branch}</p>

      <p className={styles.info}>Создан: {formatDate(run.createdAt)}</p>

      {run.durationSeconds !== undefined && (
        <p className={styles.info}>Длительность: {run.durationSeconds} сек.</p>
      )}
    </article>
  );
}

export default RunCard;
