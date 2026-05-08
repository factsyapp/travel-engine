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
