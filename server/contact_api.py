from __future__ import annotations

import json
import os
import smtplib
import ssl
from datetime import datetime, timezone
from email.message import EmailMessage
from functools import lru_cache
from hmac import compare_digest
from html import escape
from pathlib import Path
from typing import Any

from bson import ObjectId
from flask import Flask, jsonify, request
from dotenv import load_dotenv
from pymongo import ASCENDING, DESCENDING, MongoClient
from pymongo.errors import ServerSelectionTimeoutError


app = Flask(__name__)

PROJECT_ROOT = Path(__file__).resolve().parents[1]
load_dotenv(PROJECT_ROOT / ".env")

DEFAULT_RECIPIENT = os.getenv("RECIPIENT_EMAIL", "support@softtrades.in")
ADMIN_SECRET = os.getenv("ADMIN_SECRET", "")
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
MONGO_DB_NAME = os.getenv("MONGO_DB_NAME", "softtrades")
MONGO_JOB_COLLECTION = os.getenv("MONGO_JOB_COLLECTION", "jobs")
MONGO_SERVER_TIMEOUT_MS = int(os.getenv("MONGO_SERVER_TIMEOUT_MS", "2000"))
LOCAL_JOBS_FILE = PROJECT_ROOT / "public" / "jobs.json"


def _normalize_tags(value: Any) -> list[str]:
    if isinstance(value, list):
        return [str(item).strip() for item in value if str(item).strip()]

    if isinstance(value, str):
        parts = value.replace("\r", "\n").replace(",", "\n").split("\n")
        return [part.strip() for part in parts if part.strip()]

    return []


def _parse_deadline(value: Any) -> datetime | None:
    if value in (None, ""):
        return None

    if isinstance(value, datetime):
        return value.astimezone(timezone.utc)

    if isinstance(value, str):
        try:
            parsed = datetime.fromisoformat(value)
        except ValueError as error:
            raise ValueError("applicationDeadline must be a valid ISO date") from error

        if parsed.tzinfo is None:
            return parsed.replace(tzinfo=timezone.utc)

        return parsed.astimezone(timezone.utc)

    raise ValueError("applicationDeadline must be a date string or empty")


def _serialize_document(document: dict[str, Any]) -> dict[str, Any]:
    serialized = dict(document)
    serialized["_id"] = str(serialized["_id"])

    for key in ("createdAt", "updatedAt", "applicationDeadline"):
        value = serialized.get(key)
        if isinstance(value, datetime):
            serialized[key] = value.astimezone(timezone.utc).isoformat()

    return serialized


def _load_local_jobs() -> list[dict[str, Any]]:
    if not LOCAL_JOBS_FILE.exists():
        return []

    try:
        with LOCAL_JOBS_FILE.open("r", encoding="utf-8") as file_handle:
            jobs = json.load(file_handle)
            return jobs if isinstance(jobs, list) else []
    except (OSError, json.JSONDecodeError):
        return []


def _save_local_jobs(jobs: list[dict[str, Any]]) -> None:
    LOCAL_JOBS_FILE.parent.mkdir(parents=True, exist_ok=True)
    with LOCAL_JOBS_FILE.open("w", encoding="utf-8") as file_handle:
        json.dump([_serialize_document(job) for job in jobs], file_handle, indent=2, ensure_ascii=False)


def _normalize_local_job(job: dict[str, Any]) -> dict[str, Any]:
    normalized = dict(job)
    normalized.setdefault("_id", str(ObjectId()))
    normalized.setdefault("isActive", True)
    return normalized


