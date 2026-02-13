import { expect, test } from 'vitest'
import { normalizeURL } from "./crawl.ts"

test('normalizes URL', () => {
  expect(normalizeURL('https://blog.boot.dev/path/')).toBe('blog.boot.dev/path')
})

test('normalizes URL', () => {
  expect(normalizeURL('https://blog.boot.dev/path')).toBe('blog.boot.dev/path')
})

test('normalizes URL', () => {
  expect(normalizeURL('hhttp://blog.boot.dev/path/')).toBe('blog.boot.dev/path')
})

test('normalizes URL', () => {
  expect(normalizeURL('hhttp://blog.boot.dev/path')).toBe('blog.boot.dev/path')
})
