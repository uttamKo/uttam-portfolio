"""SMTP email delivery service for the portfolio contact form."""

import smtplib
import ssl
from email.message import EmailMessage

import anyio

from app.config import Settings
from app.schemas import ContactRequest


class EmailNotConfiguredError(RuntimeError):
    """Raised when SMTP settings are incomplete on the server."""


class EmailDeliveryError(RuntimeError):
    """Raised when SMTP transmission fails."""


def _sanitize_header(value: str) -> str:
    """Strip CR/LF characters to prevent SMTP header injection."""
    return value.replace("\r", " ").replace("\n", " ").strip()


def _send_smtp_sync(settings: Settings, payload: ContactRequest) -> None:
    """Send contact email synchronously over SMTP TLS/SSL."""
    if not settings.smtp_configured:
        raise EmailNotConfiguredError(
            "SMTP email integration is not configured on this server."
        )

    from_addr = settings.contact_from_email.strip() or settings.smtp_username.strip()
    recipient = settings.contact_recipient_email.strip()

    safe_name = _sanitize_header(payload.name)
    safe_email = _sanitize_header(str(payload.email))
    safe_subject = _sanitize_header(payload.subject)

    msg = EmailMessage()
    msg["Subject"] = f"[Portfolio Contact] {safe_subject}"
    msg["From"] = from_addr
    msg["To"] = recipient
    msg["Reply-To"] = f"{safe_name} <{safe_email}>"

    body = (
        f"New inquiry from uttamkoirala.com.np contact form\n"
        f"{'-' * 48}\n"
        f"Name:    {safe_name}\n"
        f"Email:   {safe_email}\n"
        f"Subject: {safe_subject}\n"
        f"{'-' * 48}\n\n"
        f"{payload.message}\n"
    )
    msg.set_content(body)

    context = ssl.create_default_context()
    try:
        if settings.smtp_use_ssl:
            with smtplib.SMTP_SSL(
                settings.smtp_host,
                settings.smtp_port,
                timeout=15,
                context=context,
            ) as server:
                server.login(settings.smtp_username, settings.smtp_password)
                server.send_message(msg)
        else:
            with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=15) as server:
                if settings.smtp_use_tls:
                    server.starttls(context=context)
                server.login(settings.smtp_username, settings.smtp_password)
                server.send_message(msg)
    except Exception as exc:
        raise EmailDeliveryError("Failed to transmit message via SMTP server.") from exc


async def send_contact_email(settings: Settings, payload: ContactRequest) -> None:
    """Dispatch contact email in a worker thread without blocking the event loop."""
    if not settings.smtp_configured:
        raise EmailNotConfiguredError(
            "SMTP email integration is not configured on this server."
        )
    await anyio.to_thread.run_sync(_send_smtp_sync, settings, payload)
