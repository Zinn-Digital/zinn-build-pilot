# Node sample for container hosting: an Express app, not run as root.
FROM docker.io/library/node:24-alpine
WORKDIR /app
COPY package.json .
RUN npm install --omit=dev --no-audit --no-fund
COPY server.js .
USER 65534:65534
EXPOSE 8080
CMD ["node", "server.js"]
