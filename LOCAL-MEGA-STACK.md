# Local Mega Stack

This folder can now run as one local stack with:

```bash
docker compose up -d --build
```

## Front Door

Set `STACK_DOMAIN` in `.env` to a hostname suffix that resolves to your TrueNAS server.

The easiest option is:

```env
STACK_DOMAIN=YOUR.SERVER.IP.sslip.io
```

Example:

```env
STACK_DOMAIN=192.168.1.50.sslip.io
```

Then Caddy will expose:

- `http://portfolio.YOUR.SERVER.IP.sslip.io`
- `http://dcsa.YOUR.SERVER.IP.sslip.io`
- `http://inft.YOUR.SERVER.IP.sslip.io`
- `http://sushi.YOUR.SERVER.IP.sslip.io`
- `http://assignment3.YOUR.SERVER.IP.sslip.io`
- `http://textual.YOUR.SERVER.IP.sslip.io`

If you open the portfolio through the Caddy hostname, the portfolio will automatically generate the sibling project URLs.
Sushi API requests are also routed through the same `sushi...` hostname, so you do not need a separate public API URL for normal use.

## Direct Ports

- Portfolio: `http://YOUR-SERVER-IP:3000`
- DCSA: `http://YOUR-SERVER-IP:3001`
- INFT: `http://YOUR-SERVER-IP:3002`
- Sushi Frontend: `http://YOUR-SERVER-IP:3003`
- Assignment 3: `http://YOUR-SERVER-IP:3004`
- Textual: `http://YOUR-SERVER-IP:3005`
- Sushi Backend API debug port: `http://YOUR-SERVER-IP:5000`

The portfolio now generates local project links using the same hostname with those ports.

## Before first run

1. Put all shared app secrets in the repo root `.env`.
2. Set `STACK_DOMAIN` to your TrueNAS IP-based `sslip.io` host or your own LAN DNS suffix.
3. Set `TEXTUAL_PUBLIC_URL` to the exact URL you will open for the Textual app.
   - Direct port example: `TEXTUAL_PUBLIC_URL=http://192.168.1.50:3005`
   - Caddy hostname example: `TEXTUAL_PUBLIC_URL=http://textual.192.168.1.50.sslip.io:8080`
4. Make sure port `80` is available on the server for Caddy.
5. Make sure your TrueNAS box can reach:
   - MongoDB Atlas for `inft`
   - Supabase for `dcsa`
   - Supabase Postgres for Sushi backend
6. Run:

```bash
docker compose up -d --build
```

## Notes

- Assignment 3 uses local Postgres plus internal PHP and Node services.
- Sushi frontend rewrites old `localhost:5000` API calls to the current hostname, and Caddy proxies the API paths to the backend.
- DCSA and INFT keep using their existing external database services.
- Textual is served in the browser with `textual serve`.
- Textual Web needs a correct public URL. If the page shell loads but the app never starts, the browser is usually being pointed at the wrong host (for example `localhost` instead of your TrueNAS IP).
- Caddy is the shared local front door on port `80`.
- The root `.env` now feeds Docker Compose for DCSA, INFT, Sushi, and Assignment 3.
