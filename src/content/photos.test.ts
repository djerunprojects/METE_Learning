import { describe, expect, it } from 'vitest'
import { questions } from './questions'
import { photoList, photos } from './photos'

const files = new Set(Object.keys(import.meta.glob('../../public/micrographs/*')).map((f) => f.replace('../../public/', '')))

describe('photos', () => {
  it('every photo file exists and has a full credit', () => {
    for (const p of photoList) {
      expect(files.has(p.file), p.file).toBe(true)
      for (const k of ['author', 'source', 'url', 'license', 'licenseUrl', 'alt'] as const) expect(p[k], `${p.id}.${k}`).toBeTruthy()
    }
  })
  it('questions only use known photos', () => {
    for (const q of questions) if (q.photo) expect(photos[q.photo], q.id).toBeTruthy()
  })
})
