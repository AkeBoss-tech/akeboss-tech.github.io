type Output = {
  bars?: Record<string, number>
  path?: string[]
  note: string
}
export type Model = {
  title: string
  label: string
  initial: number
  min: number
  max: number
  unit: string
  run: (x: number) => Output
}

export function range(title: string, label: string, initial: number, min: number, max: number, unit: string, run: Model['run']): Model {
  return {title,label,initial,min,max,unit,run}
}

export const round = (n: number) => Number(n.toFixed(2))
export const models: Record<string, Model> = {
  'apriltag-vision-pose-estimation': range('Replay a delayed frame','Delay',300,0,1000,' ms', x => {
    const now = 2 + 2*x/1000
    return {bars:{'At capture':2,'Now':now}, note:`The robot was at 2 m. At 2 m/s it has moved ${round(now-2)} m since the frame. Compare the image with the stored pose at capture time before applying the correction.`}
  }),
  'campus-bus-load-curves': range('One vote per bus or per report?','Reports from the quieter bus',6,1,20,'', n => ({
    bars:{'Per bus':40,'Per report':(70+10*n)/(n+1)},
    note:`One bus with 70 riders reports once. Another with 10 reports ${n} times. The row average divides by ${n+1}, even though only two vehicles were observed.`
  })),
  'course-materials-queryable-knowledge-base': range('Find the current deadline','Minimum accepted revision',1,1,3,'', n => ({
    path:['v1 · Tue','v2 · Thu','v3 · Fri'].slice(n-1),
    note:n===3?'Only the current revision survives. Retrieval can now cite Friday.':'Every surviving revision mentions the same assignment. A high similarity score could still return an obsolete date. Move the cutoff to v3.'
  })),
  'dual-arm-scheduling-cp-sat': range('Find the critical path','Left arm',3,1,12,' s', x => ({
    bars:{Left:x,Right:6,Handoff:Math.max(x,6)+2},
    note:`Both arms must finish before a 2 s transfer. The ${x===6?'arms finish together':x<6?'left arm waits '+(6-x)+' s':'right arm waits '+(x-6)+' s'}. Try shortening the faster task.`
  })),
  'elementary-symmetric-functions': range('Expand (1 + 2t)(1 + 3t)(1 + xt)','Third weight x',4,0,8,'', x => ({
    bars:{'2 × 3':6,'2 × x':2*x,'3 × x':3*x},note:`Choose exactly two factors to supply t. Adding these three products gives the coefficient of t², ${6+5*x}. The pair that excludes x stays fixed.`
  })),
  'evidence-backed-think-envelopes': range('How far does the evidence reach?','Workloads covered by the claim',5,1,12,'', n => ({
    bars:{Tested:1,Untested:n-1},note:n===1?'The claim is limited to the one observed run. Repeating it would test consistency.':`A citation documents one run. The other ${n-1} workloads need their own evidence before the broader claim follows.`
  })),
  'field-relative-vs-robot-relative-driving': range('Keep moving east','Robot heading',90,0,360,'°', x => ({
    bars:{Forward:Math.cos(x*Math.PI/180),Left:-Math.sin(x*Math.PI/180)},
    note:'Heading starts east and increases counterclockwise. A negative left component means move right. Compare 0°, 90° and 180° while holding the field command fixed.'
  })),
  'godot-vehiclebody3d-racing-physics': range('Follow a circular bend','Speed',6,1,15,' m/s', x => ({
    bars:{'Reference arc':10,'Your arc':2*x},note:`On a fixed 20 m radius, two seconds carry you ${2*x} m along the curve, turning through ${round(x/10*180/Math.PI)}°. Compare that with the 5 m/s reference at the same time.`
  })),
  'learned-feasibility-prediction-robot-plans': range('Prune the candidate list','Minimum score',50,0,100,'%', x => {
    const kept=[90,68,42,15].filter(s=>s>=x)
    return {path:kept.map(s=>s+'%').concat(kept.length?[]:['None']),note:x>42?'Only the 42% candidate passes the motion check in this example. The cutoff has removed it, even if higher scores remain.':'Checking in descending order reaches the feasible 42% candidate on attempt three. A score is a ranking signal, not a guarantee.'}
  }),
  'lookup-tables-vs-equations-shooter-tuning': range('Interpolate two measured values','Input',4,2,6,'', x => ({
    bars:{'At 2':10,Estimate:10+5*(x-2),'At 6':30},note:`The input is ${25*(x-2)}% of the way from 2 to 6. Apply that fraction to the 20-unit output gap. The straight line is an assumption between samples.`
  })),
  'markdown-frontmatter-knowledge-graphs': range('Rename a linked note','Incoming links',4,1,10,'', n => ({
    bars:{'Title matches':0,'ID matches':n},note:`Rename “Vectors” to “Arrows” without updating the ${n} references. Old title lookups fail without an alias. References to the unchanged ID still resolve.`
  })),
  'mcp-tools-agent-workflows': range('Check the returned period','Returned month',5,1,12,'', x => ({
    path:['Request 06','Returned '+String(x).padStart(2,'0'),x===6?'Accept':'Reject'],note:x===6?'The requested month matches. Verify the series and units as well.':'The response is valid data for another month. A successful call alone cannot answer the June question.'
  })),
  'model-size-speed-accuracy-tradeoffs': range('Find the memory limit','Concurrent requests',3,1,10,'', n => ({
    bars:{Weights:6,'In use':6+n*.5,Capacity:8},note:`Each request adds 0.5 GB in this simplified budget. ${n>4?'The workload exceeds capacity by '+(n-4)*.5+' GB.':'There is '+(4-n)*.5+' GB left.'} The weights alone always fit.`
  })),
  'multi-scale-tad-boundary-detection': range('Compare two valleys','Window radius',1,0,3,'', r => {
    const signal=[9,9,9,1,9,9,9,8,6,5,4,5,6,8]
    const mean=(i:number)=>signal.slice(i-r,i+r+1).reduce((sum,v)=>sum+v,0)/(2*r+1)
    return {bars:{Narrow:mean(3),Broad:mean(10)},note:`Average ${2*r+1} neighboring bins at each candidate. The lower score favors the ${mean(3)<mean(10)?'narrow':'broad'} valley. Widening the window dilutes the isolated dip.`}
  }),
  'natural-language-reproducible-pandas-code': range('Choose the denominator','Blank responses',3,0,10,'', n => ({
    bars:{'Exclude blanks':60,'Count as no':600/(10+n)},note:`Six yes and four no responses give 60% among respondents. Counting blanks as no changes the denominator to ${10+n}. State the rule before cleaning.`
  })),
  'pathplanner-autonomous-routes': range('Same path, different arrival','Speed',3,1,10,' m/s', v => ({
    bars:{'At 2 m/s':6,'Your time':12/v},note:`The path is 12 m long. At a constant ${v} m/s the trip takes ${round(12/v)} seconds. The route stays fixed while the schedule changes.`
  })),
  'persistent-semantic-memory-ai-assistants': range('Rank a corrected preference','Penalty for obsolete records',10,0,40,' points', x => ({
    bars:{Old:95-x,Current:80},note:x<=15?'The obsolete preference still ties or beats the correction. Similar language can outweigh recency.':'The correction ranks first here. An explicit superseded flag can exclude the old record regardless of score.'
  })),
  'pid-control-robot-mechanisms': range('Approach the target','Closing speed',4,0,12,' units/s', v => ({
    bars:{'Position term':8,'Rate term':-v,Combined:8-v},note:`With unit gains and 8 units remaining, the command is 8 − ${v} = ${8-v}. A negative command brakes the approach before the target is reached.`
  })),
  'q-binomial-theorem': range('Choose two of three factors','q',2,1,5,'', q => ({
    bars:{'1 × q':q,'1 × q²':q*q,'q × q²':q**3},note:`The t² coefficient is q + q² + q³ = ${q+q*q+q**3}. Only one factor has weight 1, so every pair includes at least one power of q.`
  })),
  'real-time-transit-data-collection-loops': range('Measure the age of a position','Time cached',45,0,120,' s', x => ({
    bars:{Transfer:2,'Position age':x+2},note:`The server held the position for ${x} seconds before a two-second transfer. The response just arrived, but the location is ${x+2} seconds old.`
  })),
  'repo-system-of-record-research': range('Run the same code on a changing feed','New value',18,0,40,'', x => ({
    bars:{Snapshot:15,'Live mean':(10+20+x)/3},note:`The saved input [10, 20] averages 15. The live input now contains ${x} too. Even if the means match, only the snapshot identifies the original observations.`
  })),
  'semi-global-block-matching': range('Resolve an ambiguous match','Penalty for changing disparity',2,0,8,'', x => ({
    bars:{'Change shift':1+x,'Keep shift':4},note:`Lower cost wins. A new shift costs 1 locally, plus the penalty. ${x===3?'Both tie.':x<3?'The local winner survives.':'The neighboring shift wins despite a worse local fit.'} Large penalties can also blur real edges.`
  })),
  'slurm-training-jobs-hpc-clusters': range('Finish sooner with fewer GPUs?','Four-GPU queue',50,0,120,' min', x => ({
    bars:{'One GPU':90,'Four GPUs':x+25},note:`One GPU takes 10 minutes to start and 80 to run. Four take ${x} to start and 25 to run. At 65 minutes of waiting the finish times coincide.`
  })),
  'synthetic-enhancer-design-pipeline': range('Compare an estimate with an observation','Predicted score',80,0,100,'', x => ({
    bars:{Predicted:x,Observed:55},note:`The absolute difference is ${Math.abs(x-55)} points in this fictional example. Agreement on one observation cannot establish reliability across contexts.`
  })),
  'vector-search-vs-keyword-search': range('Find an exact course code','Keyword weight',30,0,100,'%', x => {
    const exact=55+.45*x,similar=95-.75*x
    return {bars:{'Exact code':exact,'Similar topic':similar},note:`Blend semantic and keyword scores. The exact code scores 55 and 100 respectively, the similar topic 95 and 20. The ${exact>similar?'code':'topic'} now ranks first.`}
  }),
  'velocity-pid-intake-shooter-wheels': range('Hold a steady speed','Feedforward',2,0,8,' units', x => ({
    bars:{Drive:x,Drag:-4,Net:x-4},note:`At zero speed error the proportional term vanishes. With 4 units of drag, this model ${x===4?'holds speed':x<4?'slows down':'speeds up'}. Try matching the drag exactly.`
  })),
}
