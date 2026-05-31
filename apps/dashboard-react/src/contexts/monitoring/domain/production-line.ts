/**
 * Monitoring domain — Production Line catalog type.
 *
 * Pure TypeScript: no React, no IO, no Zod (boundary-only, §2/§3). Mirrors the ubiquitous
 * language in `docs/spec/GLOSSARY.md` ("Production Line", ISA-95). The wire/boundary schema
 * (generated Zod) is separate and lives only in `adapters/`; the mapper there produces this
 * plain type.
 *
 * This is a *topology*-sourced catalog read (the backend serves it from the topology context),
 * consumed by the monitoring view in Phase 1 to discover which Line to show. It lives in the
 * monitoring BC now (FE Phase-1 BC scope is monitoring, §1); it is to be promoted to a FE
 * `topology` BC in Phase 2 alongside the multi-line picker.
 */
export interface ProductionLine {
  id: string;
  name: string;
  factoryId: string;
  isa95Role: string;
}
