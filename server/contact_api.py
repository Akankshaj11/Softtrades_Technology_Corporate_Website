from __future__ import annotations

import json
import os
import smtplib
import ssl
from html import escape
from email.message import EmailMessage
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse


DEFAULT_RECIPIENT = os.getenv("RECIPIENT_EMAIL", "support@softtrades.in")


def build_message(payload: dict[str, str]) -> EmailMessage:
    name = payload.get("name", "")
    email = payload.get("email", "")
    company = payload.get("company", "")
    message = payload.get("message", "")

    if not name or not email or not message:
        raise ValueError("name, email, and message are required")

    recipient = os.getenv("RECIPIENT_EMAIL", DEFAULT_RECIPIENT)
    sender_email = os.getenv("SMTP_FROM_EMAIL", os.getenv("SMTP_USER", email))
    company_name = os.getenv("COMPANY_NAME", "Softtrades Technology")
    sender = f"{company_name} Website <{sender_email}>"
    subject_context = company or "New Lead"
    escaped_name = escape(name)
    escaped_email = escape(email)
    escaped_company = escape(company) if company else "Not Provided"
    escaped_message = escape(message).replace("\n", "<br>")

    email_message = EmailMessage()
    email_message["Subject"] = f"New Business Inquiry | {subject_context} | {name}"
    email_message["From"] = sender
    email_message["To"] = recipient
    email_message["Reply-To"] = email
    email_message.set_content(
        "\n".join(
            [
                f"{company_name} - Website Contact Inquiry",
                "",
                f"Name: {name}",
                f"Work Email: {email}",
                f"Company: {company or 'Not Provided'}",
                "",
                "Message:",
                message,
            ]
        )
    )
    email_message.add_alternative(
        f"""
<html>
  <body style=\"font-family: Arial, sans-serif; color: #1f2937; line-height: 1.6;\">
    <h2 style=\"margin: 0 0 12px;\">{escape(company_name)} - Website Contact Inquiry</h2>
    <p style=\"margin: 0 0 16px;\">A new message has been submitted through the website contact form.</p>
    <table style=\"border-collapse: collapse; width: 100%; max-width: 680px; margin-bottom: 16px;\">
      <tr>
        <td style=\"padding: 8px; border: 1px solid #e5e7eb; font-weight: 700; width: 160px;\">Name</td>
        <td style=\"padding: 8px; border: 1px solid #e5e7eb;\">{escaped_name}</td>
      </tr>
      <tr>
        <td style=\"padding: 8px; border: 1px solid #e5e7eb; font-weight: 700;\">Work Email</td>
        <td style=\"padding: 8px; border: 1px solid #e5e7eb;\">{escaped_email}</td>
      </tr>
      <tr>
        <td style=\"padding: 8px; border: 1px solid #e5e7eb; font-weight: 700;\">Company</td>
        <td style=\"padding: 8px; border: 1px solid #e5e7eb;\">{escaped_company}</td>
      </tr>
    </table>
    <p style=\"margin: 0 0 6px; font-weight: 700;\">Message</p>
    <div style=\"padding: 12px; border: 1px solid #e5e7eb; border-radius: 8px; background: #f9fafb;\">{escaped_message}</div>
  </body>
</html>
""",
        subtype="html",
    )

    return email_message


def send_email(payload: dict[str, str]) -> str:
    message = build_message(payload)

    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_user = os.getenv("SMTP_USER")
    smtp_password = os.getenv("SMTP_PASSWORD")
    use_tls = os.getenv("SMTP_USE_TLS", "true").lower() not in {"false", "0", "no"}

    if not smtp_host or not smtp_user or not smtp_password:
        raise RuntimeError("Set SMTP_HOST, SMTP_USER, and SMTP_PASSWORD before sending mail")

    context = ssl.create_default_context()

    with smtplib.SMTP(smtp_host, smtp_port) as client:
      client.ehlo()
      if use_tls:
        client.starttls(context=context)
        client.ehlo()
      client.login(smtp_user, smtp_password)
      client.send_message(message)

    return message["To"]


class ContactRequestHandler(BaseHTTPRequestHandler):
    def _set_headers(self, status_code: int, content_type: str = "application/json") -> None:
        self.send_response(status_code)
        self.send_header("Content-Type", content_type)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_OPTIONS(self) -> None:
        self._set_headers(HTTPStatus.NO_CONTENT)

    def do_GET(self) -> None:
        path = urlparse(self.path).path

        if path == "/" or path == "/api/contact":
            self._set_headers(HTTPStatus.OK)
            self.wfile.write(
                json.dumps(
                    {
                        "ok": True,
                        "service": "contact-api",
                        "message": "Use POST /api/contact to submit the contact form.",
                    }
                ).encode("utf-8")
            )
            return

        self._set_headers(HTTPStatus.NOT_FOUND)
        self.wfile.write(json.dumps({"error": "Not found"}).encode("utf-8"))

    def do_POST(self) -> None:
        if urlparse(self.path).path != "/api/contact":
            self._set_headers(HTTPStatus.NOT_FOUND)
            self.wfile.write(json.dumps({"error": "Not found"}).encode("utf-8"))
            return

        content_length = int(self.headers.get("Content-Length", "0"))
        raw_body = self.rfile.read(content_length).decode("utf-8")

        try:
            payload = json.loads(raw_body)
            recipient = send_email(payload)
        except (json.JSONDecodeError, ValueError, RuntimeError, smtplib.SMTPException) as error:
            self._set_headers(HTTPStatus.BAD_REQUEST)
            self.wfile.write(json.dumps({"error": str(error)}).encode("utf-8"))
            return

        self._set_headers(HTTPStatus.OK)
        self.wfile.write(json.dumps({"ok": True, "recipient": recipient}).encode("utf-8"))

    def log_message(self, format: str, *args: object) -> None:
        return


def main() -> None:
    port = int(os.getenv("PORT", "8000"))
    server = ThreadingHTTPServer(("0.0.0.0", port), ContactRequestHandler)
    print(f"Contact API listening on http://localhost:{port}/api/contact")
    server.serve_forever()


if __name__ == "__main__":
    main()