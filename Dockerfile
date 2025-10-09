FROM node:22-slim AS builder

ARG API_URL=http://backend:5000
ENV VITE_API_URL=$API_URL

WORKDIR /app
COPY ./package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.25-alpine
COPY --from=builder /app/build /usr/share/nginx/html
COPY default.conf.template /etc/nginx/templates/default.conf.template
EXPOSE 80

ENTRYPOINT ["/bin/sh", "-c", "envsubst '$VITE_API_URL' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"]
