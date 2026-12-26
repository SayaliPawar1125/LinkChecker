
from urllib.parse import urlsplit, urlunsplit


def validate_url(url: str) -> tuple[bool, str, str]:
    """
    Validate URL format and return:
    (is_valid, normalized_url, message)
    """

    url = url.strip()

    # Check empty input
    if not url:
        return False, "", "URL cannot be empty"

    try:
        parsed = urlsplit(url)

        # Check whether protocol is provided
        if not parsed.scheme:
            return (
                False,
                "",
                "URL must start with http:// or https://"
            )

        # Only HTTP and HTTPS are supported
        if parsed.scheme.lower() not in ("http", "https"):
            return (
                False,
                "",
                "Only HTTP and HTTPS URLs are supported"
            )

        # Check hostname
        if not parsed.hostname:
            return (
                False,
                "",
                "URL must contain a valid hostname"
            )

        # Reject whitespace in hostname
        if any(char.isspace() for char in parsed.hostname):
            return (
                False,
                "",
                "Hostname contains invalid whitespace"
            )

        # Reject URLs containing credentials
        if parsed.username or parsed.password:
            return (
                False,
                "",
                "URLs containing credentials are not allowed"
            )

        # Validate port number
        port = parsed.port

        if port is not None and not (1 <= port <= 65535):
            return False, "", "Invalid port number"

        # Normalize scheme and hostname
        scheme = parsed.scheme.lower()
        hostname = parsed.hostname.lower()

        # Handle IPv6 addresses
        if ":" in hostname:
            hostname = f"[{hostname}]"

        # Remove default ports
        if port is not None:
            if not (
                (scheme == "http" and port == 80)
                or (scheme == "https" and port == 443)
            ):
                hostname = f"{hostname}:{port}"

        # Remove fragments because they are not sent to servers
        normalized_url = urlunsplit((
            scheme,
            hostname,
            parsed.path or "/",
            parsed.query,
            ""
        ))

        return True, normalized_url, "Valid URL"

    except ValueError:
        return False, "", "Malformed URL"

    except Exception:
        return False, "", "Unexpected URL validation error"
