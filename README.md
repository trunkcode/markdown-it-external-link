![markdown-it-external-link](https://raw.githubusercontent.com/trunkcode/markdown-it-external-link/main/.github/assets/banner.png)

markdown-it plugin that adds target and rel attributes to external links.

[![NPM version][npm-image]][npm-url]
[![Downloads][downloads-image]][npm-url]
[![CI][ci-image]][ci-url]

## Install

Via `npm`

```bash
npm install markdown-it-external-link
```

Via Yarn

```bash
yarn add markdown-it-external-link
```

## Usage

```javascript
const markdownit = require('markdown-it');
const markdownitExternalLink = require('markdown-it-external-link').default;

const md = markdownit();

md.use(markdownitExternalLink, {
  hosts: ['example.com', '*.example.com']
});

console.log(md.render('An [external](https://other.com/) link and an [internal](https://example.com/) one.'));
// <p>An <a href="https://other.com/" target="_blank" rel="noopener">external</a> link and an <a href="https://example.com/">internal</a> one.</p>
```

With ES modules:

```javascript
import markdownit from 'markdown-it';
import markdownitExternalLink from 'markdown-it-external-link';

const md = markdownit().use(markdownitExternalLink, { hosts: ['example.com'] });
```

Relative links and links to a host in `hosts` are left as they are. `mailto:`, `tel:` and other non-web links are never changed.

## Options

| Option | Type | Required | Default | Description |
|:------:|:----:|:--------:|:-------:|:------------|
| hosts | Array or text | No | `[]` | Hosts that count as internal. Without it, every full `http` or `https` link is external. |
| target | Text | No | `_blank` | `target` for external links. |
| rel | Text | No | `noopener` | `rel` for external links. |

Write each host with or without the protocol, port or path: `example.com`, `https://example.com/` and `example.com:8080` all mean `example.com`. `www.example.com` and `example.com` are different hosts. `*.example.com` matches every subdomain, such as `blog.example.com`, but not `example.com` itself. Links are checked with [detect-external-link](https://www.npmjs.com/package/detect-external-link).

[npm-image]: https://img.shields.io/npm/v/markdown-it-external-link.svg
[npm-url]: https://www.npmjs.com/package/markdown-it-external-link
[downloads-image]: https://img.shields.io/npm/dm/markdown-it-external-link.svg

[ci-url]: https://github.com/trunkcode/markdown-it-external-link/actions/workflows/ci.yml
[ci-image]: https://github.com/trunkcode/markdown-it-external-link/actions/workflows/ci.yml/badge.svg
