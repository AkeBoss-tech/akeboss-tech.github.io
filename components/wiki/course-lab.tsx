'use client'

import { courseModels } from '@/lib/course-models'
import { Lab } from './lesson-lab'

export function CourseLab({ code }: { code: string }) {
  return <details className="course-lab">
    <summary>Try it yourself · {courseModels[code].title}</summary>
    <Lab model={courseModels[code]} />
  </details>
}
