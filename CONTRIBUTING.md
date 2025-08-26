# Contributing to Micro Frontend Monorepo

## Development Workflow

### 1. Setup

```bash
npm run setup  # or node scripts/setup.js
```

### 2. Development

```bash
# Start all applications
npm run dev:all

# Or start individual apps
npm run dev:host    # Container app (port 3000)
npm run dev:react   # React micro frontend (port 3001)
npm run dev:vue     # Vue micro frontend (port 3002)
```

### 3. Making Changes

When you make changes to any micro frontend:

1. **Make your changes** in the appropriate package
2. **Test locally** using the dev commands
3. **Create a changeset** to document your changes:
   ```bash
   npx changeset
   ```
4. **Commit your changes**:
   ```bash
   git add .
   git commit -m "feat: your change description"
   ```

### 4. Versioning & Releases

```bash
# Update package versions based on changesets
npm run version

# Build and test everything
npm run build
npm run test

# Commit version changes
git add .
git commit -m "chore: release"
```

## Project Structure

```
├── host/                    # Container application (Module Federation host)
│   ├── src/
│   ├── webpack.config.js
│   └── package.json
├── react-app/              # React micro frontend
│   ├── src/
│   ├── webpack.config.js
│   └── package.json
├── vue-app/                # Vue micro frontend
│   ├── src/
│   ├── webpack.config.cjs
│   └── package.json
├── scripts/                # Development scripts
├── .changeset/             # Changesets configuration
├── turbo.json              # Turborepo configuration
└── package.json            # Root workspace configuration
```

## Team Guidelines

### For Host App Team

- Manage the container application
- Configure Module Federation remotes
- Handle routing and shared dependencies

### For React App Team

- Develop React-based micro frontend
- Expose components via Module Federation
- Maintain independent deployment capability

### For Vue App Team

- Develop Vue-based micro frontend
- Expose components via Module Federation
- Maintain independent deployment capability

## Best Practices

1. **Independent Development**: Each micro frontend should be developable in isolation
2. **Shared Dependencies**: Use Module Federation for sharing React, Vue, and other common libraries
3. **Consistent Tooling**: Use the monorepo scripts for consistent development experience
4. **Version Management**: Always create changesets for your changes
5. **Testing**: Ensure your changes don't break other micro frontends

## Troubleshooting

### Port Conflicts

If you get port conflicts, check these default ports:

- Host: 3000
- React App: 3001
- Vue App: 3002

### Build Issues

```bash
# Clean all builds
npm run clean

# Rebuild everything
npm run build
```

### Dependency Issues

```bash
# Clean node_modules and reinstall
rm -rf node_modules */node_modules
npm install
```
