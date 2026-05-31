"""Query read-models for the topology bounded context.

These are the projection types the read-side ports return: pure, frozen value
objects assembled by the DB adapters from query rows and consumed by the
application / composition layers. They live in ``domain/`` because that is the one
layer that ports, adapters, and application may all import without breaching the
``adapters-no-upward`` / ``composition-only-imports-adapters`` contracts
(ADR-0023 #6 / #7).

A read-model is *not* the ``ProductionLine`` aggregate (``domain/line.py``): it is
a flat, invariant-free projection sized for one query — line discovery. ``name``
and ``isa95_role`` are carried verbatim from their DB columns (``isa95_role`` is
CHECK-constrained at the table), so a plain ``str`` matches the read-model-is-dumb
intent — no enum, no validation here.
"""

from __future__ import annotations

from dataclasses import dataclass

from sdf_api.shared_kernel.ids import FactoryId, LineId


@dataclass(frozen=True, slots=True)
class ProductionLineSummary:
    """A flat projection of a production line, for the line-discovery query."""

    line_id: LineId
    factory_id: FactoryId
    name: str
    isa95_role: str
