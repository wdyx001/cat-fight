# 云部署镜像：Hugging Face Spaces / Render / Koyeb / 任意 Docker 平台均可用。
# 服务器同时提供静态前端（dist/client）与 WebSocket 房间服务，监听 0.0.0.0:${PORT}。
FROM node:22-bookworm-slim

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
RUN npm run build

ENV NODE_ENV=production
ENV HOST=0.0.0.0
# Hugging Face Spaces (Docker) 默认把 7860 端口暴露为公网 HTTPS/WSS。
ENV PORT=7860
EXPOSE 7860

CMD ["npm", "start"]
