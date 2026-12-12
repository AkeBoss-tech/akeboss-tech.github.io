// Summaries of the corresponding _portfolio entries. Keep prototype scope explicit.
export const projectBriefs: Record<string, [problem: string, work: string, outcome: string]> = {
  'scarlet-sync': [
    'How do you fit required classes around work, commuting and a degree plan?',
    'I founded Scarlet Sync and built the data pipeline, planning interface and course assistant.',
    'Students can compare schedules and relax one constraint at a time to find a conflict.',
  ],
  'lykke': [
    'How can students check an AI explanation against the material their instructor assigned?',
    'I built course ingestion, retrieval, citations and the distributed wiki generator.',
    'Students can follow an answer back to a source. Long wiki builds continue in the background.',
  ],
  'field-microscopy-studio': [
    'How can a researcher tell whether an annotation still lines up with the original image?',
    'I linked the image viewer, processing settings, measurements and manual review in FIELD.',
    'The demo follows a saved run on a simulated 28-plane stack through three linked views.',
  ],
  'curobo-metal': [
    'Can a Mac run a robot motion planner written for NVIDIA GPUs?',
    'I ported cuRobo operations to Apple Metal and audited compatibility with the original interface.',
    'A joint-space plan took 110 ms on an M4 and 89.9 ms on an RTX 3090 in the reported benchmark.',
  ],
  'rutgers-bus-analysis': [
    'When do Rutgers buses fill up, and what does a daily average hide?',
    'I analyzed a week of route and passenger data from our team’s 30-second polling loop.',
    'Across roughly 300,000 observations, peak waits coincided with class changes.',
  ],
  'nostradamus': [
    'What changes when you can see flight activity and economic data over the same neighborhood?',
    'I combined a 3D New Jersey map with aircraft positions and census overlays.',
    'Visitors can switch geographic layers and replay historical data from 2010 onward.',
  ],
  'floating-keys': [
    'How can an AI assistant carry an unfinished task into the next session?',
    'I connected planning, delegated tasks and review in a shared project workspace.',
    'A project keeps its work and decisions together so a user can pick up where the last run stopped.',
  ],
  'robot-harness-lab': [
    'A command can succeed while the object still ends up in the wrong place.',
    'I separated skill proposals from task grading and execution in a simulated pick-and-place loop.',
    'The simulation exposes a failed placement even when every command reports success.',
  ],
  'kenny-racing-remaster': [
    'How much of a student racing game can change while keeping the original circuit recognizable?',
    'I revisited our Godot racer with new terrain, themed circuits and reverse layouts.',
    'The browser game includes 17 tracks, including the original circuit.',
  ],
  'grokipedia-api': [
    'Developers needed a way to retrieve articles without copying text from a browser.',
    'I built search and retrieval libraries for Python and JavaScript.',
    'The Python package recorded 400 downloads in its first three days.',
  ],
  'top-coder-challenge': [
    'Could 1,000 examples reveal the rules of a 60-year-old reimbursement system?',
    'I compared predictions with historical payouts and examined the errors for hidden rules.',
    'The challenge led to an interview invitation from 8090 AI.',
  ],
  'kenny-racing': [
    'Could our team build a playable 3D racer for a class final?',
    'Bryan Ly, Ani Tiwary and I built the game together in Godot.',
    'The original game runs in the browser and became the starting point for a remaster.',
  ],
  'robot-code': [
    'How do you diagnose a slow robot when the code looks right?',
    'I worked on Team 1257’s Java robot software and tested it on the competition robot.',
    'One slowdown came from worn wheel tread. Swapping the wheel fixed a problem code alone could not.',
  ],
  'hic-tad-analysis': [
    'How much does a visible pattern in a contact map depend on the scale of the view?',
    'I built visual comparisons of contact maps at different scales.',
    'The viewer makes it possible to compare the same region across windows and inspect where a boundary shifts.',
  ],
  'polymates': [
    'Can friends compete on live prediction markets without risking money?',
    'I paired a market catalog with private leagues and a simulated order book.',
    'Friends trade with each other using play money. Market outcomes settle their positions.',
  ],
  'healthcare-simulation': [
    'How could a class rehearse a difficult conversation before meeting a patient?',
    'Our Rutgers Health Hack team prototyped patient encounters, case authoring and a hospital environment.',
    'The demo shows practice with synthetic cases and feedback. It is a teaching prototype.',
  ],
  'semantic-platform': [
    'Why rebuild a knowledge graph interface for every new domain?',
    'I made the interface read classes and relationships from an ontology.',
    'The example turns an ontology into a navigable graph without a custom screen for each class.',
  ],
  'economic-grapher': [
    'How can a team compare economic series from different providers?',
    'I worked on a shared plotting tool for Federal Reserve and labor statistics data.',
    'The app brings series onto one chart so the team can examine changes over the same period.',
  ],
  'newspaper-website': [
    'How could the student paper give each contributor a place for their work?',
    'I led development of the Campus Chronicle website.',
    'Readers can browse stories by section and follow a writer through their author page.',
  ],
  'clean-your-data': [
    'How can someone clean a spreadsheet and repeat the same changes later?',
    'I connected plain-language requests to pandas transformations and a data preview.',
    'The resulting Python code can be inspected and reused on another file.',
  ],
  'rutgers-agentic-intelligence-labs': [
    'Can a second researcher reconstruct how a chart was made?',
    'I brought analysis code, data references and assumptions into a shared research workspace.',
    'An economic chart can travel with the evidence needed to inspect it.',
  ],
  'flamingo': [
    'Could a phone make movement practice easier to follow?',
    'Our hackathon team prototyped an iOS experience with motion tracking.',
    'The demo shows movement feedback in the app. Clinical effects were outside the prototype’s scope.',
  ],
  'knowledge': [
    'How do you recover the reasoning behind a decision after a chat ends?',
    'I built a local knowledge runtime that links notes and task records to source files.',
    'A later reader can trace a stored claim to the material that informed it.',
  ],
  'esl-worksheet': [
    'How can one passage become a set of language exercises?',
    'I built a generator that derives vocabulary and practice questions from reading material.',
    'The same passage supports several worksheet activities.',
  ],
  'drp-spring-2025': [
    'What does the extra variable in a q-binomial coefficient count?',
    'I studied symmetric functions in the Rutgers Directed Reading Program.',
    'The presentation connects algebraic expansions to weighted counting examples.',
  ],
  'llm-research': [
    'How much mathematical reasoning fits into a small language model?',
    'I fine-tuned compact Transformers and evaluated them on GSM8K word problems.',
    'The experiments compare reasoning accuracy with inference speed and model size.',
  ],
  'tamp-research': [
    'Two valid arm motions can collide when the arms move together.',
    'At Rutgers I study how to prioritize candidate plans before expensive motion checks.',
    'The research examines a tradeoff between checking fewer candidates and missing a feasible plan.',
  ],
  'personal-assistant': [
    'How can one request use information from several tools?',
    'I explored coordination between specialized assistants with shared context.',
    'The project shows how a calendar request and a document lookup can contribute to one task.',
  ],
  'puerto-rico-migration': [
    'How do population figures change the way we read accounts of migration?',
    'I paired economic and demographic charts with literary context.',
    'Readers can compare changes over time with individual accounts of Puerto Rican migration.',
  ],
  'depth-estimation': [
    'How accurately can a camera estimate where an object is?',
    'Bryan Ly and I compared learned and stereo approaches to depth estimation.',
    'The comparison places disparity images alongside measured errors.',
  ],
  'path-finder': [
    'Why does A* explore some squares before others?',
    'I built a Pygame grid that shows the search as it runs.',
    'Changing the obstacles reveals how the explored region and final route change.',
  ],
  'asa-fall-data': [
    'What would developers want from a coding bootcamp?',
    'I worked on our school’s analysis of developer survey responses for the ASA Fall Data Challenge.',
    'Our submission translated the survey into recommendations for a hypothetical startup.',
  ],
  'fbla-mobile-app': [
    'Could students assemble a portfolio directly on a phone?',
    'Ani Tiwary and I designed an Android portfolio maker.',
    'Our presentation walks through creating and sharing a portfolio.',
  ],
  'fbla-coding-and-programming': [
    'How can students find community partners relevant to their program?',
    'Our team built a directory with keyword search and filters.',
    'The project placed in the top ten at the state leadership conference.',
  ],
  'calculus-generator': [
    'What makes a randomly generated calculus question worth solving?',
    'I wrote a generator for derivatives and integrals and designed plausible wrong answers.',
    'The quiz pairs symbolic calculus practice with multiple-choice feedback.',
  ],
  'school-projects': [
    'How can a classroom question become a small experiment?',
    'I collected examples from high school statistics and computer vision projects.',
    'These early studies document how I chose measurements and compared methods.',
  ],
}
