#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');

console.log('🔧 Setting up Micro Frontend Monorepo...\n');

// Check if all package.json files exist
const packages = ['host', 'react-app', 'vue-app'];
const missingPackages = packages.filter(pkg => !fs.existsSync(`${pkg}/package.json`));

if (missingPackages.length > 0) {
  console.log('❌ Missing package.json files in:', missingPackages.join(', '));
  process.exit(1);
}

try {
  console.log('📦 Installing dependencies...');
  execSync('npm install', { stdio: 'inherit' });

  console.log('\n✅ Setup complete!');
  console.log('\n🚀 Available commands:');
  console.log('   npm run dev          - Start all apps in parallel');
  console.log('   npm run dev:all      - Start all apps with colored output');
  console.log('   npm run dev:host     - Start only host app');
  console.log('   npm run dev:react    - Start only React app');
  console.log('   npm run dev:vue      - Start only Vue app');
  console.log('   npm run build        - Build all apps');
  console.log('   npm run test         - Run all tests');
  console.log('   npx changeset        - Create a changeset for versioning');
  console.log('   npm run version      - Update versions based on changesets');

} catch (error) {
  console.error('❌ Setup failed:', error.message);
  process.exit(1);
}