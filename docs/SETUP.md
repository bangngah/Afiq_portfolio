# Step-by-step setup

## A. Install on your Windows development PC

1. VS Code: https://code.visualstudio.com/ . Open the extracted afiq-mern-portfolio folder with File > Open Folder.
2. Install Node.js 22.x, version 22.12 or newer, from https://nodejs.org/ . npm is bundled with Node. Reopen VS Code and check `node -v` and `npm -v` in Terminal > New Terminal.
3. Install Docker Desktop from https://www.docker.com/products/docker-desktop/ and follow its Windows/WSL2 prerequisites. Start Docker Desktop. Check `docker version` and `docker compose version`.
4. Optional: Git from https://git-scm.com/ for commits, branches and GitHub. MongoDB Compass from https://www.mongodb.com/products/tools/compass is optional for viewing records.

Do not use Live Server for React. Do not open index.html directly. Vite transforms JSX for the browser.

## B. Install packages and start MongoDB

In PowerShell inside the project root:

```powershell
npm ci
Copy-Item server/.env.example server/.env
docker compose -f compose.dev.yaml up -d
```

Wait until MongoDB is ready; inspect `docker compose -f compose.dev.yaml logs mongo` if connection fails. Then:

```powershell
npm run seed
```

The optional seed inserts the three starter project previews from the earlier design. It never deletes records and leaves existing matching slugs unchanged. It adds no fabricated blog posts. If you skip it, projects show an empty state.

Optional Compass connection: mongodb://127.0.0.1:27017/afiq_portfolio . Collections are projects and blogs. Development DB port is restricted to your PC loopback interface.

## C. Start backend and frontend

Terminal 1 in project root:

```powershell
npm run dev:server
```

Terminal 2 in project root:

```powershell
npm run dev:client
```

Open the URL Vite prints (normally http://localhost:5173). Leave both terminals running; Ctrl+C stops each. The API normally listens on 5000. Vite proxies /api requests to it, so browser requests use the same origin and no permissive CORS is needed.

Check http://localhost:5000/api/health and http://localhost:5000/api/projects . Health is 503 when the database is unavailable. The API fails startup clearly if MongoDB cannot be reached; it does not silently replace MongoDB with fake data.

## D. If Docker Desktop is not available

Use a local MongoDB Community installation, or use your Arch homelab's MongoDB through SSH forwarding. One option on the Arch server, in this project folder:

```bash
sudo docker compose -f compose.dev.yaml up -d
```

In a separate PowerShell terminal on Windows:

```powershell
ssh -N -L 27017:127.0.0.1:27017 afiq@SERVER_IP
```

Keep the tunnel running. The unchanged server/.env points to local port 27017, forwarded to MongoDB on Arch. Replace SERVER_IP with your server IP. Do not start a second local MongoDB on that same port. Docker is needed only on Arch for this option.

## E. Edit and learn

1. Start with Home.jsx: change profile copy.
2. Edit styles/global.css: change dark and light variables.
3. Replace client/public/assets/avatar.svg or add profile.jpg and change Home.jsx's image src to /assets/profile.jpg. Update alt text.
4. Read App.jsx for React Router routes. Layout.jsx renders the shared sidebar and Outlet for the selected page.
5. Follow useCollection.js → services/api.js → server routes → controller → model to trace a project request.
6. Add project records using Compass or modify the seed only for new slugs. The seed intentionally does not overwrite existing records. Project fields: slug, title, summary, category, featured, published, order. Only published:true appears publicly.
7. Blog records: slug, title, summary, published:true, publishedAt (date). Blog list works; full article detail pages are deferred.
8. Resume and Contact have dedicated page files but no form or PDF functionality yet.

## F. Verify before deployment

```powershell
npm test
npm run build
```

Run the manual checklist in docs/VERIFICATION.md. Tests isolate controller behavior using database mocks; they do not establish a real database connection. Validate real persistence using the checklist.

## G. Deploy to Arch with your existing Docker installation

From the parent directory on Windows:

```powershell
scp -r .\afiq-mern-portfolio afiq@SERVER_IP:/home/afiq/
ssh afiq@SERVER_IP
```

Avoid copying node_modules: transfer the original ZIP and extract on Arch if your edited folder already has installed dependencies. Adjust the username/home directory if necessary.

On Arch:

```bash
cd ~/afiq-mern-portfolio
sudo docker compose config
sudo docker compose up -d --build
sudo docker compose exec portfolio node server/src/scripts/seed.js
sudo docker compose ps
```

Open http://SERVER_IP:8088 . This production image builds React and serves the compiled frontend plus API through Express. MongoDB is a separate container on the internal Compose network, without a host port. Database files persist in a named volume.

If the earlier static portfolio is still using 8088, stop it from its own folder, or change this project's host port to 8089. Keep Nextcloud in its separate Compose folder.

Your Arch host needs Docker only; Node runs inside the image. MongoDB 8 requires supported CPU hardware including AVX on x86-64. If MongoDB exits immediately with an illegal-instruction error, check CPU compatibility. Public domain/HTTPS/tunnel setup is a later step.

## H. Updates and backups

After source edits, rebuild with `sudo docker compose up -d --build`. File edits are baked into this image, unlike the original static bind-mount setup. Theme preference is browser-local; project/blog records are in MongoDB.

Before database changes, back up from Arch:

```bash
sudo docker compose exec -T mongo mongodump --db afiq_portfolio --archive > portfolio-backup.archive
```

Store another copy off the server. Restore into the same database only after reviewing which records will be merged/overwritten:

```bash
sudo docker compose exec -T mongo mongorestore --archive < portfolio-backup.archive
```

`docker compose down` retains the database volume. `docker compose down -v` deletes database volumes; do not use it for routine restarts.

## I. Troubleshooting

- npm not recognized: reopen terminal after installing Node.
- engine/version errors: check Node version; use Node 22.12+ in 22.x.
- Mongo connection fails: start the database and check server/.env; use 127.0.0.1 for local development, mongo inside Compose.
- API proxy failure: start backend in terminal 1, confirm port 5000.
- No cards: run seed against the same database used by the API.
- Direct route refresh: supported by the Express production catch-all; don't deploy only source JSX to Nginx.
- Port 8088 allocated: change only the host side of 8088:5000.
- /api/health unavailable after starting Docker: check `sudo docker compose logs --tail=80`.
- No MongoDB password: this learning configuration keeps MongoDB unpublished on an isolated Docker network. Before allowing external DB clients, add authentication and access controls. Never forward its port publicly.

References: https://vite.dev/guide/ ; https://expressjs.com/ ; https://mongoosejs.com/docs/connections.html ; https://docs.docker.com/compose/gettingstarted/
