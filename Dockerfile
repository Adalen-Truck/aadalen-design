# The design site (docs/): VitePress builds it, oauth2-proxy serves it behind
# Entra, as the staff handbook does. One container, no nginx: oauth2-proxy
# serves the static files itself (`upstreams = file://…`, deploy/oauth2-proxy.cfg).
#
# Avenir Next is licensed and this repository is public, so the font files are
# not in it. FONTS_IMAGE names an image that holds them: the customer portal's
# web image, whose nginx serves them under assets/ (a private package on
# ghcr.io, which the Dokploy host can pull). The build copies the two files in
# from it. Without the build argument, or if the image has no such files, the
# site sets its text in Montserrat instead (docs/.vitepress/theme/style.css).

ARG FONTS_IMAGE=alpine:3.22
FROM ${FONTS_IMAGE} AS fonts

FROM node:24.22.3-alpine AS build
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN --mount=type=bind,from=fonts,source=/,target=/fonts-image \
    mkdir -p docs/public/fonts && \
    for face in Regular Demi; do \
      file=$(ls /fonts-image/usr/share/nginx/html/assets/AvenirNextLTPro-$face*.woff2 2>/dev/null | head -n 1); \
      if [ -n "$file" ]; then cp "$file" "docs/public/fonts/AvenirNextLTPro-$face.woff2"; echo "Avenir $face from $file"; \
      else echo "No Avenir $face in FONTS_IMAGE: the site falls back to Montserrat"; fi; \
    done
RUN pnpm docs:build

FROM quay.io/oauth2-proxy/oauth2-proxy:v7.15.6 AS runtime
COPY --from=build /app/docs/.vitepress/dist /srv/design
COPY deploy/oauth2-proxy.cfg /etc/oauth2-proxy.cfg
EXPOSE 4180
CMD ["--config=/etc/oauth2-proxy.cfg"]
