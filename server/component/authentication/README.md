# Auth (backend)

Login and signup are implemented in **auth.js** in this folder. The Express server in `../../index.js` mounts:

- `POST /auth/login` — body: `{ email, password }`
- `POST /auth/signup` — body: `{ email, password, fullName? }`

Both use Supabase Auth and return `user`, `session`, and tokens so the client can set the Supabase session.
