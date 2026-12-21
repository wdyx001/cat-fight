# 用于自己的云服务器 / 任何支持 Docker 的主机：
#   docker build -t catfight .
#   docker run -d --name catfight -p 2567:2567 catfight
# 然后访问 http://<服务器IP>:2567/garden.html （建议前面套 Caddy/Nginx 做 HTTPS + 域名）。
FROM node:24-slim

WORKDIR /app

COPY package.json package-lock.json .npmrc ./
RUN npm ci --include=dev

COPY . .
RUN npm run build

ENV NODE_ENV=production
ENV PORT=2567
EXPOSE 2567

CMD ["npm", "start"]
