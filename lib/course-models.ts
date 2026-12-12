import { range, round, type Model } from './lesson-models'

// Each scenario changes one assumption. For readings, compare alternate wordings.
function compare(title: string, variants: [string, string][]): Model {
  return range(title, 'Version', 1, 1, variants.length, '', i => ({
    path: [variants[i-1][0]], note: variants[i-1][1],
  }))
}

export const courseModels: Record<string, Model> = {
  '16:198:560': range('Will the robot fit?', 'Extra clearance per side', 5, 0, 18, ' cm', x => ({
    bars:{Door:100,Required:80+2*x},note:x>10?`Too wide by ${2*x-20} cm. Choose another route.`:`The center has ${20-2*x} cm of lateral freedom. At zero there is only one centered alignment.`
  })),
  '01:198:416': range('Interleave two updates', 'B reads after A’s operation', 1, 0, 2, '', x => ({
    path:x===2?['A reads','A writes','B reads','B writes']:x===1?['A reads','B reads','A writes','B writes']:['B reads','A reads','A writes','B writes'],
    note:x===2?'B reads 1 and writes 2. Both updates survive.':'Both threads read zero. The second write leaves the counter at 1.'
  })),
  '01:198:425': range('Time the second pulse','Ticks between pulses',2,1,6,'',x=>({
    bars:{Response:4+4*0.5**x,Threshold:5},note:x<=2?'The combined signal reaches threshold and fires.':'The earlier signal has decayed too far to trigger a spike.'
  })),
  '01:198:214': range('Write through q','New value',9,1,20,'',x=>({
    bars:{'Copy of 7':7,'Read *p':x,'Read *q':x},note:'Both pointers read the same box. An earlier integer copy stays unchanged.'
  })),
  '01:198:112': range('Pick a bucket','Key',13,0,31,'',x=>({
    path:[String(x),'mod 4','Bucket '+x%4],note:x===9?'That key is already stored.':x%4===1?'This key shares a bucket with 9. Compare keys inside the chain.':'This key lands in a different bucket from 9.'
  })),
  '01:198:211': range('Walk through memory','Stride',1,1,7,' bytes',x=>{
    const reads=Array.from({length:Math.ceil(8/x)},(_,i)=>i*x)
    const misses=new Set(reads.map(i=>Math.floor(i/4))).size
    return {bars:{Hits:reads.length-misses,Misses:misses},note:'Read bytes '+reads.join(', ')+'. Each newly visited block costs one miss.'}
  }),
  '01:198:344': range('Trace binary search','Target',14,1,21,'',x=>{
    const values=[2,5,8,11,14,17,20],path=[]
    let lo=0,hi=values.length-1
    while(lo<=hi){
      const mid=Math.floor((lo+hi)/2)
      path.push(String(values[mid]))
      if(x===values[mid])return {path,note:'Found in '+path.length+' comparisons.'}
      if(x<values[mid])hi=mid-1
      else lo=mid+1
    }
    return {path,note:'The remaining interval is empty. The target is absent.'}
  }),
  '01:198:323': range('Bisect the interval','Halvings',3,1,10,'',x=>{
    let a=1,b=2
    for(let i=0;i<x;i++){const m=(a+b)/2;if(m*m<2)a=m;else b=m}
    return {path:[a.toFixed(5),'√2',b.toFixed(5)],note:`Midpoint ${((a+b)/2).toFixed(6)}. Before rounding, its error is at most ${(b-a)/2}.`}
  }),
  '01:198:417': range('Retry the same order','Retries',2,0,8,'',x=>({
    bars:{'Fresh keys':x+1,'Same key':1},note:'Assume every request reaches the server. Atomic deduplication accepts each unique key once.'
  })),
  '01:640:428': range('Attach islands to the triangle','New islands',1,0,3,'',x=>({
    bars:{'Odd vertices':2*x,'Available ends':2},note:'Each new island connects to a different triangle vertex. '+(x===0?'A closed tour works.':x===1?'Start at the new island and end at its neighbor.':'Too many odd degrees for a single trail.')
  })),
  '01:640:354': range('Move the optimum','Reward for x',3,0,6,'',x=>({
    bars:{'All y':8,'Even split':2*x+4,'Only x':2*x},note:x===2?'Every allocation using all four hours ties.':x>2?'Spend the maximum two hours on x and use the remaining two on y.':'Spend all four hours on y.'
  })),
  '01:640:478': range('Which stream arrives next?','Gold messages per hour',4,0,12,'',x=>({
    bars:{'Blue %':200/(2+x),'Gold %':100*x/(2+x)},note:'Blue stays at two per hour. Divide each rate by the combined rate of '+(x+2)+' per hour.'
  })),
  '01:640:311': range('Choose a tolerance','Tolerance',10,1,50,'%',x=>{
    const n=Math.floor(100/x)+1
    return {path:['ε = '+x/100,'N = '+n,'Gap ≤ 1/'+n],note:'From this index onward every term lies strictly inside the requested tolerance.'}
  }),
  '01:640:495': range('Change the bond dimension','Channels',2,1,100,'',x=>({
    bars:{Dense:10000,Factored:200*x},note:'The rank is at most '+x+'. At 50 channels the two factors together use as much storage as the original matrix.'
  })),
  '01:640:350': range('Transform a point','First coordinate',3,-5,5,'',x=>({
    path:[`(${x}, 2)`,`(${2*x+2}, 2)`],note:'The first column contributes '+2*x+' horizontally. Two copies of the second add (2, 2).'
  })),
  '01:640:477': compare('Change the information',[
    ['At least one head','HH, HT and TH survive. One of three has two heads.'],
    ['First coin heads','HH and HT survive. One of two has two heads.'],
    ['Exactly one head','Only HT and TH survive. Two heads are impossible.'],
  ]),
  '01:640:300': range('Construct an odd integer','Integer k',2,-6,6,'',x=>({
    path:['n = '+(2*x+1),'n² = '+(2*x+1)**2],note:`The square equals 2 × ${2*x*x+2*x} + 1. Examples illustrate the proof. The identity covers every integer.`
  })),
  '01:640:291': range('Rotate a unit step','Degrees from east',53,0,360,'°',x=>({
    path:['Angle '+x+'°','Slope '+round(3*Math.cos(x*Math.PI/180)+4*Math.sin(x*Math.PI/180))],note:'A negative slope means downhill. The steepest climb is near 53° and a level direction is near 143°.'
  })),
  '01:640:292': range('Let the drink cool','Elapsed time',20,0,80,' min',x=>({
    bars:{Drink:20+64*2**(-x/10),Room:20},note:'The gap halves each ten minutes. Both temperatures are in degrees Celsius.'
  })),
  '01:595:240': compare('Change the narrator',[
    ['They called it a district.','Distance comes from attributing the label to outsiders.'],
    ['We called it the block.','The narrator now speaks for a group. Ask who gets included.'],
    ['I called it the block.','The local name survives, but the speaker claims only one perspective.'],
  ]),
  '01:090:297': range('Can you get home?','Last bus departure',18,17,23,':00',x=>({
    path:['Meeting ends 20:00','Bus '+x+':00'],note:x>20?'There is time for the ten-minute walk to the stop. The fare could still matter.':'Attendance is permitted, but a ten-minute walk means missing the last bus.'
  })),
  '01:988:101': range('Hold the overall rate fixed','First subgroup',40,20,100,'%',x=>({
    bars:{First:x,Second:120-x,Overall:60},note:'Equal group sizes keep the average at 60%. The gap is '+Math.abs(120-2*x)+' percentage points.'
  })),
  '01:090:103': compare('Respond to a pause',[
    ['“So everyone agrees.”','This assigns a meaning to silence without checking it.'],
    ['“What should we revisit?”','The question gives people room to voice concerns.'],
    ['“Send a note later if you prefer.”','A second channel changes who can contribute and when.'],
  ]),
  '01:090:125': range('Measure the pickup rate','Meals available',100,50,200,'',x=>({
    bars:{'Before %':30,'Trial %':4500/x},note:'Keep 45 pickups fixed. At 150 available meals the trial rate matches the original 30%.'
  })),
  '01:730:101': compare('Test an inference',[
    ['Rain → wet pavement','This is the assumed rule.'],
    ['Wet pavement → rain','A sprinkler supplies a counterexample to the converse.'],
    ['Dry pavement → no rain','The contrapositive follows under the assumed rule.'],
  ]),
  '07:965:211': compare('Restage “You can go”',[
    ['A beside B · exit clear','A quiet voice could suggest reluctance.'],
    ['B · A blocking exit','The same permission could sound like a challenge.'],
    ['B · exit clear · A seated','Stepping aside and sitting could suggest relief. Timing matters too.'],
  ]),
  '05:300:350': range('Slice two equal wholes','Number of slices',8,2,12,'',x=>({
    bars:{'Sixth %':100/6,'Your slice %':100/x},note:'One of '+x+' equal pieces is '+round(100/x)+'% of the whole.'
  })),
  '01:220:322': range('Change the comparison trend','Other store’s gain',10,0,50,'',x=>({
    bars:{Nearby:30,Comparison:x,Estimate:30-x},note:'The estimated change is '+(30-x)+' visits per day under the parallel trends assumption.'
  })),
  '01:160:161': range('Count complete reaction sets','Hydrogen molecules',6,0,14,'',x=>{
    const sets=Math.min(4,Math.floor(x/2))
    return {bars:{Water:sets*2,'H₂ left':x-sets*2,'O₂ left':4-sets},note:'Start with four O₂ molecules. Each complete set consumes two H₂ and one O₂.'}
  }),
  '01:160:162': range('Redistribute 100 particles','Particles of A',20,0,100,'',x=>({
    bars:{Forward:x*.2,Reverse:(100-x)*.05},note:'With 20% of A and 5% of B converting per time unit, the expected rates balance at 20 particles of A.'
  })),
  '01:160:171': range('Correct the readings','Offset subtracted',20,0,40,' cg',x=>({
    path:[10.19,10.2,10.21].map(v=>(v-x/100).toFixed(2)+' g'),note:'The range stays 0.02 g. A subtraction of 20 centigrams centers the readings on 10 g.'
  })),
  '01:198:110': range('Encode a number','Unsigned value',11,0,15,'',x=>({
    path:[x.toString(2).padStart(4,'0'),[8,4,2,1].filter(n=>x&n).join(' + ')||'No bits set'],note:'Read the four bits from left to right with weights 8, 4, 2 and 1.'
  })),
  '01:198:111': range('Advance the loop','Iterations',2,0,3,'',x=>({
    path:['Start at 0',...[3,1,4].slice(0,x).map(n=>'Add '+n)],note:'Running sum = '+[0,3,4,8][x]+'. Only the processed prefix counts.'
  })),
  '01:220:102': range('Decide when to stop','Hourly opportunity cost',5,0,14,'',x=>({
    bars:{'Hour 1':12-x,'Hour 2':8-x,'Hour 3':3-x},note:'Hours with strictly positive net benefit = '+[12,8,3].filter(v=>v>x).length+'. A zero means either choice ties.'
  })),
  '01:220:103': range('Change the price of bread','Dollars per loaf',3,1,6,'',x=>({
    bars:{Real:200,Nominal:100*x},note:'Production stays at 100 loaves. Real GDP uses $2 per loaf throughout.'
  })),
  '01:355:101': compare('Choose the verb',[
    ['The clock measured the hour.','A neutral description of the clock’s function.'],
    ['The clock policed the room.','Enforcement gives the clock authority over people.'],
    ['The clock swallowed the hour.','Consumption suggests time disappearing, shifting the claim toward loss.'],
  ]),
  '01:512:103': compare('Add a second source',[
    ['Editorial reprint','This adds circulation evidence but no new witness.'],
    ['Factory attendance log','Independent evidence about one site can test a local claim.'],
    ['Transit records across districts','Wider coverage can test the scale of disruption. Check other causes of delays too.'],
  ]),
  '01:640:151': range('Shrink the interval','Time step',10,1,100,' hundredths of a second',x=>({
    bars:{Average:4+x/100,Instantaneous:4},note:'Starting at t = 2, the average velocity exceeds 4 m/s by '+x/100+' m/s.'
  })),
  '01:640:152': range('Add another term','Terms',4,1,10,'',x=>({
    bars:{'Covered %':100*(1-2**-x),'Left %':100*2**-x},note:'The uncovered fraction is 1/'+2**x+'. Each new term halves it.'
  })),
  '01:750:203': range('Push the cart','Rightward force',9,0,12,' N',x=>({
    bars:{'Right N':x,'Left N':-5,'Net N':x-5},note:'The 2 kg cart starts at 3 m/s. After one second it moves right at '+(3+(x-5)/2)+' m/s.'
  })),
  '01:750:204': range('Replace a parallel resistor','Second resistance',6,1,12,' Ω',x=>({
    bars:{'First A':2,'Second A':6/x,'Total A':2+6/x},note:'The ideal source keeps both branches at 6 V. Increasing the second resistance reduces its current.'
  })),
  '01:750:205': range('Time a longer interval','Cycles',10,1,20,'',x=>({
    bars:{'Single %':10,'Trial %':10/x},note:'A fixed 0.2 s uncertainty over '+2*x+' seconds gives a period uncertainty of '+round(200/x)+' ms.'
  })),
  '01:750:206': range('Shift every voltage reading','Offset',2,0,10,' tenths of a volt',x=>({
    bars:{'V/I at 0.1 A':10+x,'Slope':10},note:'The offset cancels in a difference. Both estimates are in ohms.'
  })),
  '01:960:211': range('Delay the last bus','Longest wait',36,6,60,' min',x=>({
    bars:{Median:4,Mean:(14+x)/5},note:'The other waits are 2, 3, 4 and 5 minutes. Only the mean moves when the longest wait changes.'
  })),
}
