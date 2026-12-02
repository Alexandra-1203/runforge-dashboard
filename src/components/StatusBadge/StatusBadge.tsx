import type { RunStatus } from "../../types/run";
import styles from "./StatusBadge.module.css";

type StatusBadgeProps = {
  status: RunStatus;
};

const statusLabels: Record<RunStatus, string> = {
  queued: "В очереди",
  running: "Выполняется",
  succeeded: "Успешно",
  failed: "Ошибка",
};

function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`${styles.status} ${styles[status]}`}>
      {statusLabels[status]}
    </span>
  );
}

export default StatusBadge;
