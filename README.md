# Welcome to your Lovable project

TODO: Document your project here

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
- `RECIPIENT_EMAIL` (defaults to `support@softtrades.in`)
