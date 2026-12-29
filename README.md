# QuakeReady

A small web API that checks how ready a home's earthquake bag is. You send the number of people and what is in the bag. It returns a score out of 100 and a list of what is missing.

ESOF401 final project, Youssef Kasseb, 20232022055.

**Tools:** Docker and Compose (packaging), GitHub Actions (CI/CD), Prometheus and Grafana (monitoring).

## Start everything

You need Docker with Compose. GitHub Codespaces already has both.

```bash
git clone https://github.com/kasebyosef-blip/quakeready.git
cd quakeready
docker compose up --build
```

| What | Address |
|---|---|
| App | http://localhost:8080/health |
| Prometheus | http://localhost:9090/targets |
| Grafana | http://localhost:3000 (user `admin`, password `admin`) |

In Codespaces, open these from the **Ports** tab. To use your own Grafana password, copy `.env.example` to `.env` and change it before you start.

The dashboard loads by itself: in Grafana, open **Dashboards > QuakeReady**.

## Endpoints

| Endpoint | What it does |
|---|---|
| `GET /health` | status of the app |
| `GET /items` | the recommended items per person |
| `POST /check` | the score and the missing items |
| `GET /metrics` | numbers for Prometheus |

```bash
curl -X POST localhost:8080/check -H "Content-Type: application/json" -d '{"people":2,"bag":{"water":4}}'
```

This returns a score of 10: two people need 8 litres of water and have 4, and the other four items are missing.

## Make some traffic

```bash
bash scripts/traffic.sh
```

It sends normal and bad requests for 5 minutes, so the charts have something to show.

## Run the tests

You need Node.js 24.

```bash
npm ci
npm test
```

## Pipeline

`.github/workflows/ci.yml` runs on every push: build, test, then package. The package job builds the Docker image, checks that it answers on `/health`, and pushes it to GitHub Container Registry. It only starts if the tests pass.

## Files

| File | Purpose |
|---|---|
| `src/server.js` | the app |
| `src/test/app.test.js` | automated tests |
| `Dockerfile` | builds the app image |
| `docker-compose.yml` | starts the app, Prometheus and Grafana |
| `prometheus.yml`, `alerts.yml` | what Prometheus reads, and the alert rule |
| `grafana/` | the data source and the dashboard |
| `.github/workflows/ci.yml` | the pipeline |

## AI assistance

This project was made with help from Claude, an AI assistant. The report explains which parts.
