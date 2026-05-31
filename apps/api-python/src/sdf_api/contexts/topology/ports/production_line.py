"""Read port: the production lines in the topology (ADR-0022 — one Port per file)."""

from __future__ import annotations

from typing import Protocol

from sdf_api.contexts.topology.domain.read_models import ProductionLineSummary


class ProductionLineReader(Protocol):
    """Lists every :class:`ProductionLineSummary` in the topology."""

    async def list_all(self) -> list[ProductionLineSummary]: ...