# DEPRECATED: Email sending moved to frontend with EmailJS
# def _build_message(payload: dict[str, str]) -> EmailMessage:
#     name = payload.get("name", "")
#     email = payload.get("email", "")
#     company = payload.get("company", "")
#     message = payload.get("message", "")
#
#     if not name or not email or not message:
#         raise ValueError("name, email, and message are required")
#
#     recipient = os.getenv("RECIPIENT_EMAIL", DEFAULT_RECIPIENT)
#     sender_email = os.getenv("SMTP_FROM_EMAIL", os.getenv("SMTP_USER", email))
#     company_name = os.getenv("COMPANY_NAME", "Softtrades Technology")
#     sender = f"{company_name} Website <{sender_email}>"
#     subject_context = company or "New Lead"
#
#     escaped_name = escape(name)
#     escaped_email = escape(email)
#     escaped_company = escape(company) if company else "Not Provided"
#     escaped_message = escape(message).replace("\n", "<br>")
#
#     email_message = EmailMessage()
#     email_message["Subject"] = f"New Business Inquiry | {subject_context} | {name}"
#     email_message["From"] = sender
#     email_message["To"] = recipient
#     email_message["Reply-To"] = email
#     email_message.set_content(
#         "\n".join(
#             [
#                 f"{company_name} - Website Contact Inquiry",
#                 "",
#                 f"Name: {name}",
#                 f"Work Email: {email}",
#                 f"Company: {company or 'Not Provided'}",
#                 "",
#                 "Message:",
#                 message,
#             ]
#         )
#     )
#     email_message.add_alternative(
#         f"""
# <html>
#   <body style="font-family: Arial, sans-serif; color: #1f2937; line-height: 1.6;">
#     <h2 style="margin: 0 0 12px;">{escape(company_name)} - Website Contact Inquiry</h2>
#     <p style="margin: 0 0 16px;">A new message has been submitted through the website contact form.</p>
#     <table style="border-collapse: collapse; width: 100%; max-width: 680px; margin-bottom: 16px;">
#       <tr>
#         <td style="padding: 8px; border: 1px solid #e5e7eb; font-weight: 700; width: 160px;">Name</td>
#         <td style="padding: 8px; border: 1px solid #e5e7eb;">{escaped_name}</td>
#       </tr>
#       <tr>
#         <td style="padding: 8px; border: 1px solid #e5e7eb; font-weight: 700;">Work Email</td>
#         <td style="padding: 8px; border: 1px solid #e5e7eb;">{escaped_email}</td>
#       </tr>
#       <tr>
#         <td style="padding: 8px; border: 1px solid #e5e7eb; font-weight: 700;">Company</td>
#         <td style="padding: 8px; border: 1px solid #e5e7eb;">{escaped_company}</td>
#       </tr>
#     </table>
#     <p style="margin: 0 0 6px; font-weight: 700;">Message</p>
#     <div style="padding: 12px; border: 1px solid #e5e7eb; border-radius: 8px; background: #f9fafb;">{escaped_message}</div>
#   </body>
# </html>
# """,
#         subtype="html",
#     )
#
#     return email_message


# DEPRECATED: Email sending moved to frontend with EmailJS
# def _send_email(payload: dict[str, str]) -> str:
#     message = _build_message(payload)
#
#     smtp_host = os.getenv("SMTP_HOST")
#     smtp_port = int(os.getenv("SMTP_PORT", "587"))
#     smtp_user = os.getenv("SMTP_USER")
#     smtp_password = os.getenv("SMTP_PASSWORD")
#     use_tls = os.getenv("SMTP_USE_TLS", "true").lower() not in {"false", "0", "no"}
#
#     if not smtp_host or not smtp_user or not smtp_password:
#         raise RuntimeError("Set SMTP_HOST, SMTP_USER, and SMTP_PASSWORD before sending mail")
#
#     context = ssl.create_default_context()
#
#     with smtplib.SMTP(smtp_host, smtp_port) as client:
#         client.ehlo()
#         if use_tls:
#             client.starttls(context=context)
#             client.ehlo()
#         client.login(smtp_user, smtp_password)
#         client.send_message(message)
#
#     return str(message["To"])


