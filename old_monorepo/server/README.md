# Calm server

Node server with Pinecone. Uses the **project root `.env`** for `PINECONE_API_KEY`.

## Setup

1. **Install dependencies** (from repo root or `server/`):

   ```bash
   cd server && npm install
   ```

2. **Pinecone CLI** (optional, for creating the index from this folder):

   ```bash
   brew tap pinecone-io/tap
   brew install pinecone-io/tap/pinecone
   ```

3. **Create the index** (once). Either run the script from `server/`:

   ```bash
   cd server && npm run create-index
   ```

   Or create it manually:

   ```bash
   export PINECONE_API_KEY="your-key"   # or use root .env
   pc index create -n agentic-quickstart-test -m cosine -c aws -r us-east-1 \
     --model llama-text-embed-v2 --field-map "text=content"
   ```

4. **Run the quick test** (upsert sample data + semantic search):

   ```bash
   cd server && npm run quicktest
   ```

## Scripts

| Script              | Description |
|---------------------|-------------|
| `npm run create-index` | Creates Pinecone index `agentic-quickstart-test` (requires CLI). |
| `npm run quicktest`    | Upserts sample records and runs a reranked semantic search. |
| `npm run kafka:consumer` | Runs Kafka consumer (requires Kafka via `docker compose up -d`). |

---

# Kafka

The server includes a Kafka producer/consumer for event-driven workflows.

**Start Kafka (from repo root):**

```bash
docker compose up -d
```

**Run the API** (producer publishes via `POST /events`):

```bash
cd server && npm start
```

**Run the consumer** (in a separate terminal):

```bash
cd server && npm run kafka:consumer
```

**Produce a test event:**

```bash
curl -X POST http://localhost:8001/events -H "Content-Type: application/json" -d '{"type":"journal.created","userId":"123"}'
```

**Optional `.env` (project root):**

```env
KAFKA_BROKERS=localhost:9092
KAFKA_TOPICS=calm-events
KAFKA_CONSUMER_GROUP=calm-consumer-group
KAFKA_CLIENT_ID=calm-server
```

**Code locations:**

| Path | Purpose |
|------|---------|
| `server/lib/kafka.js` | Kafka client config |
| `server/lib/kafka/producer.js` | Producer (`sendMessage`, `getProducer`) |
| `server/lib/kafka/consumer.js` | Consumer factory |
| `server/lib/kafka/run-consumer.js` | Standalone consumer process |

Use `sendMessage(topic, { value: payload })` from the producer to publish events; customize `run-consumer.js` to handle them (e.g., persist to DB, notify).

## Index

- **Name:** `agentic-quickstart-test`
- **Namespace used in quicktest:** `example-namespace`
- **Field map:** `text=content` (record field `content` is embedded)

---

# Supabase

The server uses Supabase for PostgreSQL (users, conversations, messages, journals, groups). It reads **project root `.env`** for `SUPABASE_URL` and a key.

## .env (project root)

Use either the **service_role** key (server-only, bypasses RLS) or the **anon** key:

```env
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ...   # from Dashboard → Project Settings → API (secret)
# or for quick dev:
SUPABASE_ANON_KEY=eyJ...
# or re-use existing:
SUPABASE_PWD=your-key-here
```

Get keys from [Supabase Dashboard](https://app.supabase.com) → your project → **Project Settings** → **API**.

## Running migrations (create tables)

**Option A — One shot (recommended)**

1. In Supabase Dashboard go to **Database** → **Extensions**, search for **vector**, and click **Enable** (if not already enabled).
2. Go to **SQL Editor** → **New query**.
3. Open `server/supabase/run-all-migrations.sql`, copy its entire contents, paste into the query, and click **Run**.

**Option B — Step by step**

Migrations are in `server/supabase/migrations/`. In **SQL Editor**, run in order: `00001_enable_pgvector.sql`, then `00002_calm_tables.sql`.

## Tables (from checklist)

| Table           | Purpose |
|----------------|---------|
| `users`        | id, role (user/therapist/admin), email, hashed_password, consent_flags, created_at |
| `conversations`| id, user_id, type (ai/group), created_at |
| `messages`     | id, conversation_id, sender_id, role, content, status, shared_with_therapist, embedding_vector (1536), created_at |
| `journals`     | id, user_id, answers_json, sentiment_score, created_at |
| `groups`       | id, name, description, visibility, member_count |

RLS is enabled; the server uses the **service_role** key so it can read/write all rows. For browser clients, use the **anon** key and Supabase Auth so `auth.uid()` applies to RLS.

## Using the client in code

```js
import { supabase } from "./lib/supabase.js";

const { data, error } = await supabase.from("users").select("*").limit(5);
```
