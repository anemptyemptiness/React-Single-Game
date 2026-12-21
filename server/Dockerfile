FROM node:24-alpine

WORKDIR /app

COPY package.json package-lock.json ./

COPY ./src ./

RUN npm install

COPY . ./

CMD node src/server.js