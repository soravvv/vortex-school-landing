# Local registration API (supplied, unchanged)

`server.py` and `valid_registration.json` are the client's files, unmodified.
Python 3.9+ standard library only.

```bash
npm run api                         # or: python3 local-api/server.py
curl http://127.0.0.1:8765/health
curl -i -H 'Content-Type: application/json' \
  -d @local-api/valid_registration.json http://127.0.0.1:8765/api/register   # → 201
```

- Listens on `127.0.0.1:8765`; CORS allows only `http://localhost:5173` (the Vite dev server).
- Body: `full_name`, `email`, `program`, `consent` → 201 valid, 422 invalid, 400 malformed JSON.
- Stores nothing and delivers nothing; it only acknowledges requests.
