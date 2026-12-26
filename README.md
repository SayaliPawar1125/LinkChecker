# LinkChecker – Website Health Monitoring Tool

## 1. Project Overview

LinkChecker is a web-based application designed to check the availability and health of multiple website URLs. It allows users to enter URLs manually or upload a `.txt` file containing a list of URLs.

The application checks each URL and displays its HTTP status code, response time, final URL after redirects, and a meaningful result message.

The main objective is to identify working, broken, restricted, invalid, duplicate, and error-producing URLs through a simple dashboard.

## 2. Features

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

## 3. Technology Stack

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
- Postman (optional)

## 4. Project Structure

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
│   └── venv/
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
└── README.md
```

## 5. Installation and Execution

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

Activate it on Windows:

```bash
venv\Scripts\activate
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

Open another terminal:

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

## 6. API Documentation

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

**Response:**

The API returns individual URL results and a summary containing the total number of URLs in each status category.

### Result Fields

- `url`: Original URL submitted by the user.
- `final_url`: Final URL after redirects.
- `status_code`: HTTP response status code.
- `status`: URL classification.
- `message`: Explanation of the result.
- `response_time_ms`: Measured response time in milliseconds.

## 7. URL Status Classification

| Status | Description |
|---|---|
| Working | Website returns a successful 2xx response. |
| Broken | Website returns a 4xx client error, except specially classified restricted responses. |
| Restricted | Website returns 401, 403, or 429. |
| Error | Server errors, timeouts, connection failures, or unexpected responses. |
| Invalid | URL does not satisfy the supported URL validation rules. |
| Duplicate | URL has already appeared in the submitted list. |

## 8. Assumptions

- Only HTTP and HTTPS URLs are supported.
- URLs must contain a valid hostname.
- URLs containing embedded credentials are rejected.
- The request timeout is configured to 10 seconds.
- A maximum of 5 redirects is supported.
- A maximum of 5 URL checks are processed concurrently.
- Duplicate detection uses normalized valid URLs.
- Website availability is determined using the HTTP response received by the application.

## 9. Edge Cases Handled

- Empty URL input.
- Invalid URL formats.
- Unsupported protocols such as FTP.
- Duplicate URLs.
- Websites returning HTTP client errors.
- Websites returning HTTP server errors.
- Authentication-restricted websites.
- Request timeouts.
- Connection failures.
- Redirect responses without a Location header.
- Redirect loops or excessive redirects.
- Non-public or unreachable hostnames.
- Individual URL failures without stopping the remaining checks.

## 10. Limitations

- Some websites block automated HTTP requests.
- A website may return an error even when it works normally in a browser.
- JavaScript-dependent websites may require browser-based rendering for accurate verification.
- Login-protected pages cannot be fully verified without authentication.
- Network conditions can affect response times.
- The current implementation does not store historical scan results in a database.
- DNS-based public-host checks provide basic protection but are not a complete production-grade SSRF defense.

## 11. Testing

The application was tested using the following scenarios:

- Multiple valid URL checking.
- Invalid URL validation.
- Duplicate URL detection.
- HTTP redirect handling.
- Timeout exception handling.
- Connection error handling.
- Processing continuation when an individual URL fails.
- Frontend and backend integration.
- TXT file upload and URL scanning.

All tests were performed using the application frontend and Swagger API documentation. Test results were verified during development.



## 12. Future Improvements

- Add historical scan reports.
- Support CSV report exports.
- Add search and filtering for large result lists.
- Improve browser-based website verification.
- Add automated unit and integration tests.
- Improve DNS resolution security for production deployment.

## 13. AI Assistance Disclosure

AI tools were used as development assistance for understanding requirements, troubleshooting errors, reviewing implementation approaches, and preparing project documentation.

The implementation, testing, and final verification were carried out as part of the project development process.
