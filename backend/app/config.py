"""Environment-driven application configuration."""

from functools import lru_cache
from typing import List

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables or .env."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    app_env: str = Field(default="development")
    cors_origins: str = Field(
        default="http://localhost:5173,http://127.0.0.1:5173,https://uttamkoirala.com.np"
    )

    gitlab_username: str = Field(default="uttamkoirala2060")
    gitlab_cache_ttl_seconds: int = Field(default=900, ge=30, le=86400)

    contact_rate_limit_max_requests: int = Field(default=5, ge=1, le=100)
    contact_rate_limit_window_seconds: int = Field(default=900, ge=60, le=86400)

    smtp_host: str = Field(default="")
    smtp_port: int = Field(default=587, ge=1, le=65535)
    smtp_username: str = Field(default="")
    smtp_password: str = Field(default="")
    smtp_use_tls: bool = Field(default=True)
    smtp_use_ssl: bool = Field(default=False)
    contact_from_email: str = Field(default="")
    contact_recipient_email: str = Field(default="uttamkoirala2060@gmail.com")

    @property
    def cors_origin_list(self) -> List[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]

    @property
    def smtp_configured(self) -> bool:
        return bool(
            self.smtp_host.strip()
            and self.smtp_username.strip()
            and self.smtp_password.strip()
            and self.contact_recipient_email.strip()
        )


@lru_cache
def get_settings() -> Settings:
    return Settings()
