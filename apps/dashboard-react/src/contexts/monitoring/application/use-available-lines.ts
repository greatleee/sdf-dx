import { useQuery } from "@tanstack/react-query";

import type { ProductionLine } from "../domain/production-line";
import { useMonitoringAdapters } from "./adapters-context";
import { monitoringKeys } from "./query-keys";

export interface UseAvailableLinesResult {
  lines: ProductionLine[] | undefined;
  isPending: boolean;
  isError: boolean;
}

/**
 * The catalog of available Production Lines (REST-only). Used to auto-select a Line when the URL
 * has no valid `?lineId=` (the seed id is a random `uuid_generate_v4()` not known at build time).
 * No live channel — the catalog is near-static in Phase 1, so a one-shot query is the right fit (§4).
 */
export function useAvailableLines(): UseAvailableLinesResult {
  const { linesReader } = useMonitoringAdapters();
  const query = useQuery({
    queryKey: monitoringKeys.availableLines(),
    queryFn: () => linesReader.listLines(),
  });
  return {
    lines: query.data,
    isPending: query.isPending,
    isError: query.isError,
  };
}
