import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";

import { HttpLinesReader } from "./http-lines-reader";

// Node's fetch needs an absolute URL; MSW matches on path, so any origin works.
const ORIGIN = "http://api.test";
const LINE = "11111111-1111-4111-8111-111111111111";
const FACTORY = "22222222-2222-4222-8222-222222222222";

const server = setupServer();
beforeAll(() => {
  server.listen({ onUnhandledRequest: "error" });
});
afterEach(() => {
  server.resetHandlers();
});
afterAll(() => {
  server.close();
});

describe("HttpLinesReader", () => {
  it("parses + maps a line list response", async () => {
    server.use(
      http.get("*/api/v1/lines", () =>
        HttpResponse.json([
          { id: LINE, name: "Line A", factoryId: FACTORY, isa95Role: "PRODUCTION_LINE" },
        ]),
      ),
    );
    const reader = new HttpLinesReader(ORIGIN);
    await expect(reader.listLines()).resolves.toEqual([
      { id: LINE, name: "Line A", factoryId: FACTORY, isa95Role: "PRODUCTION_LINE" },
    ]);
  });

  it("throws on a non-2xx response (transport failure, §6)", async () => {
    server.use(http.get("*/api/v1/lines", () => new HttpResponse(null, { status: 500 })));
    const reader = new HttpLinesReader(ORIGIN);
    await expect(reader.listLines()).rejects.toThrow(/HTTP 500/);
  });

  it("throws when the response violates the contract (boundary parse failure, §6)", async () => {
    server.use(
      http.get("*/api/v1/lines", () =>
        HttpResponse.json([{ id: LINE, name: "Line A", factoryId: FACTORY, isa95Role: "MELTING" }]),
      ),
    );
    const reader = new HttpLinesReader(ORIGIN);
    await expect(reader.listLines()).rejects.toThrow();
  });
});
