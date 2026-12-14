# Readable source code

The entire project source has been formatted with separate lines, two-space indentation, readable JSX and normal CSS blocks. Short comments identify the main responsibilities. Application behaviour and page design are preserved.

## Open and edit

Start with `client/src/pages/Home.jsx` for the About page. Imports appear at the top, followed by the component function, data loading, and the returned page markup. The profile section comes before featured projects.

After extracting this updated archive, run `npm ci` in its root before starting the development servers. Prettier is a development dependency; no extra global installation is required.

## Keep the formatting readable

Run in the project root:

```powershell
npm run format
```

This formats supported source and configuration files. It does not start the website.

```powershell
npm run format:check
```

This checks formatting without changing files.

In VS Code, install **Prettier - Code formatter** by **Prettier**, extension ID `esbenp.prettier-vscode`. The included workspace settings enable Format on Save and word wrapping. Without the extension, the npm formatting commands still work. You can also right-click a file and choose Format Document after installing it.

## Replacing an existing local checkout

Stop both Node development terminals with Ctrl+C. Back up your current project first, especially any personal edits. The new archive contains the original project content reformatted; it cannot include changes made only on your Windows PC.

Extract into a separate folder to review before replacing files. Preserve your real `server/.env`; it is intentionally absent from the ZIP. MongoDB data is not inside this ZIP. Keep the same Compose project/directory identity when reusing an existing local volume; starting from a differently named project folder can select a different Compose project and therefore a new volume.

If you already changed Home.jsx or another source file, you can preserve it and format it with the new formatter rather than overwriting it with the original text.

During local development, saved frontend changes update or reload the browser through Vite. Production assets are still built/minified for delivery; edit source files in `client/src`, not generated files in `client/dist`.
