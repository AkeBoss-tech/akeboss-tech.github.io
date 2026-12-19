'use client'

import { useState } from 'react'

import { models, round, type Model } from '@/lib/lesson-models'

export function LessonLab({ slug }: {slug: string}) {
  return <Lab model={models[slug]} />
}

export function Lab({ model }: {model: Model}) {
  const [x,setX] = useState(model.initial)
  const {bars,path,note} = model.run(x)
  const scale = Math.max(1,...Object.values(bars ?? {}).map(Math.abs))
  const signed = Object.values(bars ?? {}).some(v=>v<0)
  return <div className="wiki-demo lesson-lab" data-testid="wiki-demo">
    <div className="wiki-demo-header">
      <div><p className="eyebrow">Illustrative model</p><h3>{model.title}</h3></div>
      <button type="button" onClick={()=>setX(model.initial)}>Reset</button>
    </div>
    <label>{model.label} <strong>{x}{model.unit}</strong>
      <input type="range" value={x} min={model.min} max={model.max} onChange={e=>setX(e.target.valueAsNumber)}/>
    </label>
    <div aria-live="polite">
      {bars && Object.entries(bars).map(([label,value])=>{
        const width=Math.abs(value)/scale*(signed?50:100)
        return <div className="lab-bar" key={label}>
          <span>{label}</span><i><b style={{width:width+'%',left:(signed?50:0)-(value<0?width:0)+'%',background:value<0?'#ffa98d':undefined}}/></i><strong>{round(value)}</strong>
        </div>
      })}
      {path && <div className="lab-steps">{path.map(text=><span key={text}>{text}</span>)}</div>}
      <p>{note}</p>
    </div>
  </div>
}
