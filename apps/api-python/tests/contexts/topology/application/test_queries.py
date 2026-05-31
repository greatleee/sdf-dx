"""Use-case tests for topology read queries (dataset-backed fakes — rules §10)."""

from __future__ import annotations

from uuid import uuid4

from sdf_api.contexts.topology.application.queries import ListLines, TopologyQueries
from sdf_api.contexts.topology.domain.read_models import ProductionLineSummary
from sdf_api.shared_kernel.ids import FactoryId, LineId
from tests.contexts.topology.fakes import (
    FakeProductionLineReader,
    TopologyInMemoryDataset,
)


def _queries(dataset: TopologyInMemoryDataset) -> TopologyQueries:
    return TopologyQueries(FakeProductionLineReader(dataset))


def _summary(name: str) -> ProductionLineSummary:
    return ProductionLineSummary(
        line_id=LineId(uuid4()),
        factory_id=FactoryId(uuid4()),
        name=name,
        isa95_role="PRODUCTION_LINE",
    )


async def test_list_lines_returns_seeded_lines() -> None:
    dataset = TopologyInMemoryDataset()
    line_a = _summary("Line A")
    line_b = _summary("Line B")
    dataset.production_lines.extend([line_a, line_b])

    lines = await _queries(dataset).list_lines(ListLines())

    assert lines == [line_a, line_b]


async def test_list_lines_returns_empty_when_no_lines() -> None:
    lines = await _queries(TopologyInMemoryDataset()).list_lines(ListLines())
    assert lines == []
