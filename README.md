[README.md](https://github.com/user-attachments/files/36024031/README.md)
# Sample Node.js application with GitHub Actions

A tiny Node.js project demonstrating an automated build and test workflow.

## Run locally

```bash
npm install
npm run build
npm test
```

The project uses Node.js built-in test runner (`node:test`), so no test framework dependency is required.

## GitHub Actions

The workflow is in `.github/workflows/node-ci.yml`.

It runs on:
- Pushes to `main`
- Pull requests targeting `main`

The job checks out the repository, sets up Node.js 22, installs dependencies, runs the build check, and executes the tests.
