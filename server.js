const { onRequest } = require('firebase-functions/v2/https');
const path = require('path');
const next = require('next');

const app = next({
  dev: false,
  conf: {
    distDir: '.next', // Thay đổi distDir
  },
});
const handle = app.getRequestHandler();
let nextAppInitialized = false;

exports.nextJsServer = onRequest({ timeoutSeconds: 60, memory: '512MiB' }, async (req, res) => {
  try {
    if (!nextAppInitialized) {
      console.log('Starting app.prepare...');
      await app.prepare();
      console.log('app.prepare completed');
      nextAppInitialized = true;
    }

    return handle(req, res);
  } catch (error) {
    console.error('Error in Next.js function:', error);
    res.status(500).send(`Detailed error: ${error.message}`);
  }
});
