FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm run build && cd server && npm install --omit=dev
ENV PORT=3000
EXPOSE 3000
CMD ["node","server/index.js"]
