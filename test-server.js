// Minimal Test Server - Verify Node.js Works
const http = require('http');

const PORT = 5000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Test Server Works!</title>
      <style>
        body {
          font-family: Arial;
          text-align: center;
          padding: 50px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }
        h1 { font-size: 48px; }
        .success { font-size: 64px; margin: 20px; }
      </style>
    </head>
    <body>
      <div class="success">✅</div>
      <h1>SUCCESS!</h1>
      <h2>Node.js Server is Working!</h2>
      <p style="font-size: 20px;">If you see this, your server CAN run.</p>
      <p style="font-size: 18px;">Now try the full app: Close this and run START-HERE.bat</p>
      <hr style="margin: 40px 0;">
      <p>Server running on: http://localhost:${PORT}</p>
      <p>Request URL: ${req.url}</p>
    </body>
    </html>
  `);
});

server.listen(PORT, () => {
  console.log('');
  console.log('╔════════════════════════════════════════════╗');
  console.log('║   ✅ TEST SERVER RUNNING SUCCESSFULLY!    ║');
  console.log('╚════════════════════════════════════════════╝');
  console.log('');
  console.log(`🌐 Open your browser to: http://localhost:${PORT}`);
  console.log('');
  console.log('If you see a success page, Node.js works!');
  console.log('Press Ctrl+C to stop this test server');
  console.log('');
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log('');
    console.log('❌ ERROR: Port 5000 is already in use!');
    console.log('');
    console.log('Solutions:');
    console.log('1. Close any other programs using port 5000');
    console.log('2. Or something is already running - try opening http://localhost:5000');
    console.log('');
  } else {
    console.log('❌ Error:', err.message);
  }
});
