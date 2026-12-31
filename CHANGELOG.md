# markdown-it-external-link changelog

## 1.2.0 - Dec 31, 2026

### Fix

- Uses `detect-external-link` 2.1.0 or newer (it was pinned to 2.0.1), so external links with an uppercase protocol, spaces, backslashes, line breaks or tabs get `target` and `rel`, own links stay internal however `hosts` is written, and invalid links no longer throw an error.
- TypeScript: `hosts` accepts a list of hosts (it was typed as an empty list), and every option is optional.
- `target` or `rel` set to `undefined` falls back to the default instead of becoming the text "undefined".
- The RunKit example on npm showed another package; it now shows this one.

### Enhancement

- `hosts` can be text or a list, and `*.example.com` matches every subdomain of `example.com`.

### Maintenance

- CI, releases (npm trusted publishing), Dependabot and community files now come from `trunkcode/npm-package-tools`, replacing AppVeyor.
- Tests moved to Node.js's built-in test runner, and the type tests are no longer in the npm package.
- Package details point to TrunkCode, with no email address.
- Requires Node.js 18 or newer.

## 1.1.0 - Sep 27, 2023

### Bug

- Include ESM support

## 1.0.2 - Aug 25, 2023

### Bug

- Resolve Protocol relative URL issue

## 1.0.0 - Aug 24, 2023

- Initial Release
