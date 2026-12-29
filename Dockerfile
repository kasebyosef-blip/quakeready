FROM node:24-slim
WORKDIR /app
COPY package.json package-lock.json ./
run npm ci
copy src ./src
expose  8080
CMD ["node", "src/server.js"]