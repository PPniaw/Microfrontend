#!/bin/bash

echo "Setting up Micro Frontend project..."

# Install dependencies for host
echo "Installing host dependencies..."
cd host
npm install

# Install dependencies for react-app
echo "Installing react-app dependencies..."
cd ../react-app
npm install

# Install dependencies for vue-app
echo "Installing vue-app dependencies..."
cd ../vue-app
npm install

echo "Setup complete!"
echo ""
echo "To start the applications:"
echo "1. Terminal 1: cd host && npm start (port 3000)"
echo "2. Terminal 2: cd react-app && npm start (port 3001)" 
echo "3. Terminal 3: cd vue-app && npm run dev (port 3002)"