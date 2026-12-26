
import asyncio
import ipaddress
import socket
import time

from urllib.parse import urlsplit, urljoin

import httpx

from app.utils.url_validator import validate_url
from app.schemas.link_schema import LinkResult


TIMEOUT = 10
MAX_REDIRECTS = 5


async def is_public_host(hostname: str) -> bool:
    """Check that the hostname resolves only to public IP addresses."""

    try:
        try:
            addresses = [ipaddress.ip_address(hostname)]
        except ValueError:
            records = await asyncio.to_thread(
                socket.getaddrinfo,
                hostname,
                None,
                type=socket.SOCK_STREAM
            )

            addresses = list({
                ipaddress.ip_address(record[4][0])
                for record in records
            })

        return bool(addresses) and all(
            address.is_global for address in addresses
        )

    except (ValueError, OSError):
        return False


def classify_response(status_code: int) -> tuple[str, str]:

    if 200 <= status_code < 300:
        return "working", "Website is accessible"

    if status_code in (401, 403):
        return "restricted", "Authentication required or access denied"

    if status_code == 429:
        return "restricted", "Website rate-limited the request"

    if 400 <= status_code < 500:
        return "broken", "Client error: requested resource is unavailable"

    if 500 <= status_code < 600:
        return "error", "Website server encountered an error"

    return "error", f"Unexpected HTTP status: {status_code}"


async def check_link(url: str) -> LinkResult:

    valid, normalized_url, message = validate_url(url)

    if not valid:
        return LinkResult(
            url=url,
            status="invalid",
            message=message
        )

    current_url = normalized_url
    start_time = time.perf_counter()

    try:
        async with httpx.AsyncClient(
            timeout=TIMEOUT,
            follow_redirects=False,
            headers={"User-Agent": "LinkGuard/1.0"}
        ) as client:

            for redirect_count in range(MAX_REDIRECTS + 1):

                hostname = urlsplit(current_url).hostname

                if not hostname or not await is_public_host(hostname):
                    return LinkResult(
                        url=url,
                        status="error",
                        message="URL points to a non-public or unreachable host"
                    )

                response = await client.get(
                    current_url,
                    follow_redirects=False
                )

                status_code = response.status_code

                if status_code in (301, 302, 303, 307, 308):

                    location = response.headers.get("location")

                    if not location:
                        return LinkResult(
                            url=url,
                            status="error",
                            status_code=status_code,
                            message="Redirect response has no Location header"
                        )

                    if redirect_count == MAX_REDIRECTS:
                        return LinkResult(
                            url=url,
                            status="error",
                            status_code=status_code,
                            message="Maximum redirect limit exceeded"
                        )

                    current_url = urljoin(current_url, location)

                    valid, current_url, redirect_message = validate_url(
                        current_url
                    )

                    if not valid:
                        return LinkResult(
                            url=url,
                            status="error",
                            status_code=status_code,
                            message=f"Invalid redirect destination: {redirect_message}"
                        )

                    continue

                result_status, result_message = classify_response(
                    status_code
                )

                return LinkResult(
                    url=url,
                    final_url=str(response.url),
                    status_code=status_code,
                    status=result_status,
                    message=result_message,
                    response_time_ms=round(
                        (time.perf_counter() - start_time) * 1000, 2
                    )
                )

    except httpx.TimeoutException:
        return LinkResult(
            url=url,
            status="error",
            message=f"Website did not respond within {TIMEOUT} seconds"
        )

    except httpx.RequestError as exc:
        return LinkResult(
            url=url,
            status="error",
            message=f"Connection error: {type(exc).__name__}"
        )

    except Exception as exc:
        return LinkResult(
            url=url,
            status="error",
            message=f"Unexpected error: {type(exc).__name__}"
        )
