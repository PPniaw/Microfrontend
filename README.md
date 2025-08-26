# Micro Frontend Monorepo

A monorepo setup using Turborepo, PNPM workspaces, and Module Federation for micro frontends.

## Architecture

- **Host App** (`@micro-frontend/host`) - Container application that loads micro frontends
- **React App** (`@micro-frontend/react-app`) - React-based micro frontend
- **Vue App** (`@micro-frontend/vue-app`) - Vue-based micro frontend

## Getting Started

### Prerequisites
- Node.js 18+
- PNPM (recommended) or NPM

### Installation
```bash
# Install dependencies for all packages
npm install

# Or if you have pnpm
pnpm install
```

### Development

```bash
# Start all apps in development mode
npm run dev

# Start specific apps
npm run dev:host     # Host container app
npm run dev:react    # React micro frontend
npm run dev:vue      # Vue micro frontend
```

### Building

```bash
# Build all packages
npm run build

# Build specific packages
npm run build:host
npm run build:react
npm run build:vue
```

### Testing

```bash
# Run tests for all packages
npm run test
```

## Workspace Structure

```
├── host/                    # Container application
├── react-app/              # React micro frontend
├── vue-app/                # Vue micro frontend
├── package.json            # Root package.json
├── pnpm-workspace.yaml     # PNPM workspace config
├── turbo.json              # Turborepo configuration
└── .changeset/             # Changesets configuration
```

## Version Management

This project uses [Changesets](https://github.com/changesets/changesets) for version management:

```bash
# Create a changeset (after making changes)
npx changeset

# Version packages based on changesets
npm run version

# Release packages
npm run release
```

## Team Workflow

1. Make changes to your micro frontend
2. Create a changeset: `npx changeset`
3. Commit your changes
4. When ready to release, run `npm run version` and `npm run release`

Each micro frontend can be versioned and released independently while sharing common tooling and dependencies.