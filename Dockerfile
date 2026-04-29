FROM node:18-alpine

WORKDIR /app

# نسخ ملفات package.json أولاً
COPY package*.json ./

# تثبيت الحزم
RUN npm install

# نسخ باقي الملفات
COPY . .

# تشغيل في وضع التطوير
CMD ["npm", "run", "dev"]