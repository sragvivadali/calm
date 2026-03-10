# Calm

Mental health support platform with a chatbot, resources, support groups, and daily journaling.

## Project Structure

```
calm/
├── client/     # React + Vite + Tailwind web app (MCP Companion UI)
├── server/     # Backend (planned)
└── README.md
```

### Client

The **MCP Companion** web app is a React + Tailwind scaffold that provides:

- **Chatbot** – Mental health conversation interface
- **Resources** – Curated articles and tools
- **Groups** – Peer support groups with chat preview
- **Daily Journal** – Guided prompts and entry history
- **Admin** – Therapist and resource management

See [client/README.md](client/README.md) for setup and usage.

### Server

Express API with auth. From the project root `.env`, the server uses `SUPABASE_URL` and `SUPABASE_ANON_KEY` (or `SUPABASE_SERVICE_ROLE_KEY`). Run the backend:

```bash
cd server
npm install
npm start
```

API: `POST /auth/login` and `POST /auth/signup` (body: `{ email, password }`, signup optional `fullName`). When `VITE_API_URL` is set in `.env` (e.g. `http://localhost:8001`), the client login/signup UI uses this backend; the backend returns session tokens and the client sets the Supabase session so the rest of the app stays authenticated.

## Quick Start

From the project root:

```bash
cd client
npm install
npm run dev
```

Then open `http://localhost:8000` in your browser.

### Authentication

Login and signup use **Supabase Auth**. The client reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from the project root `.env` (same values as `SUPABASE_URL` and `SUPABASE_ANON_KEY`). In Supabase Dashboard → Authentication → Providers, ensure **Email** is enabled so users can sign up and sign in with email/password.

## License

Private.
