import markdownit from 'markdown-it';

export default function markdownitExternalLink (md: markdownit, options?: configOptions): void;

export type configOptions = {
  /**
   * Hosts that count as internal: `example.com`, `https://example.com` or `*.example.com` for its subdomains.
   */
  hosts?: string | string[];
  /**
   * `rel` for external links. Default: `noopener`.
   */
  rel?: string;
  /**
   * `target` for external links. Default: `_blank`.
   */
  target?: string;
};
