# Afiq's MERN portfolio

A learning-focused rebuild of the previous portfolio. Read docs/SETUP.md first.

- **MongoDB** stores project and blog documents.
- **Express** serves portfolio content and accepts contact submissions.
- **React** renders separate pages and shared layout components.
- **Node.js** runs the backend and development tooling.
- **Mongoose** defines document schemas and queries MongoDB.
- **Vite** builds the React frontend.

Dark/light themes, sidebar controls, responsive CSS, active navigation and dedicated routes are included. Projects and blog lists use the API with loading, empty and error states. The Contact page submits messages through the Express API for delivery by Gmail.

| URL       | Page file                     |
| --------- | ----------------------------- |
| /         | client/src/pages/Home.jsx     |
| /projects | client/src/pages/Projects.jsx |
| /blogs    | client/src/pages/Blogs.jsx    |
| /resume   | client/src/pages/Resume.jsx   |
| /contact  | client/src/pages/Contact.jsx  |

React has one HTML entry file, client/index.html. Each route has a separate JSX page rather than duplicating five HTML files. The Express production server supports refreshing nested routes.

## Folder structure

```text
client/
  public/assets/       portrait placeholder and future static files
  src/
    components/        shared Layout, ProjectCards, CollectionState
    pages/             Home, Projects, Blogs, Resume, Contact, NotFound
    hooks/             reusable data-fetching state
    services/          HTTP API calls
    styles/            shared CSS
    App.jsx            route definitions
    main.jsx           React entry point
server/
  src/
    config/            database connection
    routes/            URL-to-controller mapping
    controllers/       request handlers and database queries
    models/            MongoDB schemas
    middleware/        consistent error responses
    scripts/           repeatable non-destructive seed
    app.js             Express configuration (testable without listening)
    server.js          startup and shutdown
  tests/               API tests
  .env.example         local configuration template
docs/                  setup, requirements, design, workflow, verification
.github/workflows/     automated checks
Dockerfile             production image
compose.yaml           homelab application + MongoDB
compose.dev.yaml       local development MongoDB only
package-lock.json      reproducible dependency versions
```

## Quick start (development)

Install Node.js 22.12+ within the 22.x series, Docker Desktop on Windows, and VS Code. In the extracted project root:

```powershell
npm ci
Copy-Item server/.env.example server/.env
 docker compose -f compose.dev.yaml up -d
npm run seed
npm run dev:server
```

Leave that terminal running. Open a second terminal in the project root:

```powershell
npm run dev:client
```

Visit the localhost URL Vite prints, normally http://localhost:5173. See docs/SETUP.md for Windows, remote MongoDB, homelab deployment, updates, backups and troubleshooting.

## Contact form email delivery

The contact form submits directly to Web3Forms from the browser. Messages go to the inbox associated with the public access key in `client/src/pages/Contact.jsx`. To change the destination, replace the key and rebuild the client.

## Readable source and formatting

See [docs/READABLE-CODE.md](docs/READABLE-CODE.md). Run `npm run format` to format source, or `npm run format:check` to verify it. VS Code workspace settings enable formatting on save when the recommended Prettier extension is installed.
