# images-cloud

images-cloud is a self-hosted image gallery with a React web client and an Express API. Users can sign in to browse, upload, download, and delete images, and edit images in the gallery.

## Features

- User authentication and private image galleries
- Image upload, download, and deletion
- Thumbnail and progressive-image previews
- In-browser image editing
- API health endpoint and a web status page at `/status`

## Run with Docker Compose

Requirements: Docker with the Compose plugin.

1. Copy `.env.example` to `.env`.
2. Set `APP_SECRET` in `.env` to a long, unique random value. Do not use the example value in a real deployment.
3. Start the development services:

   ```sh
   docker compose up --build
   ```

4. Open the client at `http://localhost:3000`. The API listens at `http://localhost:3001`.

Stop the services with `docker compose down`. Uploaded images are stored in the `server_images` Docker volume.

## Configuration

The root `.env` file configures Compose:

| Variable | Purpose | Example |
| --- | --- | --- |
| `CLIENT_PORT` | Client port | `3000` |
| `SERVER_PORT` | API port | `3001` |
| `SERVER_URL` | API URL used by the client | `http://localhost:3001` |
| `CONNECTION_TEST_INTERVAL` | Client health/auth check interval in milliseconds | `5000` |
| `JWT_EXPIRATION` | Authentication token lifetime | `30` |
| `APP_SECRET` | Secret used to sign authentication tokens | Set a unique random value |

Never commit `.env` files or production secrets.

## Project layout

- `client/` — React, TypeScript, and Vite frontend
- `server/` — Express, TypeScript, and SQLite backend
- `docker-compose.yml` — local development services

## Development

The Compose setup builds and runs both development services, with the client and server source directories mounted for live updates. The client can also be built with `npm run build` from `client/`. The server provides `yarn build` and `yarn test` scripts from `server/`.

## License

This project is distributed under the MIT License. See the `license` fields in the client and server package manifests.
