import type { Run } from "../../types/run";
import styles from "./RunDetails.module.css";
import StatusBadge from "../StatusBadge/StatusBadge";
import { formatDate } from "../../utils/formatDate";
import { useEffect } from "react";

type RunDetailsProps = {
  run: Run;
  onClose: () => void;
};

function RunDetails({ run, onClose }: RunDetailsProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <aside
        className={styles.drawer}
        onClick={(event) => event.stopPropagation()}
      >
        <button className={styles.close} onClick={onClose} aria-label="Закрыть">
          &times;
        </button>

        <div className={styles.header}>
          <h2 className={styles.title}>{run.name}</h2>

          <StatusBadge status={run.status} />
        </div>

        <p>Репозиторий: {run.repository}</p>
        <p>Ветка: {run.branch}</p>
        <p>Создан: {formatDate(run.createdAt)}</p>

        {run.durationSeconds !== undefined && (
          <p>Длительность: {run.durationSeconds} сек.</p>
        )}

        <h3>Логи</h3>

        <div className={styles.logs}>
          {run.logs.map((log, index) => (
            <p key={index}>{log}</p>
          ))}
        </div>

        {run.result && (
          <>
            <h3>Результат</h3>
            <p>{run.result}</p>
          </>
        )}
      </aside>
    </div>
  );
}

export default RunDetails;