@lru_cache(maxsize=1)
def _get_job_collection():
    # Use a short server selection timeout so a missing MongoDB does not block requests for long
    client = MongoClient(
        MONGO_URI,
        serverSelectionTimeoutMS=MONGO_SERVER_TIMEOUT_MS,
        connectTimeoutMS=max(200, MONGO_SERVER_TIMEOUT_MS // 4),
    )
    collection = client[MONGO_DB_NAME][MONGO_JOB_COLLECTION]
    collection.create_index([("isActive", ASCENDING), ("createdAt", DESCENDING)])
    collection.create_index([("applicationDeadline", ASCENDING)])
    return collection


def _build_job_document(payload: dict[str, Any]) -> dict[str, Any]:
    title = str(payload.get("title", "")).strip()
    description = str(payload.get("description", "")).strip()
    roles_and_responsibilities = str(payload.get("rolesAndResponsibilities", "")).strip()

    if not title:
        raise ValueError("title is required")
    if not description:
        raise ValueError("description is required")
    if not roles_and_responsibilities:
        raise ValueError("rolesAndResponsibilities is required")

    experience_levels = _normalize_tags(payload.get("experienceLevels"))
    locations = _normalize_tags(payload.get("locations"))
    skills = _normalize_tags(payload.get("skills") or payload.get("requirements"))
    work_mode = str(payload.get("workMode", "")).strip()
    job_type = str(payload.get("jobType", "")).strip()
    openings = int(payload.get("openings", 1))
    application_deadline = _parse_deadline(payload.get("applicationDeadline"))
    is_active = bool(payload.get("isActive", True))
    now = datetime.now(timezone.utc)

    if openings < 1:
        raise ValueError("openings must be at least 1")

    if not experience_levels:
        raise ValueError("experienceLevels must include at least one tag")
    if not locations:
        raise ValueError("locations must include at least one tag")
    if not work_mode:
        raise ValueError("workMode is required")
    if not job_type:
        raise ValueError("jobType is required")
    if not skills:
        raise ValueError("skills is required")

    return {
        "title": title,
        "description": description,
        "experienceLevels": experience_levels,
        "locations": locations,
        "workMode": work_mode,
        "jobType": job_type,
        "rolesAndResponsibilities": roles_and_responsibilities,
        "skills": skills,
        "openings": openings,
        "applicationDeadline": application_deadline,
        "isActive": is_active,
        "createdAt": now,
        "updatedAt": now,
    }


@app.after_request
def _set_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type, X-Admin-Key, ADMIN_SECRET"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return response


def _get_admin_secret_header() -> str:
    return (
        request.headers.get("ADMIN_SECRET", "")
        or request.headers.get("X-Admin-Key", "")
        or request.headers.get("x-admin-key", "")
    )


@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({"ok": True, "service": "softtrades-api"})


# DEPRECATED: Contact form endpoint moved to frontend with EmailJS
# Email sending is now handled directly from the frontend using EmailJS service
# @app.route("/api/contact", methods=["POST"])
# def contact_form():
#     try:
#         payload = request.get_json(force=True) or {}
#         recipient = _send_email(payload)
#     except (json.JSONDecodeError, ValueError, RuntimeError, TypeError) as error:
#         return jsonify({"error": str(error)}), 400
#     except smtplib.SMTPException as error:
#         return jsonify({"error": str(error)}), 400
#
#     return jsonify({"ok": True, "recipient": recipient})


@app.route("/api/jobs", methods=["GET", "POST", "OPTIONS"])
def jobs():
    if request.method == "OPTIONS":
        return "", 204

    collection = None
    mongo_available = True
    try:
        collection = _get_job_collection()
    except ServerSelectionTimeoutError:
        mongo_available = False

    if request.method == "GET":
        if mongo_available and collection is not None:
            try:
                documents = collection.find({"isActive": True}).sort("createdAt", DESCENDING)
                jobs_list = [_serialize_document(document) for document in documents]
            except ServerSelectionTimeoutError:
                mongo_available = False
                jobs_list = []
        else:
            jobs_list = []

        if not mongo_available or not jobs_list:
            jobs_list = [
                job
                for job in _load_local_jobs()
                if bool(job.get("isActive", True))
            ]

        jobs_list.sort(key=lambda job: str(job.get("createdAt", "")), reverse=True)
        return jsonify({"ok": True, "jobs": jobs_list, "total": len(jobs_list)})

    admin_key = _get_admin_secret_header()
    if not ADMIN_SECRET:
        return jsonify({"error": "ADMIN_SECRET is not configured"}), 500

    if not admin_key or not compare_digest(admin_key, ADMIN_SECRET):
        return jsonify({"error": "Unauthorized"}), 401

    try:
        payload = request.get_json(force=True) or {}
        job_document = _build_job_document(payload)
        if mongo_available and collection is not None:
            insert_result = collection.insert_one(job_document)
            saved_job = collection.find_one({"_id": insert_result.inserted_id})
            if saved_job is None:
                raise RuntimeError("Failed to verify inserted job")
        else:
            local_jobs = _load_local_jobs()
            saved_job = _normalize_local_job({"_id": str(ObjectId()), **job_document})
            local_jobs.append(saved_job)
            _save_local_jobs(local_jobs)
    except (ValueError, TypeError) as error:
        return jsonify({"error": str(error)}), 400
    except ServerSelectionTimeoutError:
        local_jobs = _load_local_jobs()
        saved_job = _normalize_local_job({"_id": str(ObjectId()), **job_document})
        local_jobs.append(saved_job)
        _save_local_jobs(local_jobs)

    return jsonify({"ok": True, "job": _serialize_document(saved_job or job_document)}), 201


def main() -> None:
    port = int(os.getenv("PORT", "8000"))
    app.run(host="0.0.0.0", port=port, debug=os.getenv("FLASK_DEBUG", "false").lower() == "true")


if __name__ == "__main__":
    main()