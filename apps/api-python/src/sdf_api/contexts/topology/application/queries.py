"""Topology read use cases: list the production lines (line discovery).

BC-local application layer: depends only on this BC's ports and domain — never on
adapters (``composition-only-imports-adapters``, ADR-0023 #7). The composition
root injects a concrete adapter that satisfies the Port Protocol structurally.
"""

from __future__ import annotations

from dataclasses import dataclass

from sdf_api.contexts.topology.domain.read_models import ProductionLineSummary
from sdf_api.contexts.topology.ports.production_line import ProductionLineReader


@dataclass(frozen=True, slots=True)
class ListLines:
    """List every production line. Phase 1 has a single implicit factory, so the
    query carries no fields — the factory scope is implicit."""


class TopologyQueries:
    def __init__(self, lines: ProductionLineReader) -> None:
        self._lines = lines

    async def list_lines(self, query: ListLines) -> list[ProductionLineSummary]:
        return await self._lines.list_all()
