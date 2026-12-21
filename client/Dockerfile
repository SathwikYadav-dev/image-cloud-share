FROM node:20.10.0-alpine as base

WORKDIR /app/client

ARG VITE_SERVER_URL
ARG VITE_CONNECTION_TEST_INTERVAL
ARG PORT

ENV VITE_SERVER_URL=$VITE_SERVER_URL
ENV VITE_CONNECTION_TEST_INTERVAL=$VITE_CONNECTION_TEST_INTERVAL
ENV PORT=$PORT

COPY patches /app/client/patches

COPY package.json package-lock.json /app/client/

RUN npm ci --legacy-peer-deps

COPY . /app/client

FROM base as development
CMD ["npx", "vite", "--host"]

FROM base as production
RUN npm run build
RUN npm install -g serve
CMD ["serve", "-s", "build"]