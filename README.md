# Uttam Koirala — Developer Portfolio

Full-stack personal developer portfolio for **Uttam Koirala** (Full-Stack Developer, Python & Vue.js) in Kathmandu, Nepal.

## Stack

- **Frontend**: Vue 3 (Composition API), Vite, TypeScript, Vue Router, Tailwind CSS v4, Lucide Icons, GSAP
- **Backend**: Python, FastAPI, Pydantic Settings, `httpx`, `pytest`
  - `POST /api/contact`: Input validation, honeypot spam trap, sliding-window IP rate limiting, SMTP TLS/SSL delivery via environment variables (never claims delivery if SMTP is unconfigured).
  - `GET /api/gitlab/profile`: Cached public GitLab API proxy (`uttamkoirala2060`) with graceful fallback.
  - `GET /api/health`, `GET /api/contact/status`: Non-sensitive readiness checks.

## Project Structure

```
portfolio/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── schemas.py
│   │   └── services/
│   │       ├── email_service.py
│   │       ├── gitlab_service.py
│   │       └── rate_limiter.py
│   ├── tests/
│   │   └── test_api.py
│   ├── .env.example
│   └── requirements.txt
├── frontend/
│   ├── public/
│   │   ├── Uttam_Koirala_CV.pdf
│   │   ├── favicon.svg
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── composables/
│   │   ├── data/
│   │   ├── router/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── types/
│   │   └── views/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
└── README.md
```

## Setup & Commands

### Backend (FastAPI)

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

Run backend tests:

```bash
cd backend
PYTHONPATH=. pytest -v
```

### Frontend (Vue 3 + Vite + TypeScript)

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Production build:

```bash
cd frontend
npm run build
```
