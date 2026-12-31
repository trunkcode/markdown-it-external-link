'use strict';

const assert = require('node:assert');
const { describe, it } = require('node:test');
const markdownit = require('markdown-it');
const markdownitExternalLink = require('../dist/cjs/index.js').default;

const testString = 'This is an [Example](http://example.com) link, [Google](https://google.com) link, [Facebook](https://facebook.com) link, [Test Example](http://test.example.com/) link, [Test2 Example](http://test2.example.com/) link and [Relative](/docs/concept/) link.';
const ext = (href, text, target = '_blank', rel = 'noopener') => `<a href="${href}" target="${target}" rel="${rel}">${text}</a>`;
const own = (href, text) => `<a href="${href}">${text}</a>`;

function render (text, options) {
  return markdownit().use(markdownitExternalLink, options).render(text).trim();
}

function link (href, options) {
  return render(`[a](${href})`, options);
}

describe('External links', () => {
  it('single domain', () => {
    assert.strictEqual(render(testString, { hosts: ['http://example.com'] }), `<p>This is an ${own('http://example.com', 'Example')} link, ${ext('https://google.com', 'Google')} link, ${ext('https://facebook.com', 'Facebook')} link, ${ext('http://test.example.com/', 'Test Example')} link, ${ext('http://test2.example.com/', 'Test2 Example')} link and ${own('/docs/concept/', 'Relative')} link.</p>`);
  });

  it('multiple domains', () => {
    assert.strictEqual(render(testString, { hosts: ['http://example.com', 'http://test.example.com'] }), `<p>This is an ${own('http://example.com', 'Example')} link, ${ext('https://google.com', 'Google')} link, ${ext('https://facebook.com', 'Facebook')} link, ${own('http://test.example.com/', 'Test Example')} link, ${ext('http://test2.example.com/', 'Test2 Example')} link and ${own('/docs/concept/', 'Relative')} link.</p>`);
  });

  it('subdomains with *.', () => {
    const options = { hosts: ['example.com', '*.example.com'] };

    assert.strictEqual(link('https://blog.example.com/', options), `<p>${own('https://blog.example.com/', 'a')}</p>`);
    assert.strictEqual(link('https://badexample.com/', options), `<p>${ext('https://badexample.com/', 'a')}</p>`);
  });

  it('hosts as text', () => {
    assert.strictEqual(link('https://example.com/', { hosts: 'example.com' }), `<p>${own('https://example.com/', 'a')}</p>`);
    assert.strictEqual(link('https://other.com/', { hosts: 'example.com' }), `<p>${ext('https://other.com/', 'a')}</p>`);
  });
});

describe('Fixes from detect-external-link 2.1.0', () => {
  it('uppercase protocol is external', () => {
    assert.strictEqual(link('HTTPS://other.com/', { hosts: ['example.com'] }), `<p>${ext('HTTPS://other.com/', 'a')}</p>`);
  });

  it('own host written in other forms is internal', () => {
    for (const host of ['EXAMPLE.com', 'example.com/', 'example.com:8080', '//example.com']) {
      assert.strictEqual(link('https://example.com/a', { hosts: [host] }), `<p>${own('https://example.com/a', 'a')}</p>`, host);
    }
  });

  it('mailto and tel links are left alone', () => {
    assert.strictEqual(link('mailto:a@other.com'), `<p>${own('mailto:a@other.com', 'a')}</p>`);
    assert.strictEqual(link('tel:+100'), `<p>${own('tel:+100', 'a')}</p>`);
  });
});

describe('Options', () => {
  it('work without options', () => {
    assert.strictEqual(link('https://other.com/'), `<p>${ext('https://other.com/', 'a')}</p>`);
    assert.strictEqual(link('/a'), `<p>${own('/a', 'a')}</p>`);
  });

  it('custom target and rel', () => {
    assert.strictEqual(link('https://other.com/', { target: '_top', rel: 'noopener noreferrer' }), `<p>${ext('https://other.com/', 'a', '_top', 'noopener noreferrer')}</p>`);
  });

  it('undefined target and rel use the defaults', () => {
    assert.strictEqual(link('https://other.com/', { target: undefined, rel: undefined }), `<p>${ext('https://other.com/', 'a')}</p>`);
  });

  it('target and rel are escaped', () => {
    assert.strictEqual(link('https://other.com/', { target: '"><x', rel: 'a"b' }), '<p><a href="https://other.com/" target="&quot;&gt;&lt;x" rel="a&quot;b">a</a></p>');
  });
});

describe('ES module build', () => {
  it('works the same', async () => {
    const { default: esm } = await import('../dist/esm/index.js');

    assert.strictEqual(markdownit().use(esm, { hosts: ['example.com'] }).render('[a](https://other.com/)').trim(), `<p>${ext('https://other.com/', 'a')}</p>`);
  });
});
