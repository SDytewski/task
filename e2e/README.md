# Cypress practice

From the Taskmaker repository root, install the dependencies and start Taskmaker:

```powershell
npm.cmd ci
npm.cmd --prefix e2e ci
$env:HOST = '127.0.0.1'
$env:PORT = '3107'
npm.cmd start
```

In a second terminal at the repository root:

```powershell
npm.cmd --prefix e2e run typecheck
npm.cmd --prefix e2e test
npm.cmd --prefix e2e run open
```

The test suite runs against the local app at http://127.0.0.1:3107/task/.
Start with `specs/tasks.cy.ts`, then add tests for editing, deleting, and form validation.
