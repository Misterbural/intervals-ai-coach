# Build from repository root so skill ZIPs are compiled fresh from skills/*/SKILL.md:
#   docker build -f site/Dockerfile -t intervals-ai-coach-site .
#   docker run -d --name coach-site --restart unless-stopped -p 127.0.0.1:8080:80 intervals-ai-coach-site

FROM node:22-alpine AS builder
RUN apk add --no-cache python3

WORKDIR /repo

# Copy skill definitions & Python builder
COPY scripts/build_skills_zip.py ./scripts/build_skills_zip.py
COPY skills ./skills

# Install site dependencies first for Docker layer caching
COPY site/package.json site/package-lock.json ./site/
RUN cd site && npm ci

# Copy site source & build static bundle (prebuild generates fresh skill ZIPs)
COPY site ./site
RUN cd site && npm run build

FROM nginx:1.27-alpine
COPY site/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /repo/site/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
