"""Pytest suite covering health, contact form validation/rate-limiting/SMTP, and GitLab caching."""

from unittest.mock import MagicMock, patch

import httpx
import pytest
from fastapi.testclient import TestClient

from app.config import Settings
from app.main import create_app
from app.services.gitlab_service import GitLabProfileService


def _settings(**overrides) -> Settings:
    defaults = {
        "app_env": "test",
        "cors_origins": "http://localhost:5173",
        "gitlab_username": "uttamkoirala2060",
        "gitlab_cache_ttl_seconds": 600,
        "contact_rate_limit_max_requests": 3,
        "contact_rate_limit_window_seconds": 300,
        "smtp_host": "",
        "smtp_port": 587,
        "smtp_username": "",
        "smtp_password": "",
        "smtp_use_tls": True,
        "smtp_use_ssl": False,
        "contact_from_email": "",
        "contact_recipient_email": "uttamkoirala2060@gmail.com",
    }
    defaults.update(overrides)
    return Settings(**defaults)


def test_health_and_unconfigured_contact_status() -> None:
    app = create_app(_settings())
    client = TestClient(app)

    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json() == {
        "status": "ok",
        "service": "uttam-portfolio-api",
        "email_configured": False,
    }

    status_res = client.get("/api/contact/status")
    assert status_res.status_code == 200
    assert status_res.json()["configured"] is False
    assert status_res.json()["recipient_email"] == "uttamkoirala2060@gmail.com"


def test_contact_honestly_rejects_when_smtp_unconfigured() -> None:
    app = create_app(_settings())
    client = TestClient(app)

    res = client.post(
        "/api/contact",
        json={
            "name": "Recruiter Example",
            "email": "recruiter@example.com",
            "subject": "Software Engineer Role",
            "message": "Hello Uttam, we would like to discuss a Python & Vue role.",
            "website": "",
        },
    )
    assert res.status_code == 503
    detail = res.json()["detail"]
    assert detail["code"] == "EMAIL_NOT_CONFIGURED"
    assert detail["recipient_email"] == "uttamkoirala2060@gmail.com"


def test_contact_validation_and_honeypot() -> None:
    app = create_app(
        _settings(
            smtp_host="smtp.example.com",
            smtp_username="sender@example.com",
            smtp_password="app-password",
        )
    )
    client = TestClient(app)

    # Invalid email and too-short message
    bad_res = client.post(
        "/api/contact",
        json={
            "name": "A",
            "email": "not-an-email",
            "subject": "Hi",
            "message": "short",
        },
    )
    assert bad_res.status_code == 422

    # Honeypot filled -> rejected
    spam_res = client.post(
        "/api/contact",
        json={
            "name": "Bot User",
            "email": "bot@example.com",
            "subject": "SEO Offer",
            "message": "Buy backlinks now for great success.",
            "website": "https://spam.example.com",
        },
    )
    assert spam_res.status_code == 400
    assert spam_res.json()["detail"]["code"] == "SPAM_DETECTED"


def test_contact_sends_email_and_rate_limits() -> None:
    app = create_app(
        _settings(
            smtp_host="smtp.example.com",
            smtp_username="sender@example.com",
            smtp_password="app-password",
            contact_rate_limit_max_requests=2,
            contact_rate_limit_window_seconds=300,
        )
    )
    client = TestClient(app)

    mock_smtp_instance = MagicMock()
    mock_smtp_cls = MagicMock()
    mock_smtp_cls.return_value.__enter__.return_value = mock_smtp_instance

    with patch("app.services.email_service.smtplib.SMTP", mock_smtp_cls):
        payload = {
            "name": "Professor\r\nInjected",
            "email": "prof@university.edu",
            "subject": "MSc Application Inquiry\nBcc: evil@example.com",
            "message": "We reviewed your ConnectHub and Hydropower GIS repositories.",
            "website": "",
        }
        r1 = client.post("/api/contact", json=payload)
        assert r1.status_code == 200
        assert r1.json()["status"] == "sent"
        mock_smtp_instance.starttls.assert_called_once()
        mock_smtp_instance.login.assert_called_once_with("sender@example.com", "app-password")
        sent_msg = mock_smtp_instance.send_message.call_args[0][0]
        assert "\n" not in sent_msg["Subject"]
        assert "\r" not in sent_msg["Reply-To"]

        r2 = client.post("/api/contact", json=payload)
        assert r2.status_code == 200

        # 3rd request exceeds max_requests=2
        r3 = client.post("/api/contact", json=payload)
        assert r3.status_code == 429
        assert r3.json()["detail"]["code"] == "RATE_LIMITED"
        assert "Retry-After" in r3.headers


@pytest.mark.anyio
async def test_gitlab_service_live_cache_and_fallback() -> None:
    def handler(request: httpx.Request) -> httpx.Response:
        if request.url.path == "/api/v4/users":
            return httpx.Response(
                200,
                json=[
                    {
                        "id": 36585658,
                        "username": "uttamkoirala2060",
                        "name": "Uttam Koirala",
                        "web_url": "https://gitlab.com/uttamkoirala2060",
                        "avatar_url": "https://gitlab.com/avatar.png",
                    }
                ],
            )
        if request.url.path == "/api/v4/users/36585658/projects":
            return httpx.Response(
                200,
                json=[
                    {
                        "id": 81120172,
                        "name": "Chat-box",
                        "path_with_namespace": "uttamkoirala2060/chat-box",
                        "description": None,
                        "web_url": "https://gitlab.com/uttamkoirala2060/chat-box",
                        "default_branch": "main",
                        "visibility": "public",
                        "topics": [],
                        "last_activity_at": "2026-04-21T05:53:01.029Z",
                        "created_at": "2026-04-08T10:32:53.705Z",
                    }
                ],
            )
        return httpx.Response(404)

    service = GitLabProfileService(username="uttamkoirala2060", ttl_seconds=600)
    async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as client:
        first = await service.get_profile(client=client)
        assert first.source == "live"
        assert first.user.username == "uttamkoirala2060"
        assert len(first.projects) == 1
        assert first.projects[0].name == "Chat-box"

        second = await service.get_profile(client=client)
        assert second.source == "cache"

    # Error before cache populated -> verified fallback
    service_down = GitLabProfileService(username="uttamkoirala2060", ttl_seconds=600)
    failing_transport = httpx.MockTransport(lambda req: httpx.Response(503))
    async with httpx.AsyncClient(transport=failing_transport) as failing_client:
        fallback = await service_down.get_profile(client=failing_client)
        assert fallback.source == "fallback"
        assert fallback.user.web_url == "https://gitlab.com/uttamkoirala2060"
        assert len(fallback.projects) == 1
