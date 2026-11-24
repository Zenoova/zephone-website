// Passenger (cPanel's "Setup Node.js App") requires a JS file it can load directly as
// the app's entry point: `next start` is a CLI wrapper, not something Passenger can
// require(), so this thin server replaces it for that hosting path only. Local dev and
// the CI build still use the normal `next dev` / `next build` / `next start` commands.
const { createServer } = require('node:http');
const next = require('next');

const port = process.env.PORT || 3000;
const app = next({ dev: false });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(port, (err) => {
    if (err) throw err;
    console.log(`> Ready on port ${port}`);
  });
});
