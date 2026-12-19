'use client'

import { useState } from 'react'
import type { WikiPage } from '@/lib/wiki'

export function KnowledgeCheck({ lesson }: { lesson: WikiPage['lesson'] }) {
  const [choice, choose] = useState<number | null>(null)
  return (
    <section id="checkpoint" className="checkpoint" aria-labelledby="check-question">
      <div>
        <span className="eyebrow">Test your intuition</span>
        <button type="button" id="check-reset" onClick={() => choose(null)} disabled={choice === null}>Reset</button>
      </div>
      <h2 id="check-question">{lesson.prompt}</h2>
      <div className="answers">
        {lesson.choices.map((answer, index) => (
          <button type="button" key={answer} aria-pressed={choice === index} id={`choice-${index}`} onClick={() => choose(index)}>
            <span>{index ? 'B' : 'A'}</span>{answer}
          </button>
        ))}
      </div>
      <div id="check-result" aria-live="polite">
        {choice !== null && <p><strong>{choice === lesson.correct ? 'Correct.' : `The answer is ${lesson.correct === 0 ? 'A' : 'B'}.`}</strong> {lesson.reason}</p>}
      </div>
    </section>
  )
}
