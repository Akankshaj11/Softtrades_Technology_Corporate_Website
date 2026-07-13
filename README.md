# Welcome to your Lovable project

TODO: Document your project here

## Job posting process

Use the protected jobs API to add new openings to the careers page.

### 1) Start the backend

Run the Python API from the project root:

```powershell
& .\.venv\Scripts\python.exe server\contact_api.py
```

### 2) Use the job posting endpoint

Send a `POST` request to:

```text
http://127.0.0.1:8000/api/jobs
```

Required headers:

- `Content-Type: application/json`
- `x-admin-key: jerry11_11111`

### 3) Request body example

```json
{
	"title": "Engineer",
	"description": "Build and maintain scalable APIs.",
	"experienceLevels": ["Experienced"],
	"locations": ["Bangalore"],
	"workMode": "Hybrid",
	"jobType": "Full-time",
	"rolesAndResponsibilities": "Design APIs\nOptimize performance\nCode reviews",
	"skills": ["Node.js", "Python", "PostgreSQL", "Docker"],
	"openings": 1,
	"applicationDeadline": "2026-06-12",
	"isActive": true
}
```

### 4) Admin form option

You can also open the protected admin page in the app and submit the same data through the form.

### 5) Notes

- `applicationDeadline` is optional, but if provided it appears on the careers page.
- The careers page shows the job only when `isActive` is `true`.
- If MongoDB is unavailable, the API falls back to `public/jobs.json`.

## Contact form email delivery

The contact form now posts to a small Python API at `http://localhost:8000/api/contact`.

Run the API with:

`d:\Softtrades\softtrades_corporate_web\softtrades-technology-corporate-website\.venv\Scripts\python.exe server/contact_api.py`

environment variables for sending mail:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASSWORD`
- `SMTP_FROM_EMAIL` (optional)
- `RECIPIENT_EMAIL` (defaults to `hello@softtradestech.com`)
