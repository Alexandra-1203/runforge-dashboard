import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";
import { getRuns } from "../services/runServices";
import { mockRuns } from "../data/mockRuns";

vi.mock("../services/runServices", () => ({
  getRuns: vi.fn(),
}));

describe("App", () => {
  beforeEach(() => {
    vi.mocked(getRuns).mockResolvedValue(mockRuns);
  });

  it("фильтрует запуски по статусу", async () => {
    const user = userEvent.setup();
    render(<App />);

    await screen.findAllByText(mockRuns[0].name);

    await user.click(screen.getByRole("button", { name: "Ошибка" }));

    const failedRuns = mockRuns.filter((run) => run.status === "failed");

    for (const run of failedRuns) {
      expect(screen.getAllByText(run.name).length).toBeGreaterThan(0);
    }

    const otherRuns = mockRuns.filter((run) => run.status !== "failed");

    for (const run of otherRuns) {
      expect(screen.queryAllByText(run.name)).toHaveLength(0);
    }
  });

  it("ищет запуски по названию", async () => {
    const user = userEvent.setup();
    render(<App />);

    await screen.findAllByText(mockRuns[0].name);

    const searchInput = screen.getByRole("textbox", {
      name: "Поиск по названию или репозиторию",
    });

    await user.type(searchInput, mockRuns[0].name);

    await waitFor(() => {
      expect(screen.getAllByText(mockRuns[0].name).length).toBeGreaterThan(0);
    });

    for (const run of mockRuns.slice(1)) {
      expect(screen.queryAllByText(run.name)).toHaveLength(0);
    }
  });

  it("открывает и закрывает детали запуска", async () => {
    const user = userEvent.setup();
    render(<App />);

    const runNames = await screen.findAllByText(mockRuns[0].name);

    await user.click(runNames[0]);

    const repositories = await screen.findAllByText(
      `Репозиторий: ${mockRuns[0].repository}`,
    );

    expect(repositories.length).toBeGreaterThan(0);

    expect(
      screen.getAllByRole("heading", { name: mockRuns[0].name }).length,
    ).toBeGreaterThan(0);

    await user.click(screen.getByRole("button", { name: "Закрыть" }));

    await waitFor(() => {
      expect(
        screen.queryByRole("button", { name: "Закрыть" }),
      ).not.toBeInTheDocument();
    });
  });
});
