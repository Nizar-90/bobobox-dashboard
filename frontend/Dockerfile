# frontend/Dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package.json dan lock file terlebih dahulu
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy sisa kode aplikasi
COPY . .

# Expose port yang digunakan oleh Next.js
EXPOSE 3000

# Perintah untuk menjalankan development server
CMD ["npm", "run", "dev"]