# `intervals-ai-coach` Showcase Site

Static Vite + React + TypeScript + Tailwind CSS landing page for `intervals-ai-coach` (bilingual EN/FR, Dark/Light telemetry theme, interactive 6-sport showcase, live Readiness simulator, install checklist, and direct download of the 6 validated Claude Skill ZIPs).

---

## Local Development & Build

Requires **Node.js 22+** and **Python 3** (used by `prebuild`/`predev` to generate fresh skill ZIPs from `../skills/` into `site/public/downloads/`).

```bash
cd site
npm ci
npm run dev         # Local dev server (production view — TODO blocks hidden)
npm run dev:todos   # Review mode (displays remaining TODO(...) slots for editing)
npm run build       # Type-check + production build + fails if any TODO( leaks into dist/
npm run build:todos # Review build with TODO slots visible
npm run lint        # Oxlint check
```

### Adding Personal Content & Real Screenshots

- **Screenshots**: drop anonymized images into `site/public/screenshots/` named `claude-chat.{webp,png,jpg}`, `intervals-calendar.{webp,png,jpg}` (also used automatically in the Hero), and `bike-computer.{webp,png,jpg}` — the gallery appears automatically on the next build.
- **Author bio, conversation excerpt & extra FAQ answers**: fill `site/src/config/siteMedia.ts` — each block stays hidden in production while `null` and appears automatically once populated.

---

## VPS Deployment (Public via Cloudflare Tunnel, No Access Lock)

Pick whichever serving method matches your VPS setup, bind it to `127.0.0.1` (e.g. port `8080`), and expose a **public** route in **Cloudflare Zero Trust → Networks → Tunnels → Public Hostname**:
- Subdomain / Domain: `coach.yourdomain.com`
- Service URL: `http://localhost:8080`
- Do **not** attach a Cloudflare Access application so the showcase site stays publicly reachable.

### Option 1 — Docker (Recommended if your VPS uses Docker)

Build and run from the **repository root** (so the multi-stage `Dockerfile` packages the latest `skills/*.zip` automatically):

```bash
git pull
docker build -f site/Dockerfile -t intervals-ai-coach-site .
docker rm -f coach-site 2>/dev/null || true
docker run -d --name coach-site --restart unless-stopped \
  -p 127.0.0.1:8080:80 \
  intervals-ai-coach-site
```

Or with `docker-compose.yml` placed at the repo root:

```yaml
services:
  coach-site:
    build:
      context: .
      dockerfile: site/Dockerfile
    container_name: coach-site
    restart: unless-stopped
    ports:
      - "127.0.0.1:8080:80"
```

### Option 2 — Native Nginx on the VPS

Build locally on the VPS (or upload `site/dist/`):

```bash
cd /opt/intervals-ai-coach/site
npm ci && npm run build
```

Then add `/etc/nginx/sites-available/coach-site`:

```nginx
server {
    listen 127.0.0.1:8080;
    server_name _;

    root /opt/intervals-ai-coach/site/dist;
    index index.html;

    gzip on;
    gzip_types text/plain text/css application/javascript application/json image/svg+xml;

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

Enable and reload:

```bash
sudo ln -sf /etc/nginx/sites-available/coach-site /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

### Option 3 — Caddy on the VPS

Add to `/etc/caddy/Caddyfile`:

```caddy
http://127.0.0.1:8080 {
    root * /opt/intervals-ai-coach/site/dist
    encode gzip zstd
    file_server
    try_files {path} /index.html
}
```

Reload with `sudo systemctl reload caddy`.
