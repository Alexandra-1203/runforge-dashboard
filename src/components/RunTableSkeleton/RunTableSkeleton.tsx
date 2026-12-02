import styles from "./RunTableSkeleton.module.css";

function RunTableSkeleton() {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Название</th>
          <th>Репозиторий</th>
          <th>Ветка</th>
          <th>Статус</th>
          <th>Дата создания</th>
          <th>Длительность</th>
        </tr>
      </thead>

      <tbody>
        {[1, 2, 3].map((item) => (
          <tr key={item}>
            {Array.from({ length: 6 }).map((_, index) => (
              <td key={index}>
                <div className={styles.line} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default RunTableSkeleton;
