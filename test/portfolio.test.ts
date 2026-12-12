import { expect, test } from 'bun:test'
import { getProjects } from '../lib/content'
import { courseConnections } from '../lib/course-connections'
import { courseModels } from '../lib/course-models'
import { primers } from '../lib/course-primers'
import { models } from '../lib/lesson-models'
import { eventId, period, recentFirst } from '../lib/life-timeline'
import { projectBriefs } from '../lib/project-briefs'
import { searchIndex } from '../lib/search-index'
import { getWikiPages } from '../lib/wiki'

test('every lesson has a model and each control produces valid, changing output', () => {
  for (const course of primers) expect(courseModels[course.code]).toBeDefined()
  for (const page of getWikiPages()) if (!page.lesson.demo) expect(models[page.slug]).toBeDefined()
  for (const model of Object.values({...models,...courseModels})) {
    expect(model.run(model.min)).not.toEqual(model.run(model.max))
    for (let x = model.min; x <= model.max; x++) {
      const { bars, path, note } = model.run(x)
      expect(Boolean(note && (path?.length || Object.keys(bars ?? {}).length))).toBe(true)
      expect(Object.values(bars ?? {}).every(Number.isFinite)).toBe(true)
    }
  }
})

test('case studies and primer links resolve to projects', () => {
  const slugs = getProjects().map(project => project.slug)
  for (const slug of slugs) expect(projectBriefs[slug]).toHaveLength(3)
  for (const [slug] of Object.values(courseConnections)) expect(slugs).toContain(slug)
})

test('search destinations are unique and timeline opens on current work', () => {
  const entries = searchIndex()
  expect(new Set(entries.map(entry => entry.href)).size).toBe(entries.length)
  expect(period(recentFirst[0])).toBe('Now')
  for (const event of recentFirst) {
    expect(entries.some(entry => entry.href === '/experience#'+eventId(event))).toBe(true)
  }
})
