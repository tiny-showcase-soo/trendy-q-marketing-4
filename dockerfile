FROM node:23-alpine3.20

ENV NODE_VERSION 23.9.0

WORKDIR /src/app

COPY . .

RUN npm ci

RUN npm run build

EXPOSE 3000

CMD ["npx", "serve@latest", "out"]
