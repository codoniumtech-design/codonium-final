# --- build static export ---
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Relative API paths in production: nginx proxies /api and /admin to the
# backend container on the same origin (no CORS needed).
ENV NEXT_PUBLIC_API_URL=""
# Google Analytics 4 — codonium.in property, stream ID 12319047325.
ENV NEXT_PUBLIC_GA_ID="G-TE8WJNRS7B"
RUN npm run build

# --- serve with nginx ---
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 80
