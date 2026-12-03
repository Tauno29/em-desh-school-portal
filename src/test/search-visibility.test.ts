import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

function directives(page: string, hostname: string) {
  const html = readFileSync(`public/${page}`, 'utf8');
  const script = html.match(/<script id="lovable-search-visibility">([\s\S]*?)<\/script>/)?.[1];
  if (!script) throw new Error(`Missing search visibility rule on ${page}`);
  const tags: Array<{ name?: string; content?: string }> = [];
  runInNewContext(script, {
    location: { hostname },
    document: { createElement: () => ({}), head: { appendChild: (tag: { name?: string; content?: string }) => tags.push(tag) } },
  });
  return tags;
}

describe.each(['index.html', 'gallery.html', 'fees.html', 'apply.html'])('%s search visibility', (page) => {
  it('excludes the Lovable copy from indexing', () => {
    expect(directives(page, 'emdesh-english-medium-private-school.lovable.app')).toEqual([{ name: 'robots', content: 'noindex' }]);
    expect(directives(page, 'project--cf4a80e7-8301-450b-b19f-d5fb82508f21.lovable.app')).toEqual([{ name: 'robots', content: 'noindex' }]);
  });
  it('keeps the custom domain and Vercel copy indexable', () => {
    expect(directives(page, 'www.emdesh-english-medium-private-school.com')).toEqual([]);
    expect(directives(page, 'emdesh-english-medium-private-schoo.vercel.app')).toEqual([]);
    expect(directives(page, 'lovable.app.example.com')).toEqual([]);
  });
});