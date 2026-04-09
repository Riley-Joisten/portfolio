# TrueNAS + Cloudflare Tunnel Setup

This guide is the safest way to make this stack public from a local TrueNAS SCALE server.

It assumes:

- TrueNAS SCALE is hosting the project files
- Docker Compose is available for your app stack
- You own a domain that is managed by Cloudflare

## Why this setup

- You do not need to expose your home IP directly
- You do not need router port forwards
- You do not need host port 80 for the public side
- You can keep the TrueNAS admin UI private

## 1. Move the TrueNAS WebUI off 80/443

In TrueNAS:

1. Open `System Settings -> General Settings -> GUI -> Settings`
2. Change:
   - `Web Interface HTTP Port` to `81`
   - `Web Interface HTTPS Port` to `444`
3. Save and reconnect to the admin UI on the new port

Example:

- `http://TRUENAS-IP:81`
- `https://TRUENAS-IP:444`

TrueNAS documents that the default Web Interface ports are `80` and `443`, and both can be changed in GUI settings.

## 2. Update this stack's environment

In the repo root `.env`, set:

```env
CADDY_HTTP_PORT=8080
STACK_DOMAIN=example.com
CLOUDFLARE_TUNNEL_TOKEN=paste-the-token-from-cloudflare
```

Notes:

- `CADDY_HTTP_PORT=8080` avoids collisions with host port `80`
- `STACK_DOMAIN` should be your real public domain suffix, not `sslip.io`, when publishing to the internet
- This stack will then expect hostnames like `portfolio.example.com`, `dcsa.example.com`, and so on
- `CLOUDFLARE_TUNNEL_TOKEN` is only needed if you want the compose stack to launch `cloudflared` for you

You also need the rest of the existing app secrets in `.env`.

## 3. Start the stack

From the project root:

```bash
docker compose up -d --build
```

Test locally on your LAN first:

- `http://TRUENAS-IP:8080`

You can also test individual apps on their direct ports from `docker-compose.yml`.

## 4. Create a Cloudflare Tunnel

In Cloudflare:

1. Add your domain to Cloudflare if it is not already there
2. Go to `Zero Trust` or `Networking -> Tunnels`
3. Create a new tunnel
4. Choose the Docker connector setup
5. Copy the tunnel token from the generated `cloudflared` install command

Cloudflare documents that remotely managed tunnels can run with only the tunnel token.

## 5. Run the tunnel on the TrueNAS box

This repo now includes an optional `cloudflared` service in `docker-compose.yml` under the `public` profile.

Start the private stack only:

```bash
docker compose up -d --build
```

Start the stack plus the public tunnel:

```bash
docker compose --profile public up -d --build
```

If you prefer to keep `cloudflared` outside the main stack, you can still run it separately with:

```bash
docker run -d \
  --name cloudflared \
  --restart unless-stopped \
  cloudflare/cloudflared:latest \
  tunnel --no-autoupdate run --token YOUR_TUNNEL_TOKEN
```

## 6. Publish hostnames through the tunnel

In the Cloudflare tunnel dashboard, add published application routes like:

- `portfolio.example.com` -> `http://TRUENAS-IP:8080`
- `dcsa.example.com` -> `http://TRUENAS-IP:8080`
- `inft.example.com` -> `http://TRUENAS-IP:8080`
- `sushi.example.com` -> `http://TRUENAS-IP:8080`
- `assignment3.example.com` -> `http://TRUENAS-IP:8080`
- `textual.example.com` -> `http://TRUENAS-IP:8080`

Why all of them point to the same local port:

- Caddy reads the requested hostname and forwards to the correct internal container
- The hostname routing rules already live in `infra/caddy/Caddyfile`

## 7. Match the public hostnames to this repo

The Caddy config expects:

- `portfolio.<STACK_DOMAIN>`
- `dcsa.<STACK_DOMAIN>`
- `inft.<STACK_DOMAIN>`
- `sushi.<STACK_DOMAIN>`
- `assignment3.<STACK_DOMAIN>`
- `textual.<STACK_DOMAIN>`

That means if `STACK_DOMAIN=example.com`, your Cloudflare tunnel routes should use those exact names.

## 8. Keep the admin UI private

Do not publish:

- the TrueNAS WebUI
- direct database ports
- direct backend debug ports unless you really need them

If you want an extra safety layer, put Cloudflare Access in front of any app that should not be fully public.

## Troubleshooting

### Public hostname shows the wrong app

Check that:

- `STACK_DOMAIN` matches your real domain in `.env`
- the request is reaching Caddy on `CADDY_HTTP_PORT`
- the hostname in Cloudflare exactly matches the Caddy hostname

### Tunnel works but app does not load

Test the origin from your LAN first:

```bash
curl -H "Host: portfolio.example.com" http://TRUENAS-IP:8080
```

If that works locally, the tunnel side is usually the remaining issue.

### Compose starts but `cloudflared` exits immediately

Check that:

- `CLOUDFLARE_TUNNEL_TOKEN` is present in `.env`
- you started Compose with `--profile public`
- the token came from the same tunnel where you created the public hostnames

### Port 8080 is also busy

Set a different host port in `.env`, for example:

```env
CADDY_HTTP_PORT=18080
```

Then point the Cloudflare route to `http://TRUENAS-IP:18080`.
