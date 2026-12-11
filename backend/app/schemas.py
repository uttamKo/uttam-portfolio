"""Pydantic request and response schemas."""

from typing import List, Literal, Optional
from pydantic import BaseModel, EmailStr, Field, field_validator


class HealthResponse(BaseModel):
    status: Literal["ok"]
    service: str
    email_configured: bool


class ContactStatusResponse(BaseModel):
    configured: bool
    recipient_email: str
    rate_limit_max_requests: int
    rate_limit_window_seconds: int


class ContactRequest(BaseModel):
    """Validated contact form payload with honeypot spam field."""

    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    subject: str = Field(..., min_length=3, max_length=160)
    message: str = Field(..., min_length=10, max_length=4000)
    website: str = Field(default="", max_length=200)

    @field_validator("name", "subject", "message", mode="before")
    @classmethod
    def normalize_text(cls, value: object) -> object:
        if isinstance(value, str):
            return value.strip()
        return value


class ContactResponse(BaseModel):
    status: Literal["sent"]
    message: str


class GitLabUserSchema(BaseModel):
    username: str
    name: str
    web_url: str
    avatar_url: Optional[str] = None


class GitLabProjectSchema(BaseModel):
    id: int
    name: str
    path_with_namespace: str
    description: Optional[str] = None
    web_url: str
    default_branch: Optional[str] = None
    visibility: str
    topics: List[str] = Field(default_factory=list)
    last_activity_at: Optional[str] = None
    created_at: Optional[str] = None


class GitLabProfileResponse(BaseModel):
    source: Literal["live", "cache", "fallback"]
    fetched_at: Optional[str] = None
    user: GitLabUserSchema
    projects: List[GitLabProjectSchema]
    note: Optional[str] = None
