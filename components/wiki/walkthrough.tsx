'use client'

import { useState } from 'react'
import type { Diagram, primers } from '@/lib/course-primers'
import { SiteIcon } from '@/components/site-icon'

function Sketch({ code, step }: { code: string, step: number }) {
  if (code === '16:198:560') return (
    <svg viewBox="0 0 300 146" role="img" aria-label="A robot with 40 cm radius passing between walls 100 cm apart">
      <path stroke="currentColor" strokeWidth="10" d="M0 73H100 M200 73H300" />
      {step > 0 && <path stroke="#ffb562" opacity=".4" strokeWidth="80" strokeLinecap="round" d="M0 73H100 M200 73H300" />}
      <circle cx="150" cy="73" r="40" fill="#63e8d6" fillOpacity=".2" stroke="#63e8d6"/>
      <path stroke="#63e8d6" strokeDasharray="4 3" d={step === 2 ? 'M150 145V1' : 'M150 73H190'}/>
      <circle cx="150" cy="73" r="3" fill="#63e8d6"/>
      <text x="150" y="18">{['100 cm opening','20 cm corridor','Goal ↑'][step]}</text>
    </svg>
  )
  if (code === '01:640:428') return (
    <svg viewBox="0 0 300 155" role="img" aria-label="Triangle ABC with an extra edge from D to A in steps two and three">
      <path d={(step ? 'M35 90H116' : 'M116 90') + 'L202 23L244 130L116 90'} stroke={step === 2 ? '#63e8d6' : 'currentColor'} strokeWidth="3" fill="none"/>
      {[[116,90],[202,23],[244,130],[35,90]].slice(0,step ? 4 : 3).map(([x,y],i) =>
        <g key={i}><circle cx={x} cy={y} r="17" fill="#091928" stroke={step && i % 3 === 0 ? '#ffb562' : '#63e8d6'} strokeWidth="2"/>
          <text x={x} y={y+5}>{'ABCD'[i]}</text></g>)}
    </svg>
  )
  if (code === '01:640:354') return (
    <svg viewBox="0 0 300 170" role="img" aria-label="Feasible polygon with a maximum score at x equals two, y equals two">
      <path d="M80 10V140H240" stroke="currentColor" fill="none"/>
      <path d="M80 20L140 80V140H80Z" fill="#63e8d6" fillOpacity=".18" stroke="#63e8d6" strokeWidth="2"/>
      <text x="63" y="24">4</text><text x="140" y="159">2</text><text x="238" y="159">x</text><text x="81" y="12">y</text>
      {step > 0 && <><circle cx="140" cy="80" r="5" fill="#ffb562"/><text x="178" y="78">(2, 2)</text></>}
      {step === 2 && <path d="M96 14L180 140" stroke="#ffb562" strokeDasharray="5 4" strokeWidth="2"/>}
    </svg>
  )
  if (code === '01:640:152') return (
    <svg viewBox="0 0 300 52" role="img" aria-label="Successive halves of a strip approach the full length">
      {[.5,.25,.125,.0625,.03125,.015625,.0078125].map((width,i) =>
        <rect key={i} x={300*(1-2*width)} y="5" height="42" width={300*width} stroke="#091928" fill={i <= step*3 ? '#63e8d6' : '#35435a'}/>)}
    </svg>
  )
  return null
}

function Figure({ data }: { data: Diagram }) {
  if (typeof data === 'string') return (
    <div className="cells">{data.split('|').map((label,i) =>
      label.startsWith('*') ? <mark key={i}>{label.slice(1)}</mark> : <span key={i}>{label}</span>)}</div>
  )
  if (Array.isArray(data)) return (
    <ol className="flow">{data.map((label,i) => <li key={i}>{i > 0 && <SiteIcon name="arrow" />}<span>{label}</span></li>)}</ol>
  )
  const max = Math.max(...Object.values(data))
  return <div className="bars">{Object.entries(data).map(([label,value]) =>
    <div key={label}><span>{label}</span><i><b style={{width: value/max*100+'%'}} /></i><strong>{value}</strong></div>)}</div>
}

export function Walkthrough({ steps, code }: Pick<typeof primers[number], 'steps' | 'code'>) {
  const [step, setStep] = useState(0)
  const [diagram, explanation] = steps[step]
  return (
    <section className="walk">
      <header><h2>Worked example</h2><span>Step {step+1} of {steps.length}</span></header>
      <div aria-live="polite" aria-atomic="true">
        <div className="chalk"><Sketch code={code} step={step}/><Figure data={diagram} /></div>
        <p>{explanation}</p>
      </div>
      <div className="walk-controls">
        <button disabled={!step} onClick={() => setStep(step-1)}><SiteIcon name="back" /> Back</button>
        <button onClick={() => setStep((step+1)%steps.length)}>{step === steps.length-1 ? 'Start over' : 'Next step'} <SiteIcon name={step === steps.length-1 ? 'back' : 'arrow'}/></button>
      </div>
    </section>
  )
}
