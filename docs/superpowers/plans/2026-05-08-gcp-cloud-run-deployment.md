# GCP Cloud Run Deployment Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deploy the travel-engine Next.js app to GCP Cloud Run using `gcloud run deploy --source .` so it's publicly accessible via HTTPS with all env vars sourced from `.env.local`.

**Architecture:** Google Cloud Build detects Next.js via buildpacks, runs `next build` (with `output: 'standalone'` for a minimal image), packages the result into a container, pushes to Artifact Registry, and deploys to Cloud Run. A `deploy.sh` script handles splitting `.env.local` variables into build-time (`NEXT_PUBLIC_*`) and runtime (everything else) env vars automatically.

**Tech Stack:** Next.js 16, Cloud Run (managed), Cloud Build, Artifact Registry, gcloud CLI

---

### Task 1: Add standalone output to next.config.ts

Standalone output mode tells Next.js to emit only the files needed to run the app — no `node_modules` except what's strictly required. This is the recommended approach for containerized Next.js and produces a significantly smaller image.

**Files:**
- Modify: `next.config.ts`

- [ ] **Step 1: Update next.config.ts**

Replace the contents of `next.config.ts` with:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
};

export default nextConfig;
```

- [ ] **Step 2: Verify the build still works locally**

```bash
npm run build
```

Expected: Build completes successfully. You should see `.next/standalone/` directory created.

- [ ] **Step 3: Commit**

```bash
git add next.config.ts
git commit -m "chore: enable standalone output for Cloud Run deployment"
```

---

### Task 2: Create deploy.sh

This script reads `.env.local`, splits variables into runtime and build-time buckets, and runs the Cloud Run source deploy. It is safe to commit — it contains no secrets, only logic to read them from `.env.local`.

**Files:**
- Create: `deploy.sh`

- [ ] **Step 1: Create deploy.sh at the project root**

```bash
#!/bin/bash
set -euo pipefail

if [ ! -f .env.local ]; then
  echo "Error: .env.local not found. Create it with GEMINI_API_KEY and NEXT_PUBLIC_GOOGLE_MAPS_API_KEY."
  exit 1
fi

RUNTIME_VARS=$(grep -v '^#' .env.local | grep -v '^NEXT_PUBLIC' | grep '=' | tr '\n' ',' | sed 's/,$//')
BUILD_VARS=$(grep -v '^#' .env.local | grep '^NEXT_PUBLIC' | grep '=' | tr '\n' ',' | sed 's/,$//')

DEPLOY_ARGS=(
  travel-engine
  --source .
  --region us-central1
  --platform managed
  --allow-unauthenticated
  --timeout 120
)

if [ -n "$RUNTIME_VARS" ]; then
  DEPLOY_ARGS+=(--set-env-vars "$RUNTIME_VARS")
fi

if [ -n "$BUILD_VARS" ]; then
  DEPLOY_ARGS+=(--set-build-env-vars "$BUILD_VARS")
fi

echo "Deploying travel-engine to Cloud Run..."
gcloud run deploy "${DEPLOY_ARGS[@]}"
```

- [ ] **Step 2: Make it executable**

```bash
chmod +x deploy.sh
```

- [ ] **Step 3: Verify the script parses .env.local correctly (dry run)**

```bash
RUNTIME_VARS=$(grep -v '^#' .env.local | grep -v '^NEXT_PUBLIC' | grep '=' | tr '\n' ',' | sed 's/,$//')
BUILD_VARS=$(grep -v '^#' .env.local | grep '^NEXT_PUBLIC' | grep '=' | tr '\n' ',' | sed 's/,$//')
echo "RUNTIME: $RUNTIME_VARS"
echo "BUILD: $BUILD_VARS"
```

Expected: `RUNTIME` line shows `GEMINI_API_KEY=...`, `BUILD` line shows `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=...`

- [ ] **Step 4: Commit**

```bash
git add deploy.sh
git commit -m "chore: add Cloud Run deploy script"
```

---

### Task 3: One-time gcloud setup (run these manually in your terminal)

These steps are run once per machine. Skip any step you've already completed.

**Steps:**

- [ ] **Step 1: Install gcloud CLI**

```bash
brew install --cask google-cloud-sdk
```

After install, restart your terminal or run:
```bash
source "$(brew --prefix)/share/google-cloud-sdk/path.bash.inc"
```

Verify: `gcloud version` — should print the SDK version.

- [ ] **Step 2: Authenticate**

```bash
gcloud auth login
```

A browser window opens. Sign in with your Google account that has access to the GCP project.

- [ ] **Step 3: Set your GCP project**

```bash
gcloud config set project YOUR_PROJECT_ID
```

Replace `YOUR_PROJECT_ID` with your actual project ID (visible in GCP Console — top of the page).

Verify:
```bash
gcloud config get project
```
Expected: prints your project ID.

- [ ] **Step 4: Enable required APIs**

```bash
gcloud services enable \
  run.googleapis.com \
  cloudbuild.googleapis.com \
  artifactregistry.googleapis.com
```

Expected output ends with: `Operation "operations/..." finished successfully.`

---

### Task 4: Deploy

- [ ] **Step 1: Run the deploy script from the project root**

```bash
./deploy.sh
```

Cloud Build will run remotely (~3-5 minutes). You'll see streaming build logs. When done, the terminal prints:

```
Service [travel-engine] revision [travel-engine-00001-xxx] has been deployed
and is serving 100 percent of traffic.
Service URL: https://travel-engine-xxxx-uc.a.run.app
```

- [ ] **Step 2: Note the Service URL**

Copy the `Service URL` from the output — that's your live app.

---

### Task 5: Verify deployment

- [ ] **Step 1: Open the app**

```bash
open $(gcloud run services describe travel-engine --region us-central1 --format 'value(status.url)')
```

Expected: The travel-engine UI loads in your browser.

- [ ] **Step 2: Test itinerary generation**

In the app, fill in destination and trip details and click Generate. Expected: Itinerary is returned within ~60 seconds (Gemini API is working via the server-side route).

- [ ] **Step 3: Verify the map renders**

Expected: Map loads with pins for the generated activities (Google Maps API key is working).

- [ ] **Step 4: Check logs if anything fails**

```bash
gcloud run services logs read travel-engine --region us-central1 --limit 50
```

Look for any errors related to missing env vars or API failures.

---

## Re-deploying

For all future deploys (after code changes), just run:

```bash
./deploy.sh
```
