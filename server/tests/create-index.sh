#!/usr/bin/env bash
# Create Pinecone index for quickstart (integrated embeddings).
# Requires: Pinecone CLI installed (brew install pinecone-io/tap/pinecone)
# and PINECONE_API_KEY in environment or project root .env.

set -e
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"

if [ -f "$ROOT_DIR/.env" ]; then
  set -a
  source "$ROOT_DIR/.env"
  set +a
fi

if [ -z "$PINECONE_API_KEY" ]; then
  echo "PINECONE_API_KEY not set. Add it to $ROOT_DIR/.env or export it."
  exit 1
fi

INDEX_NAME="${1:-agentic-quickstart-test}"

if ! command -v pc &> /dev/null; then
  echo "Pinecone CLI not found. Install with:"
  echo "  brew tap pinecone-io/tap && brew install pinecone-io/tap/pinecone"
  exit 1
fi

echo "Creating index: $INDEX_NAME"
pc index create -n "$INDEX_NAME" -m cosine -c aws -r us-east-1 \
  --model llama-text-embed-v2 \
  --field-map "text=content"

echo "Index creation started. Wait a few seconds, then run: npm run quicktest"
