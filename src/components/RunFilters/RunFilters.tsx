import type { RunStatus } from "../../types/run";
import styles from "./RunFilters.module.css";

type RunFiltersProps = {
  activeStatus: RunStatus | "all";
  onStatusChange: (status: RunStatus | "all") => void;
};

const filters = [
  { label: "Все", value: "all" },
  { label: "В очереди", value: "queued" },
  { label: "Выполняются", value: "running" },
  { label: "Успешно", value: "succeeded" },
  { label: "Ошибка", value: "failed" },
] as const;

function RunFilters({ activeStatus, onStatusChange }: RunFiltersProps) {
  return (
    <div className={styles.filters}>
      {filters.map((filter) => (
        <button
          key={filter.value}
          className={`${styles.filter} ${
            activeStatus === filter.value ? styles.active : ""
          }`}
          onClick={() => onStatusChange(filter.value)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}

export default RunFilters;
