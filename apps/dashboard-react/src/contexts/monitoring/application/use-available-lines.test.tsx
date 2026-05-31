// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import type { ProductionLine } from "../domain/production-line";
import { createFakeMonitoringAdapters } from "../testing/fakes";
import { MonitoringAdaptersProvider } from "./adapters-context";
import { useAvailableLines } from "./use-available-lines";

const LINES: ProductionLine[] = [
  {
    id: "44444444-4444-4444-4444-444444444444",
    name: "Line A",
    factoryId: "22222222-2222-4222-8222-222222222222",
    isa95Role: "PRODUCTION_LINE",
  },
];

function makeWrapper(lines: ProductionLine[]) {
  const adapters = createFakeMonitoringAdapters({ lines });
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>
        <MonitoringAdaptersProvider adapters={adapters}>{children}</MonitoringAdaptersProvider>
      </QueryClientProvider>
    );
  };
}

describe("useAvailableLines", () => {
  it("resolves the seeded line catalog through the fake reader", async () => {
    const { result } = renderHook(() => useAvailableLines(), { wrapper: makeWrapper(LINES) });
    expect(result.current.isPending).toBe(true);
    await waitFor(() => {
      expect(result.current.lines).toEqual(LINES);
    });
    expect(result.current.isError).toBe(false);
  });
});
