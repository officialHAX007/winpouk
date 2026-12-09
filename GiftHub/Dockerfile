FROM node:22-bookworm-slim
WORKDIR /app
COPY package*.json ./
COPY client/package*.json ./client/
COPY server/package*.json ./server/
RUN npm install
COPY . .
RUN npm run build
ENV NODE_ENV=production
ENV DATA_DIR=/app/data
ENV UPLOAD_DIR=/app/data/uploads
ENV CLIENT_DIST_DIR=../client/dist
EXPOSE 4000
CMD ["sh", "-c", "npm run db:push && npm start"]
