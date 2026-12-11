"""In-memory sliding-window rate limiter keyed by client IP."""

import threading
import time
from collections import defaultdict, deque
from typing import Deque, Dict, Tuple


class SlidingWindowRateLimiter:
    """Thread-safe sliding-window rate limiter for contact endpoints."""

    def __init__(self, max_requests: int, window_seconds: int) -> None:
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self._hits: Dict[str, Deque[float]] = defaultdict(deque)
        self._lock = threading.Lock()

    def check(self, key: str, now: float | None = None) -> Tuple[bool, int]:
        """Record a request if under limit; return (allowed, retry_after_seconds)."""
        current = now if now is not None else time.monotonic()
        cutoff = current - self.window_seconds

        with self._lock:
            queue = self._hits[key]
            while queue and queue[0] <= cutoff:
                queue.popleft()

            if len(queue) >= self.max_requests:
                retry_after = max(1, int(queue[0] + self.window_seconds - current) + 1)
                return False, retry_after

            queue.append(current)
            return True, 0

    def reset(self) -> None:
        """Clear recorded request history."""
        with self._lock:
            self._hits.clear()
