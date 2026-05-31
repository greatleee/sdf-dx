import { zGetApiV1LinesResponse } from "@sdf/contracts/zod";

import type { ProductionLine } from "../domain/production-line";
import type { LinesReader } from "../ports/lines-reader";
import { productionLineFromWire } from "./mappers";

/**
 * REST adapter for the line-catalog API (`HttpLinesReader`, role-prefixed per §8).
 *
 * The response is parsed through the generated Zod (the boundary schema, ADR-0028) and each item
 * mapped to a domain type — never cast (§3). A non-2xx status or a parse failure is a *transport*
 * failure and throws (§6); TanStack Query turns it into `error` + retry.
 *
 * `baseUrl` defaults to "" so the browser resolves the path against the page origin (Vite proxies
 * `/api` to the API in dev); tests pass an absolute origin so Node's fetch can build the URL.
 */
export class HttpLinesReader implements LinesReader {
  constructor(private readonly baseUrl: string = "") {}

  async listLines(): Promise<ProductionLine[]> {
    const res = await fetch(`${this.baseUrl}/api/v1/lines`);
    if (!res.ok) throw new Error(`GET lines failed: HTTP ${String(res.status)}`);
    return zGetApiV1LinesResponse.parse(await res.json()).map(productionLineFromWire);
  }
}
