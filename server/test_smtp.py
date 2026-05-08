import os
import ssl
import smtplib
from email.message import EmailMessage
from dotenv import load_dotenv
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[1]
load_dotenv(PROJECT_ROOT / ".env")

smtp_host = os.getenv("SMTP_HOST")
smtp_port = int(os.getenv("SMTP_PORT", "465"))
smtp_user = os.getenv("SMTP_USER")
smtp_password = os.getenv("SMTP_PASSWORD")
recipient = os.getenv("RECIPIENT_EMAIL") or smtp_user
from_email = os.getenv("SMTP_FROM_EMAIL") or smtp_user
use_tls = os.getenv("SMTP_USE_TLS", "true").lower() not in {"false", "0", "no"}

if not smtp_host or not smtp_user or not smtp_password:
    raise RuntimeError("Please configure SMTP_HOST, SMTP_USER and SMTP_PASSWORD in the .env file before running this test")

context = ssl.create_default_context()

message = EmailMessage()
message["Subject"] = "Test Email from Softtrades Contact Form"
message["From"] = from_email
message["To"] = recipient
message.set_content("This is a test message to verify SMTP configuration for the Softtrades contact form.")

print(f"Connecting to {smtp_host}:{smtp_port} (TLS={use_tls})...")
if smtp_port == 465:
    server = smtplib.SMTP_SSL(smtp_host, smtp_port, context=context)
else:
    server = smtplib.SMTP(smtp_host, smtp_port)

with server:
    server.ehlo()
    if use_tls and smtp_port != 465:
        server.starttls(context=context)
        server.ehlo()
    server.login(smtp_user, smtp_password)
    print("LOGIN SUCCESS")
    server.send_message(message)
    print(f"Test email sent to {recipient}")