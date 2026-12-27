# syntax=docker/dockerfile:1.7

FROM node:22-alpine AS builder
RUN corepack enable
ENV npm_config_inject_workspace_packages=true
# pnpm 11 re-checks deps before every `pnpm run`; on a cached install layer it re-installs without a TTY and aborts. Install is frozen.
ENV pnpm_config_verify_deps_before_run=false
WORKDIR /repo

COPY pnpm-lock.yaml pnpm-workspace.yaml .npmrc package.json tsconfig.base.json ./
COPY packages/ui/package.json               packages/ui/package.json
COPY packages/ui/design-system/package.json packages/ui/design-system/package.json
RUN --mount=type=cache,id=tallwatch-pnpm,target=/pnpm/store \
    pnpm install --frozen-lockfile --store-dir /pnpm/store --filter @tallwatch/design-system...

# ui is source-consumed (transpilePackages in next.config.ts).
COPY packages/ui ./packages/ui
RUN pnpm --filter @tallwatch/design-system build

# --- runtime: the static export, served by Caddy ---
FROM caddy:2.8-alpine AS runtime
COPY --from=builder /repo/packages/ui/design-system/out /srv
COPY <<EOF /etc/caddy/Caddyfile
:80 {
	root * /srv
	try_files {path} {path}.html
	# Next exports social cards with no extension, and Caddy never sniffs a type.
	@og path /opengraph-image */opengraph-image
	header @og Content-Type image/png
	# As text, because browsers download text/markdown.
	@md path *.md
	header @md Content-Type "text/plain; charset=utf-8"
	file_server
	handle_errors 404 {
		rewrite * /404.html
		file_server
	}
}
EOF
EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --start-interval=1s --retries=3 \
  CMD ["wget", "-q", "--spider", "http://127.0.0.1/"]
