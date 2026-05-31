// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it } from "vitest";

import { createFakeMonitoringAdapters } from "../testing/fakes";
import { MonitoringAdaptersProvider } from "./adapters-context";
import { useSelectedLineId } from "./selected-line";

const URL_LINE = "33333333-3333-4333-8333-333333333333";
const SEEDED_LINE = "44444444-4444-4444-4444-444444444444";

/** A fresh wrapper per test: a no-retry QueryClient + the fake monitoring adapters. */
function makeWrapper(lines?: { id: string; name: string; factoryId: string; isa95Role: string }[]) {
  const adapters = createFakeMonitoringAdapters(lines ? { lines } : undefined);
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>
        <MonitoringAdaptersProvider adapters={adapters}>{children}</MonitoringAdaptersProvider>
      </QueryClientProvider>
    );
  };
}

afterEach(() => {
  window.history.replaceState(null, "", "/");
});

describe("useSelectedLineId", () => {
  it("returns the URL ?lineId= when it is UUID-shaped (URL is source of truth)", () => {
    window.history.replaceState(null, "", `/?lineId=${URL_LINE}`);
    const { result } = renderHook(() => useSelectedLineId(), {
      wrapper: makeWrapper([
        { id: SEEDED_LINE, name: "Seeded", factoryId: URL_LINE, isa95Role: "PRODUCTION_LINE" },
      ]),
    });
    expect(result.current).toBe(URL_LINE);
  });

  it("auto-selects the first available line when the URL has no valid lineId", async () => {
    const { result } = renderHook(() => useSelectedLineId(), {
      wrapper: makeWrapper([
        { id: SEEDED_LINE, name: "Seeded", factoryId: URL_LINE, isa95Role: "PRODUCTION_LINE" },
      ]),
    });
    expect(result.current).toBeUndefined(); // still loading the catalog
    await waitFor(() => {
      expect(result.current).toBe(SEEDED_LINE);
    });
  });

  it("returns undefined when the URL has no valid lineId and the catalog is empty", async () => {
    const { result } = renderHook(() => useSelectedLineId(), {
      wrapper: makeWrapper([]),
    });
    // Give the (empty) catalog query a tick to settle; it stays undefined.
    await waitFor(() => {
      expect(result.current).toBeUndefined();
    });
    expect(result.current).toBeUndefined();
  });
});
