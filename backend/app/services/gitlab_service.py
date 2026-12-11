"""Cached GitLab public profile and repository fetcher."""

import asyncio
import time
from datetime import datetime, timezone
from typing import Optional

import httpx

from app.schemas import GitLabProfileResponse, GitLabProjectSchema, GitLabUserSchema

GITLAB_API_BASE = "https://gitlab.com/api/v4"


def _verified_fallback(username: str, note: str) -> GitLabProfileResponse:
    """Return verified static public profile fallback when upstream is unreachable."""
    return GitLabProfileResponse(
        source="fallback",
        fetched_at=None,
        user=GitLabUserSchema(
            username=username,
            name="Uttam Koirala",
            web_url=f"https://gitlab.com/{username}",
            avatar_url=None,
        ),
        projects=[
            GitLabProjectSchema(
                id=81120172,
                name="Chat-box",
                path_with_namespace=f"{username}/chat-box",
                description="Real-time chat and WebRTC audio communication platform built with Vue 3 and Django Channels.",
                web_url=f"https://gitlab.com/{username}/chat-box",
                default_branch="main",
                visibility="public",
                topics=[],
                last_activity_at="2026-04-21T05:53:01.029Z",
                created_at="2026-04-08T10:32:53.705Z",
            )
        ],
        note=note,
    )


class GitLabProfileService:
    """Fetch and cache public GitLab user and project metadata."""

    def __init__(self, username: str, ttl_seconds: int = 900) -> None:
        self.username = username
        self.ttl_seconds = ttl_seconds
        self._cached: Optional[GitLabProfileResponse] = None
        self._cached_at_monotonic: float = 0.0
        self._lock = asyncio.Lock()

    def clear_cache(self) -> None:
        """Reset cached GitLab response."""
        self._cached = None
        self._cached_at_monotonic = 0.0

    async def get_profile(
        self, client: Optional[httpx.AsyncClient] = None
    ) -> GitLabProfileResponse:
        """Return cached or freshly fetched public GitLab profile and repositories."""
        now = time.monotonic()
        if self._cached is not None and (now - self._cached_at_monotonic) < self.ttl_seconds:
            return self._cached.model_copy(update={"source": "cache"})

        async with self._lock:
            now = time.monotonic()
            if self._cached is not None and (now - self._cached_at_monotonic) < self.ttl_seconds:
                return self._cached.model_copy(update={"source": "cache"})

            try:
                profile = await self._fetch_from_gitlab(client=client)
                self._cached = profile
                self._cached_at_monotonic = time.monotonic()
                return profile
            except Exception:
                if self._cached is not None:
                    return self._cached.model_copy(
                        update={
                            "source": "cache",
                            "note": "Serving last cached GitLab snapshot because live API is temporarily unreachable.",
                        }
                    )
                return _verified_fallback(
                    self.username,
                    note="Live GitLab API unreachable; showing verified repository link.",
                )

    async def _fetch_from_gitlab(
        self, client: Optional[httpx.AsyncClient] = None
    ) -> GitLabProfileResponse:
        close_client = client is None
        http = client or httpx.AsyncClient(timeout=8.0)
        try:
            users_resp = await http.get(
                f"{GITLAB_API_BASE}/users",
                params={"username": self.username},
            )
            users_resp.raise_for_status()
            users = users_resp.json()
            if not users:
                raise ValueError(f"GitLab user '{self.username}' not found")

            raw_user = users[0]
            user_id = raw_user["id"]

            projects_resp = await http.get(
                f"{GITLAB_API_BASE}/users/{user_id}/projects",
                params={"visibility": "public", "order_by": "last_activity_at", "per_page": 20},
            )
            projects_resp.raise_for_status()
            raw_projects = projects_resp.json()

            user = GitLabUserSchema(
                username=raw_user["username"],
                name=raw_user.get("name") or raw_user["username"],
                web_url=raw_user["web_url"],
                avatar_url=raw_user.get("avatar_url"),
            )

            projects = [
                GitLabProjectSchema(
                    id=proj["id"],
                    name=proj["name"],
                    path_with_namespace=proj["path_with_namespace"],
                    description=proj.get("description"),
                    web_url=proj["web_url"],
                    default_branch=proj.get("default_branch"),
                    visibility=proj.get("visibility", "public"),
                    topics=proj.get("topics") or proj.get("tag_list") or [],
                    last_activity_at=proj.get("last_activity_at"),
                    created_at=proj.get("created_at"),
                )
                for proj in raw_projects
            ]

            return GitLabProfileResponse(
                source="live",
                fetched_at=datetime.now(timezone.utc).isoformat(),
                user=user,
                projects=projects,
            )
        finally:
            if close_client:
                await http.aclose()
