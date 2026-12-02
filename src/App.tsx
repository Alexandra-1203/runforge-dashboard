import { useEffect, useState } from "react";
import { getRuns } from "./services/runServices";
import type { Run, RunStatus } from "./types/run";
import RunCard from "./components/RunCard/RunCard";
import styles from "./App.module.css";
import RunFilters from "./components/RunFilters/RunFilters";
import SearchInput from "./components/SearchInput/SearchInput";
import RunDetails from "./components/RunDetails/RunDetails";
import RunSkeleton from "./components/RunSkeleton/RunSkeleton";
import Header from "./components/Header/Header";
import RunTable from "./components/RunTable/RunTable";
import RunTableSkeleton from "./components/RunTableSkeleton/RunTableSkeleton";
import Select from "./components/Select/Select";

type SortField = "date" | "duration";

const statusOptions = [
  { label: "Все статусы", value: "all" },
  { label: "В очереди", value: "queued" },
  { label: "Выполняются", value: "running" },
  { label: "Успешно", value: "succeeded" },
  { label: "Ошибка", value: "failed" },
] as const;

const sortOptions = [
  { label: "Сначала новые", value: "date-desc" },
  { label: "Сначала старые", value: "date-asc" },
  { label: "Сначала длинные", value: "duration-desc" },
  { label: "Сначала короткие", value: "duration-asc" },
] as const;

function App() {
  const [runs, setRuns] = useState<Run[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeStatus, setActiveStatus] = useState<RunStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRun, setSelectedRun] = useState<Run | null>(null);
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const loadRuns = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getRuns();
      // const data = await getRuns({ shouldFail: true });
      setRuns(data);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Не удалось загрузить запуски",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadRuns();
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const filteredRuns = runs.filter((run) => {
    const matchesStatus = activeStatus === "all" || run.status === activeStatus;

    const query = searchQuery.toLowerCase().trim();

    const matchesSearch =
      run.name.toLowerCase().includes(query) ||
      run.repository.toLowerCase().includes(query);

    return matchesStatus && matchesSearch;
  });

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection(field === "date" ? "desc" : "asc");
    }
  };

  const sortedRuns = [...filteredRuns].sort((a, b) => {
    let comparison: number;

    if (sortField === "date") {
      comparison =
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    } else {
      if (a.durationSeconds === undefined) return 1;
      if (b.durationSeconds === undefined) return -1;

      comparison = a.durationSeconds - b.durationSeconds;
    }

    return sortDirection === "asc" ? comparison : -comparison;
  });

  return (
    <div className={styles.app}>
      <Header />

      <main className={styles.dashboard}>
        <h2 className={styles.title}>Запуски</h2>

        <div className={styles.toolbar}>
          <RunFilters
            activeStatus={activeStatus}
            onStatusChange={setActiveStatus}
          />
          <div className={styles.mobileFilters}>
            <Select
              value={activeStatus}
              options={statusOptions}
              onChange={(val) => setActiveStatus(val as RunStatus | "all")}
            />
            <Select
              value={`${sortField}-${sortDirection}`}
              options={sortOptions}
              onChange={(val) => {
                const [newField, newDirection] = val.split("-") as [
                  SortField,
                  "asc" | "desc",
                ];
                setSortField(newField);
                setSortDirection(newDirection);
              }}
            />
          </div>
          <SearchInput value={searchQuery} onChange={setSearchQuery} />
        </div>

        {loading ? (
          <>
            <div className={styles.desktopView}>
              <RunTableSkeleton />
            </div>

            <div className={styles.mobileView}>
              <RunSkeleton />
              <RunSkeleton />
              <RunSkeleton />
            </div>
          </>
        ) : error ? (
          <div className={styles.error}>
            <p>{error}</p>
            <button onClick={loadRuns}>Повторить</button>
          </div>
        ) : filteredRuns.length > 0 ? (
          <>
            <div className={styles.desktopView}>
              <div className={styles.tableWrapper}>
                <RunTable
                  runs={sortedRuns}
                  onSelect={setSelectedRun}
                  sortField={sortField}
                  sortDirection={sortDirection}
                  onSort={handleSort}
                />
              </div>
            </div>

            <div className={styles.mobileView}>
              {sortedRuns.map((run) => (
                <RunCard key={run.id} run={run} onSelect={setSelectedRun} />
              ))}
            </div>
          </>
        ) : (
          <p className={styles.empty}>
            Ничего не найдено. Попробуйте изменить поисковый запрос или фильтр.
          </p>
        )}
      </main>
      {selectedRun && (
        <RunDetails run={selectedRun} onClose={() => setSelectedRun(null)} />
      )}
    </div>
  );
}

export default App;
