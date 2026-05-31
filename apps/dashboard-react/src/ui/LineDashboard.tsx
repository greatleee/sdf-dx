import type React from "react";

import {
  useAvailableLines,
  useLineOee,
  useLineState,
  useSelectedLineId,
} from "@/contexts/monitoring";

import { LineStatePill } from "./LineStatePill";
import { OeeGauge } from "./OeeGauge";

/** Render data when present, else a transport-error message, else a loading placeholder (§6). */
function AsyncSlot<T>({
  data,
  isError,
  errorLabel,
  errorTestId,
  children,
}: {
  data: T | undefined;
  isError: boolean;
  errorLabel: string;
  errorTestId: string;
  children: (value: T) => React.JSX.Element;
}): React.JSX.Element {
  if (data !== undefined) return children(data);
  if (isError) {
    return (
      <p className="text-sm text-rose-600" data-testid={errorTestId}>
        {errorLabel}
      </p>
    );
  }
  return <p className="text-slate-500">Loading…</p>;
}

/**
 * The live Line state + OEE for one resolved Line. Split out of {@link LineDashboard} so its
 * per-line hooks only run once a `lineId` is known — React hooks must be called unconditionally,
 * so the conditional ("do we have a line yet?") is the parent's mount decision, not a branch
 * inside a hook list (§7). Pure view: reads through application hooks, renders; no IO (§7).
 */
function LineView({ lineId }: { lineId: string }): React.JSX.Element {
  const { snapshot, isError: stateError, live } = useLineState(lineId);
  const { reading, isError: oeeError } = useLineOee(lineId, "5m");

  return (
    <section className="space-y-6" data-testid="line-dashboard">
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <div className="mb-2 flex items-center gap-2">
          <span className="text-sm font-medium text-slate-700">Line state</span>
          {!live && (
            <span
              className="rounded bg-amber-100 px-2 py-0.5 text-xs text-amber-800"
              data-testid="line-state-polling"
            >
              polling (reconnecting)
            </span>
          )}
        </div>
        <AsyncSlot
          data={snapshot}
          isError={stateError}
          errorLabel="Line state unavailable"
          errorTestId="line-state-error"
        >
          {(snap) => <LineStatePill snapshot={snap} />}
        </AsyncSlot>
      </div>

      <div>
        <div className="mb-2 text-sm font-medium text-slate-700">OEE — last 5 minutes</div>
        <AsyncSlot
          data={reading}
          isError={oeeError}
          errorLabel="OEE unavailable"
          errorTestId="oee-error"
        >
          {(value) => <OeeGauge reading={value} />}
        </AsyncSlot>
      </div>
    </section>
  );
}

/**
 * The Phase-1 dashboard: resolves which Line to show (URL `?lineId=` > first available line),
 * then renders {@link LineView} for it. While the line catalog is still loading it shows a
 * placeholder; a catalog transport failure or an empty catalog get their own messages. Pure
 * view — it reads data through application hooks and renders; no IO, no business rules (§7).
 */
export function LineDashboard(): React.JSX.Element {
  const lineId = useSelectedLineId();
  const { lines, isError: linesError } = useAvailableLines();

  if (lineId !== undefined) return <LineView lineId={lineId} />;
  if (linesError) {
    return (
      <p className="text-sm text-rose-600" data-testid="lines-error">
        Lines unavailable
      </p>
    );
  }
  // `lineId === undefined` with no error means: catalog still loading, or loaded but empty.
  // `useSelectedLineId` returns a line id whenever the catalog is non-empty, so undefined here
  // after a successful load implies an empty catalog (§7 — derived-state read, no business rule).
  if (lines !== undefined && lines.length === 0) {
    return (
      <p className="text-slate-500" data-testid="no-lines">
        No lines available
      </p>
    );
  }
  return <p className="text-slate-500">Loading…</p>;
}
