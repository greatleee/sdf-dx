import { useAvailableLines } from "./use-available-lines";

const LINE_ID_PARAM = "lineId";

/** 8-4-4-4-12 hex UUID shape; permissive on version/variant so any contract-valid id passes. */
const UUID_SHAPE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Documented nil-UUID sentinel. It is the OpenAPI/Zod-valid placeholder used by fakes and tests;
 * it is *not* returned by {@link useSelectedLineId} anymore (auto-select supersedes it). Kept
 * exported for tests / back-compat and as the canonical "no real line yet" value.
 */
export const DEFAULT_LINE_ID = "00000000-0000-0000-0000-000000000000";

/**
 * The selected Line id, with auto-select fallback. Precedence:
 *   URL `?lineId=` (UUID-shaped) > first available line > undefined (still loading / none).
 *
 * The URL search params are the source of truth for shareable view state (ADR-0030); when the URL
 * carries no valid id, the line catalog (`useAvailableLines`) is discovered and its first line is
 * auto-selected, so the dashboard resolves against the randomly-seeded production id (not known at
 * build time). Returns `undefined` while the catalog is still loading or is empty — the caller
 * renders a loading/empty state and avoids issuing reads for a non-existent line. Reads `window`
 * here in the shell, never in `domain/` (§2/§12).
 *
 * This calls a hook, so it is itself a hook (`use*`) — it must run unconditionally in the caller.
 */
export function useSelectedLineId(): string | undefined {
  // `??` alone would let `?lineId=` (empty string) or arbitrary text flow into query keys and
  // adapter URLs — `get` returns "" (not null) for an empty param. Require a UUID-shaped value.
  const raw = new URLSearchParams(window.location.search).get(LINE_ID_PARAM)?.trim();
  const { lines } = useAvailableLines();
  if (raw !== undefined && UUID_SHAPE.test(raw)) return raw;
  const first = lines?.[0];
  if (first !== undefined) return first.id;
  return undefined;
}
