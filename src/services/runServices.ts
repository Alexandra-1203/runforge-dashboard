import { mockRuns } from "../data/mockRuns";
import type { Run } from "../types/run";

type GetRunsOptions = {
  shouldFail?: boolean;
};

export const getRuns = ({ shouldFail = false }: GetRunsOptions = {}): Promise<
  Run[]
> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Не удалось загрузить запуски"));
        return;
      }

      resolve(mockRuns);
    }, 800);
  });
};
