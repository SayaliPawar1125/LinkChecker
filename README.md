# LinkChecker – Website Health Monitoring Tool

## 1. Project Overview

LinkChecker is a web-based application that checks multiple website URLs and generates a useful report showing their availability.

Users can enter URLs manually through a text area or upload a `.txt` file containing multiple URLs.

The application checks each URL and displays its HTTP status code, response time, final URL after redirects, and a meaningful explanation.

The tool identifies working, broken, restricted, invalid, duplicate, and error-producing URLs. It also provides a summary of the results.

## 2. Questions Before Starting

Before developing this tool, I would ask the following questions:

1. What should be considered a working website: a successful HTTP response or a completely loaded webpage?
2. What timeout duration should be used for each URL request?
3. Should the tool automatically follow website redirects?
4. How should login-protected websites be classified?
5. Should duplicate URLs be checked again or identified separately?
6. What information should be included in the generated report?
7. Should the tool continue checking the remaining URLs if one request fails?

These questions help clarify the expected behaviour and avoid incorrect assumptions during development.

## 3. Decisions and Assumptions

Since some requirements were intentionally left open, I made the following decisions.

### Definition of a Working Website

A website is considered working when it returns a successful HTTP 2xx response.

The tool checks HTTP availability rather than verifying whether the complete webpage renders correctly in a browser.

### Request Timeout

A timeout of 10 seconds is configured for HTTP requests.

If a website does not respond within the configured timeout, the request is classified as an error. This prevents an unresponsive website from unnecessarily delaying the remaining checks.

### Redirect Handling

The tool automatically follows HTTP redirects up to a maximum of 5 redirects.

The final destination URL is recorded in the `final_url` field. This allows users to identify whether a website has moved to another address.

### Login-Protected Websites

The tool does not attempt to log in or bypass authentication.

- HTTP 401: Classified as restricted.
- HTTP 403: Classified as restricted.
- HTTP 429: Classified as restricted because of rate limiting.

A restricted result does not necessarily mean the website is broken. It may require authentication, permissions, or a different access policy.

### Duplicate URLs

Duplicate detection is performed using normalized valid URLs. Repeated URLs are identified separately instead of being checked again.

### Concurrent Processing

A maximum of 5 URL checks are processed concurrently to improve performance while limiting simultaneous requests.

### Supported URLs

Only HTTP and HTTPS URLs are supported. URLs containing invalid hostnames or embedded credentials are rejected.

## 4. Features

- Check multiple website URLs at once.
- Enter URLs manually using a text area.
- Upload URL lists through `.txt` files.
- Validate URL formats before checking.
- Detect duplicate URLs.
- Follow HTTP redirects and capture final URLs.
- Measure website response time.
- Handle request timeouts and connection errors.
- Display HTTP status codes and meaningful messages.
- Show a summary of scan results.
- Continue processing other URLs when an individual check fails.

## 5. Technology Stack

### Frontend
- React
- TypeScript
- Bootstrap 5
- Bootstrap Icons
- CSS

### Backend
- Python
- FastAPI
- HTTPX
- Pydantic
- Uvicorn

### Development Tools
- Visual Studio Code
- Git and GitHub
- Swagger UI

## 6. Project Structure

```text
LinkChecker/
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── __init__.py
│   │   └── main.py
│   │
│   ├── requirements.txt
│   └── test_validator.py
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── services/
│   │   ├── types/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── main.tsx
│   └── package.json
│
├── reports/
├── samples/
│   └── sample_urls.txt
│
├── .gitignore
└── README.md
```

## 7. Installation and Execution

### Prerequisites

- Python 3.10 or later
- Node.js and npm
- Git

### Backend Setup

Open a terminal and navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows PowerShell:

```powershell
.\venv\Scripts\Activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend server:

```bash
uvicorn app.main:app --reload
```

Backend URL:

http://127.0.0.1:8000

Swagger API documentation:

http://127.0.0.1:8000/docs

### Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the local frontend URL displayed in the terminal, usually:

http://localhost:5173

## 8. API Documentation

### Check Multiple URLs

**Endpoint:**

```http
POST /api/links/check
```

**Request Body:**

```json
{
  "urls": [
    "https://google.com",
    "https://example.com",
    "https://github.com"
  ]
}
```

The API returns individual URL results and a summary of the status categories.

### Result Fields

- `url`: Original URL submitted by the user.
- `final_url`: Final URL after redirects.
- `status_code`: HTTP response status code.
- `status`: URL classification.
- `message`: Explanation of the result.
- `response_time_ms`: Measured response time in milliseconds.

## 9. URL Status Classification

| Status | Description |
|---|---|
| Working | Website returns a successful 2xx response. |
| Broken | Website returns a 4xx client error, except restricted responses. |
| Restricted | Website returns 401, 403, or 429. |
| Error | Server errors, timeouts, connection failures, or unexpected responses. |
| Invalid | URL does not satisfy supported URL validation rules. |
| Duplicate | URL has already appeared in the submitted list. |

## 10. Edge Cases Tested and Handled

The following scenarios were checked during development or handled by the implementation:

| Scenario | Expected behaviour |
|---|---|
| Multiple valid URLs | Check each URL and display results. |
| Invalid URL format | Classify as invalid. |
| Unsupported FTP protocol | Reject as invalid. |
| Duplicate URLs | Identify repeated URLs separately. |
| HTTP client errors | Classify according to status rules. |
| HTTP server errors | Classify as error. |
| Authentication-restricted websites | Classify as restricted for 401/403 responses. |
| Request timeout | Handle timeout without stopping other checks. |
| Connection failure | Display an error for the affected URL. |
| Redirect responses | Follow redirects and record final URL. |
| Redirect without Location header | Handle the unsuccessful redirect response. |
| Excessive redirects or redirect loops | Stop after the configured redirect limit. |
| Non-public or unreachable hostnames | Reject or report according to hostname validation and connection handling. |
| One URL fails | Continue checking the remaining URLs. |
| TXT file upload | Read and check URLs from the uploaded file. |

**Testing note:** Timeout exception handling was verified using a temporarily reduced timeout configuration during development. The normal configured timeout was restored to 10 seconds afterward. Not every listed edge case was independently tested with a live website.

## 11. Can a Link Fail in This Tool but Work in a Browser?

Yes. A link can fail in LinkChecker but still work normally in someone's browser.

Possible reasons include:

- Some websites block automated HTTP requests or bots.
- Websites may require authentication or an active login session.
- Browser requests may contain cookies or headers that the tool does not send.
- JavaScript-dependent websites may need browser-based rendering.
- Network restrictions, firewalls, or temporary connectivity problems may affect automated requests.

Therefore, LinkChecker checks HTTP accessibility and does not guarantee that every website will load successfully in every browser.

## 12. Limitations

- Some websites block automated HTTP requests.
- JavaScript-dependent websites may require browser-based rendering.
- Login-protected pages cannot be fully verified without authentication.
- Network conditions can affect response times.
- Historical scan results are not stored in a database.
- DNS-based public-host checks provide basic protection but are not a complete production-grade SSRF defense.

## 13. Future Improvements

With more development time, I would consider:

- Adding historical scan reports.
- Supporting CSV report exports.
- Adding search and filtering for large result lists.
- Improving browser-based website verification.
- Adding automated unit and integration tests.
- Improving DNS resolution security for production deployment.

## 14. AI Assistance Disclosure

AI tools were used as development assistance for understanding requirements, troubleshooting errors, reviewing implementation approaches, and preparing project documentation.

The implementation, testing, and final verification were carried out as part of the project development process.
