// Entry point for Passenger (cPanel's "Setup Node.js App"). Passenger loads a JavaScript file as the app's main file, and `next start` is a
// CLI rather than a module it can load, so this small server stands in for it on that host only. Everywhere else (local dev, the CI build)
// the usual `next dev`, `next build` and `next start` are used.
//
// Passenger does not use the port: it swaps `listen` so that the server ends up on a socket of its own. PORT only matters when this file is
// started by hand, for example `node server.js` to check a build.

// This file only serves a build, never the dev server, so it is always production. It is set before `next` is loaded because React picks
// its production or development build when it is first required: a cPanel app left in "Development" mode would otherwise run a production
// build on the development React and break.
process.env.NODE_ENV = 'production';

const { createServer } = require('node:http');
const next = require('next');

const port = Number(process.env.PORT) || 3000;
// `dir` is the folder of this file rather than the working directory, which depends on how the host starts the app.
const app = next({ dev: false, dir: __dirname });
const handle = app.getRequestHandler();

// Passenger stops the app with SIGTERM on a restart (`tmp/restart.txt`, a new deploy) and a terminal with SIGINT. Stop taking new
// connections, let the requests in progress finish, then leave; after ten seconds leave anyway.
function stopOn(server, signal) {
  console.log(`> ${signal}: finishing the requests in progress`);
  setTimeout(() => process.exit(1), 10_000).unref();
  server.close(() => {
    app.close().finally(() => process.exit(0));
  });
  server.closeIdleConnections();
}

app
  .prepare()
  .then(() => {
    const server = createServer((req, res) => {
      handle(req, res).catch((err) => {
        console.error(err);
        if (!res.headersSent) res.statusCode = 500;
        res.end();
      });
    });

    // A failure to listen (the port is taken) is an event of the server, not an argument of the `listen` callback: without this it would be
    // thrown from nowhere and the log would not say why the app does not start.
    server.on('error', (err) => {
      console.error(err);
      process.exit(1);
    });

    server.listen(port, () => {
      const address = server.address();
      console.log(`> Ready on ${typeof address === 'string' ? address : `port ${address.port}`}`);
    });

    let stopping = false;
    for (const signal of ['SIGTERM', 'SIGINT']) {
      process.on(signal, () => {
        if (stopping) return;
        stopping = true;
        stopOn(server, signal);
      });
    }
  })
  .catch((err) => {
    // Passenger shows the log of an app that does not start: say what failed (a missing build, most of the time) before leaving.
    console.error(err);
    process.exit(1);
  });
