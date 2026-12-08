# MediSlot | ITUE301 Set B

## Setup
Run npm install at the root. Configure backend/.env from backend/.env.example with a local MongoDB 6+ or Atlas URI, a random JWT secret and your own seed doctor password. Run node seed.js from backend, then npm start from root. Run npm run dev from root in another terminal. VITE_API_URL defaults to http://localhost:5000/api/v1. Never commit actual .env files.

## Richardson Maturity Model
Level 2: resource-oriented URLs, HTTP verbs and meaningful status codes.
No hypermedia controls (HATEOAS), so not Level 3.

## Bundle measurements
| Build | Main JS kB | Gzip kB |
|---|---:|---:|
| Before lazy loading | 271.90 | 86.23 |
| After lazy loading | Pending | Pending |

Baseline Vite 6.4.6, 1.29 seconds. API and database tests pending; caching and events pending.
