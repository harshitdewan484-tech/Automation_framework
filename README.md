# Automation Framework

Playwright + TypeScript test automation framework supporting **Web** and **API** testing (structured so **Mobile** can be added later under `src/mobile/` and `tests/mobile/`).

## Architecture

```mermaid
flowchart TD
    subgraph Runners["Execution & CI"]
        CI["CI/CD Pipeline"]
        CLI["Playwright Test Runner"]
    end

    subgraph Tests["Test Layer"]
        WebTests["Web Specs (tests/web)"]
        APITests["API Specs (tests/api)"]
        E2ETests["Hybrid E2E Specs (tests/e2e)"]
    end

    subgraph Abstraction["Abstraction Layer"]
        Pages["Page Objects & Components (src/web)"]
        Clients["API Clients & Models (src/api)"]
        Fixtures["Shared Fixtures (src/fixtures)"]
    end

    subgraph Core["Shared Core Layer"]
        Config["Env Config (src/config)"]
        Data["Test Data Factories (src/data)"]
        Utils["Logger & Helpers (src/utils)"]
    end

    subgraph Output["Reporting & Artifacts"]
        Reports["HTML Report (reports/html)"]
        Artifacts["Traces, Screenshots & Videos (test-results/)"]
    end

    CI --> CLI
    CLI --> WebTests
    CLI --> APITests
    CLI --> E2ETests

    WebTests --> Pages
    APITests --> Clients
    E2ETests --> Pages
    E2ETests --> Clients

    WebTests --> Fixtures
    APITests --> Fixtures
    E2ETests --> Fixtures

    Pages --> Core
    Clients --> Core
    Fixtures --> Core

    CLI --> Reports
    WebTests --> Artifacts
```

## Setup

```bash
npm install
npx playwright install chromium
cp .env.example .env
```

## Commands

| Command | Description |
| :--- | :--- |
| `npm test` | Run all projects (Web, API, E2E) |
| `npm run test:web` | Run Web specs (`tests/web`) on Chromium |
| `npm run test:api` | Run API specs (`tests/api`) |
| `npm run test:e2e` | Run Hybrid E2E specs (`tests/e2e`) |
| `npm run test:headed` | Run Web specs in headed mode |
| `npm run test:ui` | Open Playwright UI mode |
| `npm run report` | View the generated HTML report |
| `npm run typecheck` | Run TypeScript type checking |

## Folder Structure

```text
├── src/
│   ├── config/          # Environment loader & typed config (envs/ for per-env files)
│   ├── web/
│   │   ├── pages/       # Page Object Model classes
│   │   └── components/  # Reusable UI components
│   ├── api/
│   │   ├── clients/     # BaseApiClient & domain API clients
│   │   ├── endpoints/   # Centralized route definitions
│   │   └── models/      # Request/response TypeScript types
│   ├── fixtures/        # Custom Playwright fixtures (API + Web injection)
│   ├── data/            # Test data factories
│   └── utils/           # Logger and shared helpers
└── tests/
    ├── web/             # UI specs
    ├── api/             # API specs
    └── e2e/             # Hybrid API + UI specs
```
