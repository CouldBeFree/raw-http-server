const tls = require('tls');
const fs = require('fs');
const path = require('path');
const { handleConnection } = require('./server.js');

const PORT = 3443;
const HOST = '127.0.0.1';

function getPath(dir, name) {
  return path.join(__dirname, dir, name)
}

const keyPath = getPath('..', 'key.pem')
const certPath = getPath('..', 'cert.pem')

const options = {
  key: fs.readFileSync(keyPath),
  cert: fs.readFileSync(certPath),
}

const server = tls.createServer(options, handleConnection);

server.listen(PORT, HOST, () => {
  console.log(`TLS server bound on ${HOST}:${PORT}`);
});
