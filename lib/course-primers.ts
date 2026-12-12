export type Diagram = string | string[] | Record<string, number>
type Step = [diagram: Diagram, explanation: string]
type Source = 'Course' | 'Notes' | 'Overview' | 'AP' | 'Preview' | 'Seminar'
export const sources = {
  Course: 'Topic drawn from course materials in Lykke.',
  Notes: 'Topic informed by related notes or readings in Lykke.',
  Overview: 'General introduction based on the course title.',
  Seminar: 'Topic drawn from the seminar’s close reading assignment.',
  AP: 'Foundation review for an AP credit equivalent.',
  Preview: 'Preview of an upcoming course based on its title.',
}

function lesson(code: string, title: string, field: string, source: Source,
  question: string, idea: string, outlook: string, steps: [Step, Step, Step], check: string, answer: string) {
  return { code, slug: code.replaceAll(':', '-'), title, field, source, question, idea, outlook, steps, check, answer }
}

export const primers = [
lesson('16:198:560','Introduction to Computational Robotics','Computing','Course',
'Can a robot fit through a gap its map says is open?',
'A path planner needs to account for the whole robot. For a circular robot, expand each obstacle by the robot’s radius. Then plan for a single point, its center, in the remaining space.',
'A route answers where to go. Trajectory planning adds when to move, and localization estimates where the robot actually is. A perfect route can still fail if that estimate drifts.',
[
[{Gap:100,Diameter:80},'Imagine a 100 cm doorway and a robot 80 cm across. Its radius is 40 cm.'],
['wall|40|*20|40|wall','Reserve 40 cm on each side. Only the middle 20 cm are available to the center, even before adding a safety margin.'],
[['Start','Center gap','Goal'],'Check every segment of the route. Two clear endpoints can still have a wall between them. A trajectory adds timing and speed to this geometric path.']
],'What if the robot needs 12 cm of extra clearance on each side?','It needs 80 + 24 = 104 cm. The planner must find another route.'),
lesson('01:198:416','Operating System Design','Computing','Course',
'How can two increments add up to one?',
'Threads share memory. Updating a counter usually takes several operations, and the scheduler can switch threads between any two of them.',
'Locks decide who may access shared state. Scheduling decides who gets CPU time. A thread waiting for a lock may depend on another thread that the scheduler has paused.',
[
[['A reads 0','B reads 0'],'Two threads read the same counter before either writes. Each has a private copy of zero.'],
[['A writes 1','B writes 1'],'Each adds one to its copy. The second write replaces the first with the same value. This is a lost update.'],
['*A reads 0|*A writes 1|B reads 1|B writes 2','With the same lock around each entire update, B must wait for A to finish. The protected region is called a critical section.']
],'Would locking only the writes fix it?','No. Both reads could still see zero. Protect the read, computation and write together, or use an atomic increment.'),
lesson('01:198:425','Brain-Inspired Computing','Computing','Course',
'Why can timing change whether a neuron fires?',
'A simplified spiking neuron stores a signal that leaks away. Inputs close together can push it over a threshold. Use a toy model that retains half its previous value each tick and fires at 5.',
'The threshold model compresses many physical processes into one rule. Hodgkin–Huxley models track voltage-dependent ion channels to explain how a spike develops. Networks connect spikes from one neuron to inputs on others.',
[
[{Input:4,Threshold:5},'Start at zero. A pulse of 4 leaves the neuron below threshold.'],
[{'Left over':2,'With pulse':6,Threshold:5},'One tick later, 2 remains. A second pulse of 4 brings the value to 6. The neuron fires and resets.'],
[{'Left over':0.5,'With pulse':4.5,Threshold:5},'Replay with three ticks between pulses. The first contribution decays from 4 to 2 to 1 to 0.5. The same total input now produces no spike.']
],'What happens with two ticks between pulses?','1 remains. Adding 4 reaches 5 exactly, so the model fires. Real channel models describe voltage changes in more detail.'),
lesson('01:198:214','Systems Programming','Computing','Notes',
'What changes when two pointers share an address?',
'A pointer stores a location. Dereferencing it accesses the value at that location. This distinction explains how changing one variable can affect what another expression reads.',
'An address is useful only while its storage is valid. Memory allocation, ownership and lifetime explain when a pointer can safely be used and why freeing a shared object leaves aliases dangling.',
[
[['p','box A','7'],'Imagine a box A holding 7. The pointer p stores its address. Reading *p gives 7.'],
[['q = p','box A','7'],'Copy the address into q. Both pointers now refer to the same box. This is called aliasing.'],
[['*q = 9','box A','*p is 9'],'Writing through q changes A. Reading through p now gives 9, even though p itself never moved.']
],'What if you had copied int x = *p before writing 9?','x would still be 7. It holds a separate integer copied at that moment.'),
lesson('01:198:112','Data Structures','Computing','Overview',
'How does a hash table find a key?',
'A hash function chooses a bucket. Keys can collide, so a table also needs a way to distinguish entries inside each bucket.',
'A hash table excels at exact lookup. An ordered tree also lets you find the next larger key. Choose a structure by listing which operations must stay fast as the collection grows.',
[
['0|*1|2|3','Use four buckets numbered from zero. Divide each key by four and use the remainder. Key 9 goes to bucket 1.'],
[['Bucket 1','9','13'],'13 also leaves remainder 1. In separate chaining, both entries live in a list at that bucket.'],
[['Find 13','9 ≠ 13','13 ✓'],'Look up 13 by scanning just that list. With well-spread keys and enough buckets, the average list stays short.']
],'Where does 21 go, and what if every key lands there?','Bucket 1. If all n keys collide, a failed search there may check all n entries.'),
lesson('01:198:211','Computer Architecture','Computing','Overview',
'Why can reading more bytes save time?',
'A cache keeps small blocks of nearby memory close to the processor. Sequential access often uses data that arrived with an earlier request. This pattern is spatial locality.',
'Instruction execution depends on moving data between registers, caches and memory. Two programs that perform the same arithmetic can have very different runtimes because of their access patterns.',
[
['*0|1|2|3|4|5|6|7','Imagine eight consecutive bytes and an empty cache with aligned four-byte blocks. Reading byte 0 misses.'],
['*0|*1|*2|*3|4|5|6|7','The fetch brings in bytes 0 through 3. The next three sequential reads hit if the block stays resident.'],
['0|1|2|3|*4|*5|*6|*7','Byte 4 starts the next block. Across all eight sequential reads there are two misses and six hits.']
],'What if you read only bytes 0 and 4?','Both miss from a cold cache. You pay for two blocks and use just one byte of each.'),
lesson('01:198:344','Design and Analysis of Algorithms','Computing','Overview',
'Why does binary search need sorted data?',
'A comparison is useful when it rules out many candidates at once. Binary search keeps an invariant. If the target exists, it must still lie in the remaining range.',
'Binary search asks which candidates can be discarded. Dynamic programming asks which smaller answers can be reused. In both cases you need a correctness argument and a bound on the work.',
[
['2|5|8|*11|14|17|20','Look for 14. Compare it with the middle value, 11. Everything to the left is also too small.'],
['2|5|8|11|*14|*17|*20','Of the three remaining values, 17 is the middle. It is too large, so discard it and everything to its right.'],
['2|5|8|11|*14|17|20','One candidate survives. Check it for equality. Repeated halving makes the worst-case comparison count grow logarithmically.']
],'Could you use the same rule on [14, 5, 8]?','No. Comparing with 5 would throw away the left side containing 14. Sorting is what justifies the discard.'),
lesson('01:198:323','Numerical Analysis and Computing','Computing','Notes',
'How do you know when an approximation is close enough?',
'Bisection traps a root between two endpoints. If a continuous function changes sign, it crosses zero somewhere inside. The interval width gives a concrete error bound.',
'Bisection controls approximation error. Floating-point rounding adds another source of error. A problem is ill-conditioned when even tiny changes in its inputs can dramatically change the answer.',
[
[['1² < 2','√2','2² > 2'],'Find the positive root of x² − 2. It lies between 1 and 2.'],
[['1','√2','1.5'],'The midpoint 1.5 squares to 2.25. Keep the lower half because the sign changes there.'],
[['1.25','√2','1.5'],'Now 1.25² is below 2. Keep the upper half. Its midpoint, 1.375, is at most 0.125 away from the root.']
],'How many more halvings make the midpoint error smaller than 0.02?','Three. The bounds shrink to 0.0625, 0.03125 and 0.015625. A small interval certifies the error without knowing the exact root.'),
lesson('01:198:417','Distributed Systems','Computing','Preview',
'Did a timed-out request actually fail?',
'On a network, a missing reply leaves several possibilities open. Retrying safely requires thinking about what happened at the receiver.',
'Retries address message loss. Replication introduces a second question. If two servers receive the same request, how will they agree on the result? This leads to consistency and consensus.',
[
[['Send K','Save order','Reply lost'],'A client sends an order with a unique request key K. The server saves it, but the reply never arrives.'],
[['Timeout','Retry K','Second order?'],'From the client’s view this looks just like a lost request. A naive retry could create a duplicate.'],
[['Check K','Found','Return result'],'Store the key and result atomically with the order. A repeated key for the same request can then return the original result without repeating the effect.']
],'Why give a genuinely new order a fresh key?','Two intentional orders may have identical contents. A key identifies one intention across retries, even when the payload is identical.'),
lesson('01:640:428','Graph Theory','Mathematics','Notes',
'Can you cross every bridge exactly once?',
'Represent each island by a vertex and each bridge by an edge. A walk that uses every edge once is an Euler trail. Count how many edges touch each vertex, its degree.',
'Euler trails use every edge. Hamiltonian paths visit every vertex once. A city street sweeper and a courier visiting addresses can face very different problems on the same map.',
[
[['A','B','C','A'],'Start with a triangle. Every island has degree two. Each arrival pairs with a departure.'],
[{A:3,B:2,C:2,D:1},'Add a bridge from A to a new island D. Only A and D have odd degree. They must be the endpoints.'],
[['D','A','B','C','A'],'Here is one valid walk. Repeating A is fine because no bridge repeats. In a connected graph, zero or two odd degrees suffice.']
],'Add a bridge from B to a new island E. Is one trail still possible?','No. A, B, D and E are now odd. A single trail has only two ends to absorb unpaired edges.'),
lesson('01:640:354','Linear Optimization','Mathematics','Course',
'Why look at corners when there are infinitely many choices?',
'Linear constraints carve out a feasible region. Slide a line of equal reward toward higher values. On a bounded polygon, the last contact always includes a corner.',
'The simplex method moves between neighboring corners. Duality turns the upper-bound trick into a second optimization problem. It asks how cheaply you can certify that no better answer exists.',
[
['x ≥ 0|y ≥ 0|x ≤ 2|x + y ≤ 4','Choose quantities x and y. There are four hours total and at most two hours for x. Each unit takes an hour.'],
[{'(0,0)':0,'(2,0)':6,'(2,2)':10,'(0,4)':8},'Score each corner with 3x + 2y. Spending two hours on each earns 10, the maximum.'],
[['2(x + y) ≤ 8','x ≤ 2','Score ≤ 10'],'You can certify the result. Rewrite the score as 2(x + y) + x. The constraints cap those terms at 8 and 2, and the winning point reaches both.']
],'What changes if both activities earn 2 per hour?','Every feasible point on x + y = 4 earns 8. An entire edge can tie for first.'),
lesson('01:640:478','Introduction to Stochastic Processes','Mathematics','Course',
'When two streams merge, which one arrives next?',
'A Poisson process models independent arrivals at a constant average rate. Counts in separate time intervals are independent. Merge two independent Poisson streams by adding their rates.',
'Poisson processes track counts in time. A Markov chain tracks transitions between states. Combine arrivals with service times to model when a queue grows and how long someone waits.',
[
[{Blue:2,Gold:4},'Suppose blue messages arrive at 2 per hour and gold messages at 4 per hour. These are averages over many hours.'],
[{'One hour':6,'Half hour':3},'Together they average 6 per hour. In half an hour the expected count is 3, even though any particular half hour could be empty.'],
['Blue|Blue|*Gold|*Gold|*Gold|*Gold','Each stream’s chance of supplying the next message is proportional to its rate. Gold gets 4 of 6 equal shares, or ⅔. The tiles show odds, not a schedule.']
],'After ten quiet minutes, is gold overdue?','No. Exponential waiting times are memoryless. The chance that gold arrives next is still ⅔.'),
lesson('01:640:311','Introduction to Real Analysis I','Mathematics','Course',
'Can you prove a sequence settles down without knowing its limit?',
'A Cauchy sequence eventually packs its entire remaining tail within any tolerance you choose. In the real numbers, completeness guarantees such a sequence converges.',
'The order of “for every” and “there exists” matters throughout analysis. In continuity, you choose how close inputs must be after someone specifies how close outputs must be.',
[
[{'n = 1':1,'n = 2':0.5,'n = 4':0.25,'n = 8':0.125},'Consider 1/n. To test whether the terms get close to each other, choose a tolerance, say 0.1.'],
[['n ≥ 11','0 < 1/n ≤ 1/11','Gap < 0.1'],'Every term from index 11 onward lies in the same narrow interval. Any two of them differ by less than 0.1.'],
[['Choose ε > 0','Pick N > 1/ε','Gap ≤ 1/N < ε'],'The proof works for any positive tolerance ε. Both indices must be at least N, no matter how far apart they are.']
],'Is it enough that neighboring differences approach zero?','No. In the harmonic sums, each new term adds just 1/n. Yet going from n to 2n adds at least n × 1/(2n) = ½. Distant terms can still drift apart.'),
lesson('01:640:495','Selected Topics in Math · Tensor Networks in AI and Physics','Mathematics','Overview',
'How can two small tables describe a much larger one?',
'A tensor is an array with one or more indices. A tensor network links arrays by shared indices. Contracting a link means multiplying matching entries and summing over that index.',
'A chain of small tensors can represent many interacting variables. Cutting a bond limits how much information passes between the two sides. Increasing its dimension trades memory for expressive power.',
[
[['100 rows','2 channels','100 columns'],'Factor a 100 × 100 matrix into a 100 × 2 table and a 2 × 100 table. The shared dimension is called the bond dimension.'],
['3 × 4|*+|1 × 5|*= 17','To recover one entry, pair the row [3, 1] with the column [4, 5]. Each channel contributes one product.'],
[{Dense:10000,Factored:400},'This representation stores 400 numbers. The price is a rank limit of two, so an arbitrary matrix may only be approximated. Similar factorizations can compress model weights and quantum states.']
],'What does doubling the bond dimension cost here?','Each table now stores 400 entries, for 800 total. You can represent matrices of rank up to four.'),
lesson('01:640:350','Linear Algebra','Mathematics','Overview',
'How much of a transformation do two arrows reveal?',
'In the plane, a linear map is determined by where it sends the two standard basis vectors. Linearity lets you scale and add their images to transform any point.',
'Columns that point along the same line lose a direction. The null space records every input sent to zero, while eigenvectors identify directions a transformation preserves up to scaling.',
[
[['(1, 0)','(2, 0)'],'Send the first basis vector two units right. This gives the first column of the matrix.'],
[['(0, 1)','(1, 1)'],'Send the other basis vector one unit right and one up. This is the second column.'],
[['(3, 2)','3(2, 0) + 2(1, 1)','(8, 2)'],'Use the original coordinates as weights. Three copies of the first column and two of the second give the output.']
],'Where does (−1, 2) go?','To (0, 2). The horizontal contributions cancel. The two columns point in independent directions, so every output has just one input.'),
lesson('01:640:477','Mathematical Theory of Probability','Mathematics','Overview',
'Why does knowing one fact change the odds?',
'Conditional probability restricts the sample space. Keep only outcomes consistent with the information, then divide the probability of the desired survivors by that of all survivors.',
'An expected value averages outcomes using their probabilities as weights. Updating those weights after receiving information gives a conditional expectation, a building block of prediction.',
[
['HH|HT|TH|TT','Flip two independent fair coins. Each ordered pair has probability ¼.'],
['*HH|*HT|*TH|TT','You learn that at least one coin is heads. Three equally likely outcomes remain. Only HH has two heads, so its conditional probability is ⅓.'],
['*HH|*HT|TH|TT','Change the information to “the first coin is heads.” Now two outcomes remain, and the probability of HH rises to ½.']
],'Given exactly one head, how likely is the second coin to be heads?','HT and TH survive. Only TH works, giving ½. Counting works directly here because the original outcomes are equally likely.'),
lesson('01:640:300','Introduction to Mathematical Reasoning','Mathematics','Overview',
'Why prove a claim backwards?',
'The contrapositive of “if P then Q” is “if Q is false then P is false.” They have exactly the same counterexamples. Sometimes the second version gives you a better starting point.',
'Choose a proof technique by the form of the claim. A single counterexample disproves a universal statement. Induction proves a sequence of statements by establishing a starting case and a repeatable step.',
[
[['n² even','n even'],'Take an integer n. We want to show that an even square forces its root to be even.'],
[['n odd','n = 2k + 1'],'Start with the opposite of the conclusion. Every odd integer can be written this way for some integer k.'],
[['(2k + 1)²','2(2k² + 2k) + 1','Odd'],'Expanding the square produces twice an integer plus one. An odd n could never have an even square, completing the proof.']
],'Would proving that even n gives even n² do the same job?','That proves the converse. It happens to be true here, but it does not rule out an odd integer with an even square.'),
lesson('01:640:291','Honors Calculus III','Mathematics','Overview',
'Which direction climbs a hill fastest?',
'A surface assigns a height to each point. The gradient collects the slopes along the coordinate axes. Its dot product with a unit direction gives the slope along that direction.',
'A gradient turns a scalar field into arrows. Line integrals add up the contribution of a field along a path. For a gradient field, the result depends only on the endpoint heights.',
[
[{East:3,North:4},'On the plane h = 3x + 4y, moving east gains 3 units per unit distance. Moving north gains 4.'],
[['(3, 4)','Length 5','(3/5, 4/5)'],'Follow the gradient. Divide by its length so you compare routes of equal distance.'],
[{East:3,North:4,Gradient:5},'The slope is 3 × 3/5 + 4 × 4/5 = 5. No unit direction can do better because projecting onto another direction loses some of the gradient’s length.']
],'What happens along (4/5, −3/5)?','The dot product is zero. This direction runs along a level line, perpendicular to the gradient.'),
lesson('01:640:292','Honors Calculus IV','Mathematics','Overview',
'Why does hot coffee cool quickly at first?',
'A differential equation describes change by giving a rule for the rate. Under Newton’s cooling model the rate is proportional to the temperature gap between the drink and the room.',
'One rate equation tracks one quantity. Coupled systems let quantities affect each other. An equilibrium occurs when all rates vanish, and stability asks what happens after a small disturbance.',
[
[{Coffee:84,Room:20,Gap:64},'Start at 84°C in a 20°C room. Write G for the gap. The equation G′ = −kG with k positive makes a large gap shrink faster.'],
[{'0 min':64,'10 min':32,'20 min':16,'30 min':8},'Suppose the gap halves every ten minutes. The solution G(t) = 64 × 2^(−t/10) captures this repeated fractional decrease.'],
[['20 minutes','20 + 16','36°C'],'Return to temperature by adding the room temperature back. The drink approaches 20°C as the gap tends to zero.']
],'When will the drink reach 24°C?','After 40 minutes. The gap must fall from 64 to 4, which takes four halvings.'),
lesson('01:595:240','Latino Literature and Culture','Humanities','Notes',
'Who gets to name a neighborhood?',
'In a first-person story, the words a narrator chooses can challenge labels imposed from outside. A close reading asks whose perspective each name carries and what that perspective leaves out.',
'Follow a recurring image across several scenes. A home can carry pride in one passage and confinement in another. Historical context helps explain the tension, while the narrator’s language shows how it feels.',
[
['They called it|*a district.','Read this invented opening. “They” creates distance. “District” sounds like a boundary someone could draw on a city map.'],
['We called it|*the block.','Now hear the reply. The parallel sentence changes both the speaker and the scale. A place becomes a shared relationship.'],
[['They / We','District / Block','Who belongs?'],'A defensible interpretation connects those two shifts. The narrator claims authority to describe home. Look for who gets included in “we” before generalizing about a community.']
],'What would “I called it the block” change?','It would keep the local name but weaken the evidence for a collective voice. One narrator cannot establish how every resident identifies.'),
lesson('01:090:297','Interdisciplinary Honors Seminar · What Is Freedom?','Humanities','Seminar',
'Is an open door enough to make someone free?',
'Close reading can separate permission from practical ability. Compare the words that describe what someone may do with those that describe what they can actually accomplish.',
'Compare two accounts of the same restriction. A philosophical argument may define a right, while a story can show who has the resources to exercise it. Look for what each form makes visible.',
[
['Anyone|*may|attend.','Imagine this notice for a public meeting. “Anyone” extends the invitation broadly. “May” removes an explicit restriction.'],
['Last bus · 6 pm|*Meeting · 7 pm','Add a second line about transport. For a resident who needs the bus home, legal permission coexists with a practical barrier.'],
[['Permission','Means','Real choice'],'On one reading, freedom means no one forbids attendance. On another, freedom requires a workable option. State which standard you are using before defending a conclusion.']
],'What would a return bus at 9 pm establish?','It removes one specific barrier if the meeting finishes in time. It cannot establish that everyone can attend, since cost or access may still matter.'),
lesson('01:988:101','Introduction to Gender, Race and Sexuality','Humanities','Overview',
'How can a group average hide a barrier?',
'Intersectionality asks how social categories and institutions interact. A first step is to compare combined experiences that disappear when you study one category at a time.',
'Move between personal accounts, shared norms and institutional rules. A person’s experience of belonging can depend on who sets the rules and whose needs shaped the original design.',
[
[{'Group A':60,'Group B':60},'Imagine a campus survey. In two racial groups, 60% say they feel welcome at an event. Each group has equal numbers of queer and straight respondents in this simplified example.'],
[{'A · queer':40,'A · straight':80,'B · queer':60,'B · straight':60},'Break down responses by sexuality. The same averages contain very different patterns. A single overall comparison hid a gap within A.'],
[['Pattern','Interviews','Practices'],'Ask participants about invitations, language and treatment at the door. Categories help locate a question. Explaining the pattern requires evidence about the experience itself.']
],'Can the chart tell us what caused the gap?','No. It describes these fictional responses. Check participation, group sizes and accounts from people with different experiences before drawing conclusions.'),
lesson('01:090:103','Cross-Cultural Competence','Humanities','Overview',
'What does silence in a meeting mean?',
'Cross-cultural communication starts by separating what you observed from what you inferred. People in the same setting can have different expectations about turn-taking and disagreement.',
'After checking an interpretation, change the setting. A written response window can redistribute who gets heard. Ask participants whether the change improved their ability to contribute.',
[
['*A pause|No reply','A teammate waits five seconds after a proposal. Those are observable details. “They agree” already adds an interpretation.'],
['Thinking|Disagreeing|Waiting for a turn','Generate several explanations. Language processing, seniority or the pace of the conversation could all matter.'],
[['Pause','Invite','Check'],'Try “What concerns should we work through? You can also send a note later.” A second channel lets someone respond without accepting your interpretation.']
],'Why avoid predicting the answer from someone’s nationality?','Group labels cannot tell you a particular person’s intention. Ask about their preferred way to contribute and compare it with what you observed.'),
lesson('01:090:125','Honors College Forum','Humanities','Overview',
'How do you turn a broad social goal into a testable project?',
'Start with a person, a specific obstacle and a change you can observe. A project can produce plenty of activity without improving the experience it was meant to address.',
'A prototype tests a proposed solution cheaply. Interviews help identify whose problem it solves. An evaluation plan connects the design to a measurable benefit and possible unintended costs.',
[
[['Goal','Less food waste'],'Imagine a dining hall where unused meals are discarded. Talk with staff and students to locate the obstacle.'],
[['Late notice','Earlier alert','More pickups'],'Suppose students learn about surplus too late. Send earlier alerts on trial days and compare pickup rates with similar days.'],
[{Before:30,Trial:45},'If 30 of 100 available meals were collected before and 45 of 100 during the trial, the pickup rate rose by 15 percentage points. Check whether the menu changed too.']
],'Why count the share collected instead of messages sent?','Messages measure activity. The share collected measures how much surplus actually reached someone, even when supply varies.'),
lesson('01:730:101','Logic, Reasoning and Persuasion','Humanities','Overview',
'Can true premises support a bad argument?',
'Validity asks whether the conclusion must follow whenever all premises hold. To disprove validity, build one possible situation with true premises and a false conclusion.',
'A sound argument is valid and has true premises. For persuasive claims based on probabilities, ask how strongly the evidence supports the conclusion and what alternatives remain plausible.',
[
[['Rain','Wet pavement'],'Assume rain always wets this pavement. That gives one sufficient condition for a wet street.'],
[['Wet pavement','Rain?'],'Someone sees a wet street and concludes it rained. This reverses the original implication, a mistake called affirming the consequent.'],
[['Sprinkler','Wet pavement','No rain'],'A sprinkler on a dry day gives a counterexample. The original rule still holds and the pavement is wet, yet the conclusion fails.']
],'Under the original rule, what follows from dry pavement?','It did not rain during the relevant period. This valid pattern, denying the consequent, is called modus tollens.'),
lesson('07:965:211','Theater Appreciation','Humanities','Overview',
'How can one line tell two different stories?',
'Blocking describes where actors stand and how they move. Watch how distance, timing and sightlines change the subtext, the meaning an audience infers beneath the words.',
'Track one choice across performance, lighting, sound and set design. A bright exit and an actor blocking it can direct attention to the same place while suggesting conflicting possibilities.',
[
['A|*B|·|·|Exit','Stage the line “You can go.” A stands beside B. Imagine A looking down and speaking softly. The line could sound reluctant.'],
['B|·|·|*A|Exit','Keep the words. Now A steps in front of the exit before speaking. The physical obstacle makes the permission sound like a challenge.'],
[['Movement','Pause','Line'],'Reverse the timing. A step toward the door after the line might look like a change of mind. Support an interpretation with the exact sequence you saw.']
],'How could you make the line sound like relief?','A could step away from the exit, release a held breath and sit down. Those choices give the audience visible evidence for the reading.'),
lesson('05:300:350','Education and Computers','Education','Course',
'What should a learning app do after a wrong answer?',
'Feedback changes what a learner can do next. A reward can reinforce a response, a visual cue can help organize information, and an experiment can let someone revise a mental model.',
'For collaborative learning, let partners explain competing answers in a shared workspace. Assess the explanations separately from clicks or time online. Engagement alone cannot show that a concept transferred.',
[
['*1/8|or|1/6','A learner chooses ⅛ as the larger fraction because 8 is bigger. A red mark reports the error but leaves that rule intact.'],
[{'One eighth':0.125,'One sixth':0.167},'Show pieces from equal-sized wholes. The bars use rounded lengths. Cutting a whole into more equal pieces makes each piece smaller.'],
[['Predict','Manipulate','Explain'],'Let the learner change the number of pieces, predict the result and explain it. This turns a multimedia demonstration into a test of their own idea.']
],'What new question would check transfer?','Try 1/9 versus 1/5 without the picture. Ask why the fifth is larger to see whether the learner can use the principle independently.'),
lesson('01:220:322','Econometrics','Economics','Overview',
'Did a new bus route increase store visits?',
'Compare changes over time to separate a local effect from a common trend. Difference-in-differences uses an untreated comparison group to estimate what might have happened without the change.',
'Regression estimates relationships while holding measured variables fixed. Causal interpretation still needs a credible comparison. Standard errors describe sampling uncertainty even when the design is sound.',
[
[{Before:100,After:130},'A store near a new stop goes from 100 visits a day to 130. The raw change includes any citywide increase.'],
[{Before:80,After:90},'A comparable store far from the route gains 10 daily visits over the same period. Use this change as the background trend.'],
[['+30 nearby','Subtract 10','+20 visits'],'The estimate is 20 extra visits per day. It depends on parallel trends. Without the route, the two stores would have changed by the same amount on average.']
],'What if the nearby store also launched a sale?','The extra 20 could include the sale’s effect. Comparing stores cannot remove a shock unique to one of them.'),
lesson('01:160:161','General Chemistry I','Science','AP',
'Which ingredient runs out first?',
'A balanced equation gives ratios of particles. The limiting reactant is the one that can support the fewest complete reaction sets.',
'Reaction ratios translate particle counts into measurable masses using molar mass. Electron arrangements and bonding then help explain why substances with similar compositions can have different properties.',
[
['2 H₂|+ O₂|*→ 2 H₂O','Two hydrogen molecules pair with one oxygen molecule to form two water molecules. Count atoms on both sides to see why.'],
[{'H₂ sets':3,'O₂ sets':4},'With six H₂ and four O₂ molecules, divide each count by its coefficient. Hydrogen supports three sets and oxygen supports four.'],
[['3 sets','6 H₂O','1 O₂ left'],'Three sets consume all six H₂ and three O₂. The same ratios apply when counting in moles.']
],'Would another O₂ increase the yield?','No. Hydrogen still limits the number of complete sets to three.'),
lesson('01:160:162','General Chemistry II','Science','AP',
'How can a reaction keep going when the amounts stop changing?',
'In a reversible reaction, particles can change in either direction. Dynamic equilibrium occurs when the forward and reverse rates match.',
'Kinetics asks how quickly the mixture changes. Thermodynamics helps predict which compositions are favored. A catalyst can speed up the approach to equilibrium while preserving its location.',
[
[{Forward:8,Reverse:2},'Imagine A turning into B and B back into A. At these rates, B gains six particles per unit time on average.'],
[{Forward:4,Reverse:4},'As B accumulates, the reverse reaction can speed up. At four conversions each way, the net change is zero.'],
[{A:20,B:80},'Equal rates can coexist with unequal populations. If 20% of A and 5% of B convert per unit time, each direction averages four.']
],'What if both rates double together at equilibrium?','Eight conversions occur each way per unit time on average. The net change remains zero.'),
lesson('01:160:171','General Chemistry Laboratory','Science','AP',
'Can three careful measurements all be wrong?',
'Precision describes how closely repeated readings agree. Accuracy describes closeness to a reference value. A consistent bias can preserve precision while shifting every result.',
'Calibration checks the instrument. Replication measures scatter. A useful lab report carries both sources of uncertainty through later calculations and reports only the digits the measurements support.',
[
['10.19|10.20|10.21','Three readings in grams span only 0.02 g. Their mean is 10.20 g.'],
[['Reference 10.00','Mean 10.20','+0.20 g'],'A known standard reveals a systematic offset. Repeating the same measurement will not remove a constant bias.'],
['*9.99|*10.00|*10.01','If a separate calibration confirms a constant +0.20 g offset, subtract it. The mean moves while the spread stays fixed.']
],'How would you check whether the offset is constant?','Use standards at several masses. If the error grows with mass, a single subtraction will not correct the whole range.'),
lesson('01:198:110','Computer Science Principles','Computing','AP',
'How does a pattern become a number?',
'Each bit has two possible states. In an unsigned binary number, the place values double as you move left. The meaning depends on the encoding you agree to use.',
'The same bits can encode a pixel, a character or a number. Compression exploits predictable patterns. Network protocols tell different computers how to interpret the bits they exchange.',
[
['*8|4|*2|*1','Assign four positions the weights 8, 4, 2 and 1. Highlight the positions you want to include.'],
['*1|0|*1|*1','The pattern 1011 selects 8 + 2 + 1, giving 11. The zero keeps the weight 4 out.'],
[['4 bits','2⁴ patterns','0 to 15'],'Four independent choices give sixteen patterns. Counting starts at zero, so the highest unsigned value is fifteen.']
],'What happens when you turn on the missing bit?','1111 represents 15. The value increases by the missing weight, 4.'),
lesson('01:198:111','Introduction to Computer Science','Computing','AP',
'How does a loop remember what it has done?',
'An accumulator stores a running result. A useful loop invariant describes exactly what that variable means after each pass.',
'Functions let you reuse this loop behind a clear promise about inputs and outputs. Recursion expresses a similar idea by reducing the problem until a base case can be answered directly.',
[
['*3|1|4','Start total at zero. Add the first value, 3. The total now equals the sum of the highlighted prefix.'],
['*3|*1|4','Add the next value, 1. The total becomes 4. Each update extends the prefix by one element.'],
['*3|*1|*4','The final addition gives 8. When the loop ends, the prefix is the entire array, so the invariant gives the result.']
],'Why start at zero instead of the first element?','Zero works for an empty array and lets the loop process every element once. Starting at the first value would require skipping that element in the loop.'),
lesson('01:220:102','Introduction to Microeconomics','Economics','AP',
'When is one more hour of studying worth it?',
'Marginal analysis compares the extra benefit of the next choice with its opportunity cost, the value of what you give up.',
'Individual choices form a demand curve. Production costs shape supply. Markets bring the two together, while externalities reveal costs or benefits that private decisions may overlook.',
[
[{'Hour 1':12,'Hour 2':8,'Hour 3':3},'Imagine three study hours add 12, 8 and 3 points of value. The gains fall as you master the easiest material.'],
[{'Hour 2':8,Cost:5},'Suppose the best alternative is worth 5 points each hour. The second hour still adds 3 net points.'],
[{'Hour 3':3,Cost:5},'The third hour costs more than it adds. Stop after two, even though the average benefit of all three exceeds 5.']
],'What if the alternative were worth only 2 per hour?','All three hours have positive net benefits. The third now adds one point beyond its cost.'),
lesson('01:220:103','Introduction to Macroeconomics','Economics','AP',
'Can GDP grow while production stands still?',
'Nominal GDP values final production at current prices. Real GDP holds prices fixed in a simple base-year comparison so you can isolate the change in output.',
'Inflation tracks changes in prices and unemployment tracks unused labor. Reading both alongside real output helps distinguish slower production from changes in the purchasing power of money.',
[
[['100 loaves','$2 each','$200'],'Imagine an economy that produces only bread. In the base year the bakery makes 100 loaves.'],
[['100 loaves','$3 each','$300'],'Next year the bakery makes the same quantity and charges more. Nominal GDP rises by 50%.'],
[{Nominal:300,Real:200},'Use the original $2 price to value the second year. Real GDP is unchanged at $200. All the nominal increase came from prices.']
],'What if the second year produced 110 loaves at $3?','Real GDP would be $220 in base-year prices, up 10%. Nominal GDP would be $330.'),
lesson('01:355:101','College Writing · English Language','Humanities','AP',
'What turns a quotation into evidence?',
'A quotation gives readers something to inspect. A warrant explains why that detail supports your claim. Build the connection by imagining a different word in the same position.',
'A paragraph links evidence to one claim. An essay builds those claims into a larger argument. Revise by writing each paragraph’s job in the margin and checking whether the sequence makes sense.',
[
['The clock|*policed|the room.','Consider this invented sentence. Your claim is that the room feels oppressive. Point to a particular word that creates the effect.'],
['The clock|measured|the hour.','Try a neutral alternative. The clock still tells time, but the idea of enforcement disappears.'],
[['Policed','Enforcement','Pressure'],'Write the warrant. Giving the clock an officer’s job makes every passing minute feel like a rule someone could break.']
],'Does the sentence prove the narrator is in prison?','No. It supports an atmosphere of surveillance. A literal location would require more evidence.'),
lesson('01:512:103','American History','Humanities','AP',
'How can two accounts of one strike disagree?',
'Historians source a document by asking who produced it, for whom and why. Corroboration means comparing independent evidence for a specific claim.',
'Place a local event in a longer timeline. Compare accounts from before and after a policy change, then ask whose experiences are missing from the archive and how that limits the story.',
[
['Editorial|*“The city stopped”','Imagine a newspaper describing a strike. The sweeping language suggests widespread disruption. Check whether the writer witnessed multiple sites.'],
['Clock records|*40 of 100 present','A factory attendance book shows 60 absences. It gives a precise count at one workplace, without explaining why each person stayed home.'],
[['One site','Other records','Citywide claim'],'Compare independent payroll records, union accounts and transit logs across neighborhoods. The geographic scope of the evidence should match the claim.']
],'Would a second paper reprinting the editorial confirm it?','It shows that the story circulated. Both papers rely on the same account, so the second supplies no independent observation.'),
lesson('01:640:151','Calculus I','Mathematics','AP',
'How can an instant have a speed?',
'Average speed uses a time interval. For forward motion, shrink that interval and watch where the average settles. The limit is the instantaneous velocity.',
'Differentiation finds rates. Integration accumulates them. The fundamental theorem of calculus explains why integrating velocity from one time to another gives the change in position.',
[
[['t = 2','t = 3','9 − 4 = 5'],'Suppose position in meters is t² at time t seconds. From second 2 to 3 the average velocity is 5 m/s.'],
[{'1 s':5,'0.5 s':4.5,'0.1 s':4.1},'Try shorter intervals beginning at 2. Each time, divide the position change by the elapsed time. The results approach 4 m/s.'],
[['(2 + h)² − 4','Divide by h','4 + h'],'For any nonzero time step h, the quotient simplifies to 4 + h. Its limit is 4 as h approaches zero from either side.']
],'What is the velocity at second 5?','The same expansion gives 10 + h, so the limit is 10 m/s. We never divide by zero.'),
lesson('01:640:152','Calculus II','Mathematics','AP',
'How can infinitely many pieces fit inside one unit?',
'A series adds a sequence of terms. To make sense of infinitely many additions, study the limit of finite running totals, called partial sums.',
'A power series replaces a function with a sum of increasingly high powers. Convergence tells you where that representation works. A remainder estimate tells you how many terms are useful.',
[
['*½|¼|⅛|⅛','Take half a strip. Each time, take half of what remains. The labels show the sizes of the pieces.'],
[{'1 term':0.5,'2 terms':0.75,'3 terms':0.875,'4 terms':0.9375},'The totals creep toward 1. After n terms the uncovered amount is (½)ⁿ.'],
[['Sum = 1 − (½)ⁿ','Remainder → 0','Limit = 1'],'The remainder can be made smaller than any positive tolerance. That is why the infinite geometric series has a finite sum.']
],'How many terms leave less than 1% uncovered?','Seven. After six, 1/64 exceeds 0.01. After seven, 1/128 is smaller.'),
lesson('01:750:203','General Physics I · Mechanics','Science','AP',
'Why can you move while the net force is zero?',
'Net force determines acceleration, the rate of change of velocity. An object already moving can carry on at constant velocity when the forces balance.',
'Force over time changes momentum. Force along a displacement transfers energy. Choosing between these descriptions often depends on whether you know the time interval or the distance traveled.',
[
['← 5 N|Cart|5 N →','A 2 kg cart rolls right at 3 m/s. Two equal and opposite horizontal forces cancel. Assume vertical forces balance too.'],
[['Net 0 N','0 m/s²','Still 3 m/s'],'Newton’s second law gives acceleration as net force divided by mass. Zero acceleration keeps the existing velocity.'],
[['Net 4 N right','2 m/s²','5 m/s after 1 s'],'Increase the rightward force to 9 N. The remaining 4 N increases the velocity by 2 m/s each second.']
],'If the forces balance again after that second, what happens?','The cart keeps moving at 5 m/s. Returning to 3 m/s requires acceleration to the left.'),
lesson('01:750:204','General Physics II · Electricity and Magnetism','Science','AP',
'Why does each parallel branch get the same voltage?',
'Voltage measures the difference in electric potential between two points. Parallel branches connect the same two points, so they share that difference.',
'Electric fields describe forces on charges. Moving charges create magnetic fields, and a changing magnetic flux through a loop can induce a voltage. That last connection makes a generator possible.',
[
[['6 V','3 Ω','0 V'],'Connect a 3-ohm resistor across a 6-volt ideal source. Ohm’s law gives current I = V/R = 2 amperes.'],
[['6 V','6 Ω','0 V'],'Add a second branch across the same terminals. Its resistance is twice as high, so its current is only 1 ampere.'],
[{'3 Ω':2,'6 Ω':1,Total:3},'At a junction the currents add because charge is conserved. The source delivers 3 amperes. The equivalent resistance is 6/3 = 2 ohms.']
],'What if the 6-ohm branch is disconnected?','The first branch still has 6 volts across it. Total current drops to 2 amperes.'),
lesson('01:750:205','Physics Laboratory I · Mechanics','Science','AP',
'Why time ten swings instead of one?',
'A period is the time for one complete cycle. A fixed timing error matters less when you measure a longer interval and divide by the number of cycles.',
'Compare periods at different pendulum lengths. For small swings, plotting period squared against length should give a straight line. Scatter and systematic bends tell different stories about the model.',
[
[['1 swing','2.0 s','±0.2 s'],'Suppose starting and stopping the timer introduces a combined uncertainty of 0.2 seconds. For a two-second swing that is 10%.'],
[['10 swings','20.0 s','±0.2 s'],'Use the same start and stop method across ten stable cycles. The interval has the same assumed timing uncertainty.'],
[{'1 swing (%)':10,'10 swings (%)':1},'Divide the time and uncertainty by ten. The period estimate becomes 2.00 ± 0.02 seconds, a relative uncertainty of 1%.']
],'Would this fix a timer running 5% fast?','No. The error grows with elapsed time, so the period estimate would still be 5% high.'),
lesson('01:750:206','Physics Laboratory II · Electricity and Magnetism','Science','AP',
'How do you read resistance from a graph?',
'For an ohmic resistor at constant temperature, voltage is proportional to current. Plot voltage vertically against current horizontally. The slope has units of volts per ampere, or ohms.',
'Compare a fitted line with the readings by plotting residuals, the measured values minus the predictions. A curve in those residuals can reveal structure that a single slope misses.',
[
[{'0.1 A':1,'0.2 A':2,'0.3 A':3},'Each bar gives voltage at a measured current. Equal steps in current produce equal steps in voltage.'],
[['3 − 1 = 2 V','0.3 − 0.1 = 0.2 A','10 Ω'],'Divide the voltage change by the current change between the outer readings. The middle reading agrees with the trend.'],
[{'0.1 A':1.2,'0.2 A':2.2,'0.3 A':3.2},'Add a constant 0.2 V meter offset. The slope stays 10 ohms because the added terms cancel when you subtract. A single V/I ratio would be biased.']
],'What would curvature suggest?','The slope varies with current. Check for heating or another departure from the constant-resistance model.'),
lesson('01:960:211','Introductory Statistics','Mathematics','AP',
'Which average describes a typical wait?',
'The mean shares the total evenly. The median picks the middle observation in sorted order. A long tail can pull these two summaries apart.',
'A sample statistic is an estimate of a population quantity. Repeating the sampling process shows how much estimates vary. A large biased sample can still miss the people you most want to understand.',
[
['2|3|*4|5|6','Five waits in minutes sum to 20. The mean is 4, and the middle observation is also 4.'],
['2|3|*4|5|36','Replace the longest wait with 36 minutes. The middle stays at 4. The total rises to 50, pushing the mean to 10.'],
[{Median:4,Mean:10,Maximum:36},'Report the median for a typical experience and the mean when estimating total time lost across riders. Include the long delay if reliability matters.']
],'Could the mean change without anyone near the middle waiting longer?','Yes. With five observations, adding 30 minutes to the maximum raises the mean by 6 and leaves the median unchanged.'),
]

export const courseRows = primers.map(({ slug, code, field, title, question, idea, outlook, source }) => ({
  slug: 'courses/' + slug,
  title: code + ' · ' + title,
  subtitle: question,
  domain: field,
  kind: source === 'AP' ? 'AP credit' : source === 'Preview' ? 'Upcoming' : 'Course',
  tags: [idea, outlook, code.replaceAll(':', ' '), code.includes(':198:') ? 'CS' + code.slice(-3) : ''],
}))
