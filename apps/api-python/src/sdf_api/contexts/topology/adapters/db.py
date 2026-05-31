"""TimescaleDB read adapter for the topology bounded context.

The adapter takes an asyncpg pool, reads the production-line table, and returns
domain read-models — no asyncpg ``Record`` leaks past the boundary (ORM-containment
spirit, ADR-0019). It satisfies the ``ProductionLineReader`` Port Protocol
*structurally*; it does not import ``ports/`` (``adapters-no-upward``, ADR-0023 #6).
The composition root binds it to the Protocol type. The DB-side rename
(``id`` -> ``line_id``, raw uuid -> ``LineId`` / ``FactoryId``) happens here.
"""

from __future__ import annotations

import asyncpg

from sdf_api.contexts.topology.domain.read_models import ProductionLineSummary
from sdf_api.shared_kernel.ids import FactoryId, LineId


class PgProductionLineReader:
    def __init__(self, pool: asyncpg.Pool) -> None:
        self._pool = pool

    async def list_all(self) -> list[ProductionLineSummary]:
        async with self._pool.acquire() as conn:
            rows = await conn.fetch(
                "SELECT id, factory_id, name, isa95_role FROM production_line ORDER BY name",
            )
        return [self._to_domain(row) for row in rows]

    @staticmethod
    def _to_domain(row: asyncpg.Record) -> ProductionLineSummary:
        return ProductionLineSummary(
            line_id=LineId(row["id"]),
            factory_id=FactoryId(row["factory_id"]),
            name=row["name"],
            isa95_role=row["isa95_role"],
        )
