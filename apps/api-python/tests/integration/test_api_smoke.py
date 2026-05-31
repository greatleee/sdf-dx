"""Smoke tests for the FastAPI composition root.

The construction test runs anywhere (no lifespan, no DB). The lifespan-backed
tests enter the TestClient context, which runs the lifespan — that needs a
reachable ``PG_DSN`` (``docker compose up``), so they are opt-in via
``--integration``.
"""

from __future__ import annotations

import pytest
from fastapi.testclient import TestClient

from sdf_api.app import create_app


def test_app_exposes_health_routes() -> None:
    app = create_app()
    paths = {getattr(route, "path", None) for route in app.routes}
    assert "/healthz" in paths
    assert "/readyz" in paths


@pytest.mark.integration
def test_healthz_ok() -> None:
    with TestClient(create_app()) as client:
        response = client.get("/healthz")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


@pytest.mark.integration
def test_list_lines_returns_array() -> None:
    """``GET /api/v1/lines`` returns 200 + a JSON array of lines.

    Runs against the live ``PG_DSN`` (``docker compose up`` seeds at least one
    line via ``infra/timescale/init/005_seed.sql``). When a line is present every
    element carries the contract shape ``{id, name, factoryId, isa95Role}``.
    """
    with TestClient(create_app()) as client:
        response = client.get("/api/v1/lines")
    assert response.status_code == 200
    body = response.json()
    assert isinstance(body, list)
    for line in body:
        assert line.keys() == {"id", "name", "factoryId", "isa95Role"}
