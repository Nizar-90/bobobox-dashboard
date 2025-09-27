FROM node:18-alpine

WORKDIR /app

# Salin file package dan skema prisma
COPY package*.json ./
COPY prisma ./prisma/

# Install semua dependencies
RUN npm install

COPY prisma ./prisma/

RUN npx prisma generate

COPY . .

EXPOSE 3001

CMD ["sh", "-c", "npm install && npx prisma generate && npm run dev"]