# NPM Package Management and Security Guide

## 1. What is npm?

npm (Node Package Manager) is used to install, manage, update,
and audit JavaScript packages.

### Check Node.js and npm versions

```bash
node -v
npm -v
```

## 2. Install Project Dependencies

Install all dependencies defined in package.json:

```bash
npm install
```

Install a production dependency:

```bash
npm install axios
```

Install a development dependency:

```bash
npm install -D vite
```

## 3. Check Installed Packages

List direct dependencies:

```bash
npm list --depth=0
```

List all dependencies:

```bash
npm list
```

Check outdated packages:

```bash
npm outdated
```

## 4. Understanding npm audit

The npm audit command checks dependencies against known
security vulnerabilities.

```bash
npm audit
```

### Vulnerability Severity Levels

| Severity | Priority |
|----------|----------|
| Low | Low |
| Moderate | Medium |
| High | High |
| Critical | Urgent |

A reported vulnerability does not necessarily mean the
application is exploitable. Its actual risk depends on
how the affected package is used.

## 5. Fix Vulnerabilities Safely

First, run:

```bash
npm audit fix
```

This attempts to resolve vulnerabilities without making
breaking changes outside the declared dependency ranges.

Afterward, check again:

```bash
npm audit
```

## 6. Understand Breaking Changes

Sometimes npm recommends:

```bash
npm audit fix --force
```

The --force flag can install packages outside the
version ranges defined in package.json.

This may introduce breaking changes.

**Do not use --force blindly.**

Before upgrading:

1. Check the current package versions.
2. Read the migration guide.
3. Commit your current working code.
4. Upgrade compatible packages together.
5. Test the application.
6. Run npm audit again.

## 7. Check Why a Package Is Installed

Example:

```bash
npm explain esbuild
```

Or:

```bash
npm ls esbuild
```

This helps identify which dependency installed the
vulnerable package.

Example dependency relationship:

```text
React Project
└── Vite
    └── esbuild
```

If esbuild is a transitive dependency, upgrading Vite
may resolve its vulnerabilities.

## 8. Understanding package.json

Example:

```json
{
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^4.3.9"
  }
}
```

### dependencies

Packages required by the application.

Examples:

- React
- React DOM
- Axios
- React Router

### devDependencies

Packages primarily used for development and building.

Examples:

- Vite
- ESLint
- Vite React Plugin

## 9. Understanding Version Numbers

Example:

```text
4.3.9
│ │ └── Patch
│ └──── Minor
└────── Major
```

- Major: potentially breaking changes.
- Minor: new backward-compatible features.
- Patch: backward-compatible bug fixes.

### Version Range Symbols

| Symbol | Example | Meaning |
|--------|---------|---------|
| ^ | ^4.3.9 | Compatible updates within major 4 |
| ~ | ~4.3.9 | Patch updates within minor 4.3 |
| Exact | 4.3.9 | Only this version |

## 10. Update Packages

Update packages within their allowed version ranges:

```bash
npm update
```

Check outdated packages:

```bash
npm outdated
```

Update a specific package:

```bash
npm install package-name@latest
```

Always check compatibility before installing a new
major version.

## 11. Understanding package-lock.json

The package-lock.json file records the exact dependency
versions installed in the project.

It helps ensure reproducible installations.

Commit both files to Git:

- package.json
- package-lock.json

Do not commit node_modules.

## 12. Clean Dependency Installation

If dependencies become corrupted or inconsistent:

```bash
rm -rf node_modules
npm ci
```

npm ci installs dependencies using package-lock.json.

Use this when the lock file is present and synchronized
with package.json.

Do not delete package-lock.json as the first solution
to security vulnerabilities.

## 13. Install Script Security

Some packages execute scripts during installation.

Example warning:

```text
esbuild@0.18.20
postinstall: node install.js
```

Review pending installation scripts:

```bash
npm install-scripts ls
```

Approve a trusted package after reviewing it:

```bash
npm install-scripts approve esbuild
```

Deny a package's installation script:

```bash
npm install-scripts deny esbuild
```

Only approve scripts from packages you trust.

Approving a script does not fix security vulnerabilities.

## 14. Test the Project

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Check security vulnerabilities:

```bash
npm audit
```

## 15. Git Safety Before Upgrading

Check the current changes:

```bash
git status
```

Save the current working version:

```bash
git add .
git commit -m "Save working project before dependency upgrade"
```

After upgrading and testing:

```bash
git add package.json package-lock.json
git commit -m "Update dependencies and resolve vulnerabilities"
```

## 16. Recommended Security Workflow

```text
Check Git Status
       |
       v
Check Outdated Packages
       |
       v
Run npm audit
       |
       v
Run npm audit fix
       |
       v
Check Remaining Vulnerabilities
       |
       v
Review Compatibility
       |
       v
Upgrade Vulnerable Dependencies
       |
       v
Test Development Server
       |
       v
Test Production Build
       |
       v
Run npm audit Again
       |
       v
Commit Changes
```

## 17. Useful Commands Cheat Sheet

| Command | Purpose |
|---------|---------|
| npm install | Install dependencies |
| npm ci | Reproducible clean installation |
| npm list --depth=0 | List direct dependencies |
| npm outdated | Check outdated packages |
| npm audit | Check vulnerabilities |
| npm audit fix | Attempt compatible security fixes |
| npm update | Update within allowed ranges |
| npm explain | Explain dependency relationships |
| npm run dev | Start development server |
| npm run build | Build production application |
| npm run preview | Preview production build |

## 18. Project-Specific Security Notes

The project currently uses an older Vite major version.

The audit reports vulnerabilities involving Vite and
its esbuild dependency.

Recommended approach:

1. Avoid exposing the vulnerable development server
   to untrusted networks.
2. Review Vite and React plugin compatibility.
3. Upgrade Vite and its React plugin together.
4. Test the application after upgrading.
5. Verify the results with npm audit.

A successful audit does not guarantee that the
application is completely secure.