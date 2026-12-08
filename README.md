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
| After lazy loading | 272.87 | 86.72 |

Vite 6.4.6: baseline build 1.29 s; lazy build 1.21 s. The separate DoctorPanel chunk is 0.39 kB (0.27 kB gzip). Main bundle increased by 0.97 kB (0.36%); for this small panel the lazy-loading overhead outweighs the removed code. The separate chunk still enables on-demand loading; production Network evidence shows a separate DoctorPanel request under the available 3G preset (2.04 s, HTTP 200). Patient video appointment and populated appointment list verified locally. Other API tests and performance measurements pending.

## Cache response time (ms)
| Trial | MISS | HIT |
|---|---:|---:|
| 1 | 24 | 5 |
| 2 | 22 | 5 |
| 3 | 21 | 4 |
| Average | 22.33 | 4.67 |

Thunder Client measurements show a 79.10% reduction in average response time (22.33 ms to 4.67 ms), because cache hits avoid a database query. To measure a fresh MISS, restart the backend or wait 61 seconds, then immediately repeat GET /api/v1/doctors for HIT. No other client should fetch the list during the trial.

## Scaling analysis
With three stateless API instances, local node-cache contents diverge and invalidation reaches only one instance; use shared Redis with TTL and invalidation.
An in-process EventEmitter is not durable and work can disappear on restart; use a shared durable queue such as RabbitMQ with retryable idempotent workers.
A find-then-insert clash check alone races across instances; the implemented partial unique database index enforces one non-cancelled booking per slot, and duplicate-key errors return 409.
Keep state in shared services rather than relying on any one API instance.

## Verified practical results
- Appointment creation: HTTP 201, 24 ms in Thunder Client; video fee ₹400.
- Duplicate slot: HTTP 409, 11 ms in Thunder Client.
- Invalid doctor ID: HTTP 400, 7 ms (request validation, not a Mongoose schema error).
- Background reminder: 2.013 s elapsed; server logged HTTP 201 in 19.93 ms before reminder completion.
- MongoDB Compass shows two persisted video appointments with references, UTC dates and timestamps.
- Mongoose schema validation: invalid phone 123 returned HTTP 400 with an errors array (102 ms). Doctor availability PATCH returned 200 (15 ms); subsequent GET returned X-Cache: MISS (6 ms). A fresh HIT immediately before PATCH was not captured, so TTL expiry cannot be ruled out independently. Cancellation, combined filter behavior, negative authorization and status transitions remain unverified. API evidence was captured with Thunder Client; the browser offered a 3G preset rather than explicitly named Slow 3G.
