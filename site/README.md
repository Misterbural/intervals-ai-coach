# `intervals-ai-coach` Showcase Site

Static Vite + React + TypeScript + Tailwind CSS landing page for `intervals-ai-coach` (bilingual EN/FR, Dark/Light telemetry theme, interactive 6-sport showcase, live Readiness simulator, install checklist, and direct download of the 6 validated Claude Skill ZIPs).

---

## Local Development & Build

Requires **Node.js 22+** and **Python 3** (used by `prebuild`/`predev` to generate fresh skill ZIPs from `../skills/` into `site/public/downloads/`).

```bash
cd site
npm ci
npm run dev       # Local dev server (auto-builds skill ZIPs first)
npm run build     # Type-check + build production bundle into site/dist/
npm run lint      # Oxlint check
```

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
