const markdownit = require('markdown-it');
const markdownitExternalLink = require('markdown-it-external-link').default;

const md = markdownit();

md.use(markdownitExternalLink, {
  hosts: ['example.com', '*.example.com']
});

console.log(md.render('An [external](https://other.com/) link, an [internal](https://example.com/) one and a [subdomain](https://blog.example.com/) one.'));
