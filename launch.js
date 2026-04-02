const { exec } = require('child_process');
const path = require('path');

console.log('========================================');
console.log('   AI Study Planner - Server Launcher');
console.log('========================================\n');

const backendPath = path.join(__dirname, 'backend');

console.log('Starting server...\n');

const serverProcess = exec('node server.js', {
  cwd: backendPath
}, (error, stdout, stderr) => {
  if (error) {
    console.error('Error:', error);
    return;
  }
  console.log(stdout);
});

serverProcess.stdout.on('data', (data) => {
  console.log(data.toString());
});

serverProcess.stderr.on('data', (data) => {
  console.error(data.toString());
});

console.log('✓ Server starting...');
console.log('✓ Open your browser to: http://localhost:5000');
console.log('\nPress Ctrl+C to stop the server\n');
