"""In-memory fakes for the topology BC (ADR-0024 — per-BC, dataset-backed).

The fake structurally satisfies the read Port Protocol and reads from a shared
``TopologyInMemoryDataset`` — the same shape a real session-bound adapter has, so
use-case tests assert on dataset state / returned values, never on calls
(rules §10). Working in-memory implementations only; no mock library.
"""

from __future__ import annotations

from dataclasses import dataclass, field

from sdf_api.contexts.topology.domain.read_models import ProductionLineSummary


@dataclass
class TopologyInMemoryDataset:
    production_lines: list[ProductionLineSummary] = field(default_factory=list)


class FakeProductionLineReader:
    def __init__(self, dataset: TopologyInMemoryDataset) -> None:
        self._dataset = dataset

    async def list_all(self) -> list[ProductionLineSummary]:
        return list(self._dataset.production_lines)
