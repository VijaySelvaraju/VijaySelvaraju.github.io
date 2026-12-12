import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { test } from 'node:test'

const read = (path) => readFileSync('out' + path, 'utf8')
const routes = ['/', '/portfolio/', '/community/', '/favorites/', '/bookshelf/']
const site = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || 'https://vijayselvaraju.github.io/',
)
const html = (path) => read(path.endsWith('/') ? path + 'index.html' : path)

test('each public page has a unique title, one main heading and a canonical URL in the sitemap', () => {
  const sitemap = read('/sitemap.xml')
  const titles = new Set()
  assert.ok(read('/robots.txt').includes(new URL('/sitemap.xml', site).href))
  for (const route of routes) {
    const page = html(route)
    const url = new URL(route, site).href
    const title = page.match(/<title>([^<]+)<\/title>/)?.[1]
    assert.ok(title && !titles.has(title), route)
    titles.add(title)
    assert.equal(page.match(/<h1\b/g)?.length, 1, route)
    assert.match(page, /<meta name="description" content="[^"]+"/)
    assert.ok(page.includes(`rel="canonical" href="${url}"`), route)
    assert.ok(page.includes(`property="og:url" content="${url}"`), route)
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), route)
    assert.doesNotMatch(page, /name="robots" content="noindex/)
  }
})

test('links, fragments, covers, stylesheets, logos and scripts exist in the static export', () => {
  for (const route of [...routes, '/404.html']) {
    const page = html(route)
    for (const [, value] of page.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const url = new URL(value, new URL(route, site))
      if (url.origin !== site.origin) {
        assert.ok(['https:', 'mailto:'].includes(url.protocol), value)
        continue
      }
      const path = decodeURIComponent(url.pathname)
      if (path.endsWith('/') || url.hash) {
        const target = html(path)
        if (url.hash)
          assert.ok(target.includes(`id="${url.hash.slice(1)}"`), value)
      } else {
        assert.ok(statSync('out' + path).isFile(), path)
        if (path.endsWith('.css')) {
          for (const [, asset] of read(path).matchAll(/url\(["']?(\/[^"')]+)/g))
            assert.ok(statSync('out' + asset).isFile(), asset)
        }
      }
    }
  }
})

test('GitHub Pages has a noindex error page with a way home', () => {
  const page = read('/404.html')
  assert.match(page, /name="robots" content="noindex/)
  assert.match(page, /<main[^>]*>.*href="\/"/s)
})
