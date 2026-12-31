import { expectType, expectError } from 'tsd';
import markdownit from 'markdown-it';
import markdownitExternalLink, { configOptions } from './index';

const md = markdownit();

expectType<void>(markdownitExternalLink(md));
expectType<void>(markdownitExternalLink(md, {}));
expectType<void>(markdownitExternalLink(md, { hosts: 'example.com' }));
expectType<void>(markdownitExternalLink(md, { hosts: ['http://example.com', '*.example.com'], rel: 'noopener', target: '_blank' }));

const options: configOptions = { hosts: ['http://example.com', 'http://test.example.com'] };
md.use(markdownitExternalLink, options);

expectError(markdownitExternalLink(md, { hosts: 42 }));
expectError(markdownitExternalLink(md, { target: false }));
