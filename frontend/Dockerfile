# frontend/Dockerfile
FROM node:18

WORKDIR /app

COPY . .

RUN npm install
RUN npm rebuild esbuild

CMD ["npm", "run", "dev"]
