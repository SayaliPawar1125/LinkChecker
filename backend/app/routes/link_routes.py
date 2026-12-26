
import asyncio
from collections import Counter

from fastapi import APIRouter

from app.schemas.link_schema import (
    LinkCheckRequest,
    LinkCheckResponse,
    LinkCheckSummary,
    LinkResult
)

from app.services.link_checker import check_link
from app.utils.url_validator import validate_url

router = APIRouter(prefix="/api/links", tags=["Link Checker"])

MAX_CONCURRENT_CHECKS = 5


@router.post("/check", response_model=LinkCheckResponse)
async def check_multiple_links(request: LinkCheckRequest):

    semaphore = asyncio.Semaphore(MAX_CONCURRENT_CHECKS)
    seen_urls = set()
    tasks = []
    duplicate_positions = set()

    for index, original_url in enumerate(request.urls):

        valid, normalized_url, message = validate_url(original_url)

        if valid and normalized_url in seen_urls:
            duplicate_positions.add(index)
            tasks.append(None)
            continue

        if valid:
            seen_urls.add(normalized_url)

        async def limited_check(url=original_url):
            async with semaphore:
                return await check_link(url)

        tasks.append(limited_check())

    checked_results = await asyncio.gather(
        *(task for task in tasks if task is not None)
    )

    checked_iterator = iter(checked_results)
    results = []

    for index, task in enumerate(tasks):

        if index in duplicate_positions:
            results.append(
                LinkResult(
                    url=request.urls[index],
                    status="duplicate",
                    message="Duplicate URL. Already checked."
                )
            )
        else:
            results.append(next(checked_iterator))

    counts = Counter(result.status for result in results)

    summary = LinkCheckSummary(
        total=len(results),
        working=counts["working"],
        broken=counts["broken"],
        restricted=counts["restricted"],
        errors=counts["error"],
        invalid=counts["invalid"],
        duplicates=counts["duplicate"]
    )

    return LinkCheckResponse(
        results=results,
        summary=summary
    )
