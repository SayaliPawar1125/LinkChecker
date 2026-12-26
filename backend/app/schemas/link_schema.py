
from pydantic import BaseModel, Field
from typing import Literal


class LinkCheckRequest(BaseModel):
    urls: list[str] = Field(
        ...,
        min_length=1,
        description="List of URLs to check"
    )


class LinkResult(BaseModel):
    url: str
    final_url: str | None = None
    status_code: int | None = None

    status: Literal[
        "working",
        "broken",
        "restricted",
        "error",
        "invalid",
        "duplicate"
    ]

    message: str
    response_time_ms: float | None = None


class LinkCheckSummary(BaseModel):
    total: int
    working: int
    broken: int
    restricted: int
    errors: int
    invalid: int
    duplicates: int


class LinkCheckResponse(BaseModel):
    results: list[LinkResult]
    summary: LinkCheckSummary
