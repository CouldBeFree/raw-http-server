const net = require('net');

const server =  net.createServer(handleConnection);

function handleConnection(socket) {
  socket.on('data', (chunk) => {
    let response;
    const { method, path, version, headers } = parseRequest(chunk.toString());
    if (method === 'GET' && path === '/') {
      response = buildResponse(200, 'OK', 'Hello World!')
    } else if (method === 'GET' && path === '/headers') {
      const text = Object.entries(headers)
        .map(([key, value]) => `${key}: ${value}`)
        .join("\n");
      response = buildResponse(200, 'OK', text)
    }
    else {
      response = buildResponse(404, 'Not Found', 'Not Found')
    }
    socket.write(response);
  })
}

function parseRequest(raw) {
  const [head, body] = raw.split("\r\n\r\n");

  const lines = head.split("\r\n");

  const [method, path, version] = lines[0].split(" ");

  const headers = {};

  for (const line of lines.slice(1)) {
    const [name, ...valueParts] = line.split(":");
    headers[name.trim().toLowerCase()] = valueParts.join(":").trim();
  }

  return {
    method,
    path,
    version,
    headers,
    body,
  };
}

function buildResponse(statusCode, statusText, body, contentType = "text/plain") {
  const contentLength = Buffer.byteLength(body, "utf8");

  const lines = [
    `HTTP/1.1 ${statusCode} ${statusText}`,
    `Content-Type: ${contentType}`,
    `Content-Length: ${contentLength}`,
  ];

  return lines.join("\r\n") + "\r\n\r\n" + body;
}

if (require.main === module) {
  server.listen(3000, () => console.log(`Listening on ${server.address().port}`));
}

module.exports = { handleConnection };
