#!/usr/bin/env node

const { spawn } = require('child_process');

console.log('🚀 Starting Micro Frontend Development Environment...\n');

// Start all micro frontends in parallel
const processes = [
  { name: 'Host', cmd: 'npm', args: ['run', 'dev:host'], color: '\x1b[36m' }, // Cyan
  { name: 'React App', cmd: 'npm', args: ['run', 'dev:react'], color: '\x1b[33m' }, // Yellow
  { name: 'Vue App', cmd: 'npm', args: ['run', 'dev:vue'], color: '\x1b[35m' } // Magenta
];

processes.forEach(({ name, cmd, args, color }) => {
  const child = spawn(cmd, args, { stdio: 'pipe' });

  child.stdout.on('data', (data) => {
    console.log(`${color}[${name}]\x1b[0m ${data.toString().trim()}`);
  });

  child.stderr.on('data', (data) => {
    console.log(`${color}[${name}]\x1b[0m ${data.toString().trim()}`);
  });

  child.on('close', (code) => {
    console.log(`${color}[${name}]\x1b[0m Process exited with code ${code}`);
  });
});

console.log('📱 Applications will be available at:');
console.log('   Host (Container): http://localhost:3000');
console.log('   React App: http://localhost:3001');
console.log('   Vue App: http://localhost:3002');
console.log('\n💡 Press Ctrl+C to stop all processes\n');