import type { Run } from "../../types/run";
import styles from "./RunTable.module.css";
import StatusBadge from "../StatusBadge/StatusBadge";
import { formatDate } from "../../utils/formatDate";

type RunTableProps = {
  runs: Run[];
  onSelect: (run: Run) => void;
  sortField: "date" | "duration";
  sortDirection: "asc" | "desc";
  onSort: (field: "date" | "duration") => void;
};

function RunTable({
  runs,
  onSelect,
  sortField,
  sortDirection,
  onSort,
}: RunTableProps) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Название</th>
          <th>Репозиторий</th>
          <th>Ветка</th>
          <th>Статус</th>
          <th>
            <button
              className={styles.sortButton}
              onClick={() => onSort("date")}
              type="button"
            >
              Дата создания
              {sortField === "date" && (
                <span>{sortDirection === "asc" ? "↑" : "↓"}</span>
              )}
            </button>
          </th>

          <th>
            <button
              className={styles.sortButton}
              onClick={() => onSort("duration")}
              type="button"
            >
              Длительность
              {sortField === "duration" && (
                <span>{sortDirection === "asc" ? "↑" : "↓"}</span>
              )}
            </button>
          </th>
        </tr>
      </thead>

      <tbody>
        {runs.map((run) => (
          <tr
            key={run.id}
            onClick={() => onSelect(run)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onSelect(run);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`Открыть запуск ${run.name}`}
          >
            <td>{run.name}</td>
            <td>{run.repository}</td>
            <td>{run.branch}</td>
            <td>
              <StatusBadge status={run.status} />
            </td>
            <td>{formatDate(run.createdAt)}</td>
            <td>
              {run.durationSeconds !== undefined
                ? `${run.durationSeconds} сек.`
                : "—"}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default RunTable;
