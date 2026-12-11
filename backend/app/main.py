"""FastAPI backend entry point for Uttam Koirala's portfolio."""

from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI, HTTPException, Request, Response, status
from fastapi.middleware.cors import CORSMiddleware

from app.config import Settings, get_settings
from app.schemas import (
    ContactRequest,
    ContactResponse,
    ContactStatusResponse,
    GitLabProfileResponse,
    HealthResponse,
)
from app.services.email_service import (
    EmailDeliveryError,
    EmailNotConfiguredError,
    send_contact_email,
)
from app.services.gitlab_service import GitLabProfileService
from app.services.rate_limiter import SlidingWindowRateLimiter


def create_app(settings: Settings | None = None) -> FastAPI:
    """Create and configure the FastAPI application instance."""
    cfg = settings or get_settings()

    rate_limiter = SlidingWindowRateLimiter(
        max_requests=cfg.contact_rate_limit_max_requests,
        window_seconds=cfg.contact_rate_limit_window_seconds,
    )
    gitlab_service = GitLabProfileService(
        username=cfg.gitlab_username,
        ttl_seconds=cfg.gitlab_cache_ttl_seconds,
    )

    @asynccontextmanager
    async def lifespan(application: FastAPI):
        application.state.settings = cfg
        application.state.rate_limiter = rate_limiter
        application.state.gitlab_service = gitlab_service
        yield

    application = FastAPI(
        title="Uttam Koirala Portfolio API",
        version="1.0.0",
        docs_url="/api/docs" if cfg.app_env != "production" else None,
        redoc_url=None,
        lifespan=lifespan,
    )

    application.add_middleware(
        CORSMiddleware,
        allow_origins=cfg.cors_origin_list,
        allow_credentials=False,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Content-Type"],
    )

    def get_app_settings() -> Settings:
        return cfg

    def _client_ip(request: Request) -> str:
        forwarded = request.headers.get("x-forwarded-for", "").strip()
        if forwarded:
            return forwarded.split(",")[0].strip()
        return request.client.host if request.client else "unknown"

    @application.get("/api/health", response_model=HealthResponse, tags=["System"])
    async def health(app_cfg: Settings = Depends(get_app_settings)) -> HealthResponse:
        """Return API health and non-sensitive email readiness flag."""
        return HealthResponse(
            status="ok",
            service="uttam-portfolio-api",
            email_configured=app_cfg.smtp_configured,
        )

    @application.get("/api/contact/status", response_model=ContactStatusResponse, tags=["Contact"])
    async def contact_status(
        app_cfg: Settings = Depends(get_app_settings),
    ) -> ContactStatusResponse:
        """Inform the frontend whether live SMTP email delivery is configured."""
        return ContactStatusResponse(
            configured=app_cfg.smtp_configured,
            recipient_email=app_cfg.contact_recipient_email,
            rate_limit_max_requests=app_cfg.contact_rate_limit_max_requests,
            rate_limit_window_seconds=app_cfg.contact_rate_limit_window_seconds,
        )

    @application.post("/api/contact", response_model=ContactResponse, tags=["Contact"])
    async def submit_contact(
        payload: ContactRequest,
        request: Request,
        response: Response,
        app_cfg: Settings = Depends(get_app_settings),
    ) -> ContactResponse:
        """Validate, rate-limit, and dispatch a contact form submission via SMTP."""
        if payload.website.strip():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail={
                    "code": "SPAM_DETECTED",
                    "message": "Submission rejected by anti-spam filter.",
                },
            )

        ip = _client_ip(request)
        allowed, retry_after = rate_limiter.check(ip)
        if not allowed:
            response.headers["Retry-After"] = str(retry_after)
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                headers={"Retry-After": str(retry_after)},
                detail={
                    "code": "RATE_LIMITED",
                    "message": f"Too many contact requests. Please wait {retry_after} seconds before trying again.",
                    "retry_after": retry_after,
                },
            )

        try:
            await send_contact_email(app_cfg, payload)
        except EmailNotConfiguredError as exc:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail={
                    "code": "EMAIL_NOT_CONFIGURED",
                    "message": str(exc),
                    "recipient_email": app_cfg.contact_recipient_email,
                },
            ) from exc
        except EmailDeliveryError as exc:
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail={
                    "code": "EMAIL_DELIVERY_FAILED",
                    "message": str(exc),
                    "recipient_email": app_cfg.contact_recipient_email,
                },
            ) from exc

        return ContactResponse(
            status="sent",
            message="Thank you. Your message has been sent directly to Uttam Koirala.",
        )

    @application.get("/api/gitlab/profile", response_model=GitLabProfileResponse, tags=["GitLab"])
    async def gitlab_profile() -> GitLabProfileResponse:
        """Return cached public GitLab user profile and verified public repositories."""
        return await gitlab_service.get_profile()

    return application


app = create_app()
