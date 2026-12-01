# Jest dependency advisory remediation

Reviewed November 23, 2026 (America/Los_Angeles).

## Findings and scope

The original lockfile reproduced 18 moderate npm audit findings. These are two underlying advisories plus affected dependent packages, not 18 independently identified flaws in the application:

- [GHSA-3g3m-2fjr-6pw4](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4): glob cancellation can leave filesystem traversal running. Patched in 14.0.2.
- [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249): minimatch pattern preprocessing can consume excessive resources. Patched in 11.0.1.

Both packages enter through Jest's development dependency graph (test discovery, reporting and coverage). They are not copied into the static site's dist directory. This limits the exposure to development/test environments; it does not make development dependencies irrelevant to security. npm audit counts affected dependency nodes and does not prove exploitation of this project.

## Change

Keep jest and jest-environment-jsdom pinned at 30.5.2. Add version-scoped npm overrides in package.json and regenerate package-lock.json:

```json
"overrides": {
  "glob@>=9.0.0 <=14.0.1": "14.0.2",
  "minimatch@>=7.0.0 <=11.0.0": "11.0.1"
}
```

These overrides select patched versions for the affected ranges without downgrading Jest to 29.7.0 as the audit force-fix proposed. They are major-version overrides relative to some upstream requests, so compatibility must be verified rather than assumed. Both replacement versions declare support for Node 22 and newer. npm ls confirms every installed glob/minimatch instance resolves to these patched versions with no invalid dependency entries.

Remove the overrides when the upstream test-tool dependencies natively resolve to patched versions; then regenerate the lockfile and repeat the checks below. Avoid independently changing installed node_modules files or running audit fix --force.

## Verification and evidence

Performed on Linux with Node 24.22.3. Windows rerun remains for the developer after pulling the change.

| Check | Result |
|---|---|
| Clean install: npm ci --ignore-scripts | Passed; install hooks not needed for tested features |
| npm test | 15 core + 16 UI tests passed |
| npm run test:ui -- --coverage | 16 UI cases passed; coverage report generated |
| npm run build | Passed |
| npm ls glob minimatch --all | Patched versions, no invalid dependency entries |
| npm audit --json | Zero reported vulnerabilities after the change |

Saved evidence: [before audit](dependency-check/audit-before.json), [after audit](dependency-check/audit-after.json), [tests](dependency-check/tests.txt), [coverage execution](dependency-check/coverage.txt). Coverage was exercised because test-exclude and the reporting stack use these dependencies. High line coverage on compact source lines should not be interpreted as complete branch or behavior coverage. These checks establish compatibility for the exercised project features, not every possible Jest feature or platform.

A clean audit reflects the registry advisory data at execution time; it is not a guarantee of no future vulnerabilities. The remaining whatwg-encoding deprecation notice and Jest VM Modules experimental warning are separate from the resolved advisory findings.

## Update an existing Windows checkout

Stop the local server with Ctrl+C if it is running, then:

```powershell
cd "$HOME\Projects\Stock_Portfolio"
git pull --ff-only
npm.cmd ci --ignore-scripts
npm.cmd audit
npm.cmd test
npm.cmd run build
npm.cmd run dev
```

Use the feature/web-portfolio branch. If git reports local changes or refuses the update, inspect git status instead of resetting work. The expected audit result for this lockfile at review time is zero vulnerabilities. The optional native watcher install hook was not required by the recorded test/build commands; interactive watch mode is outside this validation.
