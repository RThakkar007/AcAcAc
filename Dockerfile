FROM node:20-alpine
WORKDIR /app/backend
COPY backend/package*.json ./
COPY backend ./
RUN npm install --omit=optional
RUN npm run build
EXPOSE 4000
CMD ["npm", "run", "start:prod"]
