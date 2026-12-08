# Self-Driving RC Car

Monorepo for an autonomous RC car project.

## Structure

| Directory   | Description |
|-------------|-------------|
| `firmware/` | Embedded code running on the car |
| `backend/`  | Server-side API and services |
| `frontend/` | Web interface for monitoring and control |
| `pipeline/` | Data collection and processing |
| `ml/`       | Machine learning models |
| `infra/`    | Infrastructure and deployment |
| `docs/`     | Documentation |

## Getting started

```bash
docker compose up --build
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000 (docs at http://localhost:8000/docs)
