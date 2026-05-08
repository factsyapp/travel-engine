# GCP Deployment Design — travel-engine

**Date:** 2026-05-08
**App:** Next.js 16 + React 19, stateless, no database
**Target platform:** Google Cloud Run (managed, serverless)

---

## Overview

Deploy the travel-engine Next.js app to GCP Cloud Run using the `gcloud run deploy --source .` source-deploy method. Google Cloud Build automatically detects Next.js, builds the container, pushes it to Artifact Registry, and deploys it. No Dockerfile required.

---

## Architecture

- **Runtime:** Cloud Run (managed) — fully serverless, scales to zero when idle
- **Build:** Cloud Build (triggered by `gcloud run deploy --source .`) — uses Google's buildpacks to build a Next.js production container
- **Image registry:** Artifact Registry (auto-provisioned by Cloud Build)
- **Networking:** HTTPS endpoint auto-provisioned by Cloud Run, publicly accessible

---

## Environment Variables

The app uses two categories of env vars, both sourced from the existing `.env.local` file:

| Variable | Type | How it's passed |
|---|---|---|
| `GEMINI_API_KEY` | Runtime (server-side only) | `--set-env-vars` |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Build-time (baked into JS bundle) | `--set-build-env-vars` |

**Rule:** Any `NEXT_PUBLIC_*` variable goes to `--set-build-env-vars`; everything else goes to `--set-env-vars`. The deploy script handles this split automatically.

---

## Deploy Script

A `deploy.sh` file at the project root reads `.env.local`, splits vars by type, and runs the deploy:

```bash
#!/bin/bash
set -euo pipefail

set -a; source .env.local; set +a

RUNTIME_VARS=$(grep -v '^#' .env.local | grep -v '^NEXT_PUBLIC' | grep '=' | tr '\n' ',' | sed 's/,$//')
BUILD_VARS=$(grep -v '^#' .env.local | grep '^NEXT_PUBLIC' | grep '=' | tr '\n' ',' | sed 's/,$//')

gcloud run deploy travel-engine \
  --source . \
  --region us-central1 \
  --platform managed \
  --allow-unauthenticated \
  --set-env-vars "$RUNTIME_VARS" \
  --set-build-env-vars "$BUILD_VARS" \
  --timeout 120
```

Run with: `chmod +x deploy.sh && ./deploy.sh`

---

## One-Time Setup Steps

1. Install gcloud CLI: `brew install --cask google-cloud-sdk`
2. Authenticate: `gcloud auth login`
3. Set project: `gcloud config set project YOUR_PROJECT_ID`
4. Enable required APIs:
   ```bash
   gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
   ```

---

## Cloud Run Configuration

| Setting | Value | Reason |
|---|---|---|
| Region | `us-central1` | Low latency, broad availability |
| Platform | managed | Fully serverless, no infra to manage |
| Allow unauthenticated | yes | Public-facing web app |
| Timeout | 120s | Covers `maxDuration = 60` on API routes with headroom |

---

## Expected Outcome

- Cloud Run service named `travel-engine` deployed in `us-central1`
- Public HTTPS URL printed at end of deploy (e.g. `https://travel-engine-xxxx-uc.a.run.app`)
- Subsequent deploys: just re-run `./deploy.sh`

---

## Out of Scope

- Custom domain (can be added later via Cloud Run domain mapping)
- CI/CD pipeline (can be added later with Cloud Build triggers on git push)
- Secret Manager integration (not required for this setup)
