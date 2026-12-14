# Development process

A conventional layered structure supports the software development lifecycle; folders alone do not replace requirements, reviews or tests.

## 1. Requirements (current scope)

- Preserve the previous portfolio's visual style and responsive layout.
- Provide separate React page modules and routes for About, Projects, Blogs, Resume and Contact.
- Persist project/blog content in MongoDB and query through Express.
- Retain dark/light preference and sidebar interactions.
- Treat article details, admin editing, resume uploads and contact messages as later work.

Acceptance: all five URLs render; active navigation follows the route; API requests return database records or an honest error/empty state; records survive container restart; production nested routes refresh successfully.

## 2. Design

Browser → React → /api via HTTP → Express route → controller → Mongoose model → MongoDB.

Development uses Vite :5173 proxying to Express :5000; production uses one Express origin serving built assets and /api. Container port 5000 maps to host :8088. Browser code never connects directly to MongoDB or receives its URI.

Database schemas are in server/src/models. Public reads filter published:true. No public mutations are exposed. GET /api/projects returns {data:[project]}; GET /api/blogs returns {data:[blog summary]}; GET /api/health reports database readiness; unknown /api paths return JSON 404. Errors use generic 503 responses.

## 3. Implement

Create a branch such as feature/resume-page. Change the page component, then add routes/controllers/models only if its requirements need server data. Keep shared UI in components and HTTP logic in services. Keep real .env files out of Git. Do not copy credentials into client code.

## 4. Validate

Run npm test and npm run build. Complete docs/VERIFICATION.md. Add a behavior-focused test for meaningful API changes. Have someone review the diff before merging if collaborating.

## 5. Release and maintain

Commit package-lock.json for repeatable installs; npm ci uses it. GitHub Actions runs tests and frontend build on pushes/PRs. Back up MongoDB before schema/data changes, then build the Docker image and smoke-test its routes. Record changes in CHANGELOG.md. Future breaking schema changes need a migration plan rather than blindly re-running seed.

Suggested first Git commands after installing Git:

```bash
git init
git add .
git commit -m "Create MERN portfolio foundation"
git switch -c feature/resume-page
```

There is no single mandatory 'traditional' folder standard. This project uses a client/server split, reusable UI components, and routes/controllers/models on the backend because those responsibilities are easy to follow while learning.
