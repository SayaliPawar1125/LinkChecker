
from app.utils.url_validator import validate_url

test_urls = [
    "https://google.com",
    "http://example.com",
    "ftp://example.com",
    "hello world",
    "https://",
    "",
    "https://user:pass@example.com"
]

for url in test_urls:
    valid, normalized, message = validate_url(url)

    print(f"\nURL: {url}")
    print(f"Valid: {valid}")
    print(f"Normalized: {normalized}")
    print(f"Message: {message}")
