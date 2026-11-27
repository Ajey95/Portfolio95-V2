import { projectInsights } from './projectInsights.js';

export const checkedOn = '28 November 2026';
const repo = (name, revision) => ({
  repository: `https://github.com/Ajey95/${name}`,
  source: `https://github.com/Ajey95/${name}/blob/${revision}/README.md`,
  revision,
});

export const projects = [
  {
    id: 'immunograph', title: 'ImmunoGraph MCP', category: 'AI & research', status: 'Open-source tool', featured: true,
    summary: 'A typed tool layer for computational epitope research, with provenance that travels with every result.',
    problem: 'Scientific workflows span formats, tools and external providers. A useful assistant needs to know what actually ran, which inputs were used, and whether a result came from a live provider or a fixture.',
    role: 'Project author and maintainer, as identified in the package metadata.',
    stack: ['TypeScript', 'Node.js', 'MCP SDK', 'Zod', 'LangGraph'],
    architecture: ['MCP host', 'Typed tool schemas', 'Configured providers', 'Provenance & exports'],
    implementation: [
      ['Typed boundaries', 'Tools validate structured inputs, including research formats such as FASTA, PDB and SMILES.'],
      ['Explicit provenance', 'Results distinguish LIVE, FIXTURE and SYNTHETIC execution instead of presenting all outputs as equivalent evidence.'],
      ['Portable artifacts', 'Reports and research files can be exported with content hashes. Approved workflow calls are explicit; an unapproved workflow returns a plan.'],
    ],
    evaluation: 'The repository includes software checks, tool examples and semantic audits. These are software verification mechanisms; this portfolio has not independently rerun upstream scientific services.',
    limitations: 'Research software, not clinical validation. Some tools need configured external providers; GraphBepi is fixture-only in the documented implementation.',
    next: 'Broaden provider-backed regression cases while preserving clear provenance and reproducible inputs.',
    ...repo('immuno-graph', 'ae48704091039c88eab7c04f0c7160eb66f1963b'),
  },
  {
    id: 'drawarch', title: 'DrawArch MCP', category: 'Developer tools', status: 'Released tool', featured: true,
    summary: 'From a structured architecture scene to a portable, genuinely editable Draw.io diagram.',
    problem: 'A diagram image is easy to share but difficult to maintain. Architecture documentation needs editable shapes, meaningful connectors and reliable files, rather than a flattened screenshot.',
    role: 'Repository maintainer. The package attributes authorship to DrawArch contributors.',
    stack: ['TypeScript', 'Node.js', 'MCP SDK', 'Zod', 'Sharp'],
    architecture: ['Host reasoning', 'Approved scene graph', 'Native Draw.io renderer', 'Structural validation'],
    implementation: [
      ['An editable scene', 'Typed scene graphs describe native Draw.io cells, layers, ports and connectors.'],
      ['A clear approval boundary', 'The host reasons about the reference; scene revisions can be reviewed before rendering.'],
      ['Portable output', 'Asset resolution and embedding keep exported .drawio files portable. Validation checks their structure.'],
    ],
    evaluation: 'The repository provides a Vitest suite, TypeScript build and package checks. Structural validation is evidence about the file, not a guarantee of visual similarity.',
    limitations: 'Reference interpretation depends on the host model. The server does not supply its own vision model or promise pixel-exact reconstruction.',
    next: 'Expand visual regression references and compare rendered outputs alongside structural checks.',
    ...repo('drawarch-mcp', 'f5ab89d4a5ce72321b6ad606466776740c5a137b'),
  },
  {
    id: 'maatla', title: 'Maatla', category: 'Language & voice', status: 'Local prototype', featured: true,
    summary: 'A multilingual call assistant that puts the seller in control of what is said on their behalf.',
    problem: 'During a Telugu–Hinglish conversation, useful assistance must keep listening, private suggestions and spoken replies separate. A draft should never become a commitment without review.',
    role: 'Product concept, language direction, requirements and review. Implementation and demo preparation were AI-assisted with Codex, as documented in the repository.',
    stack: ['Python', 'FastAPI', 'WebRTC', 'SQLite', 'Ollama', 'Gnani speech APIs'],
    architecture: ['Two-person audio', 'Prisma transcription', 'Private draft & approval', 'Timbre speech output'],
    implementation: [
      ['Separate listening streams', 'Two browser participants send audio through the call and transcription pipeline.'],
      ['Review before speech', 'A seller reviews the exact reply preview. Editing invalidates approval before generated speech can be sent.'],
      ['Remember the context', 'SQLite stores dated facts and commitments. Private cues stay separate from buyer-facing speech.'],
    ],
    evaluation: 'The repository documents a recorded synthetic two-speaker demo using live Prisma and Timbre, plus backend tests. This is not a field evaluation of speech accuracy.',
    limitations: 'Locally served prototype. A remote deployment still needs HTTPS, TURN infrastructure, configured providers and two-device verification. It does not validate legal property claims.',
    next: 'Evaluate broader code-mixed conversations and verify remote calls under real network conditions.',
    demo: 'https://github.com/Ajey95/Maatla/blob/main/docs/demo/Maatla-fast-text-60s.mp4',
    ...repo('Maatla', '97e810a1e51d9296ce506ca24534c6bc1d0d423b'),
  },
  {
    id: 'trolleymakers', title: 'TrolleyMakers', category: 'Edge & robotics', status: 'Hardware prototype', featured: false,
    summary: 'An offline RFID shopping-cart prototype built around an STM32, a small display and physical controls.',
    problem: 'A small embedded checkout prototype needs immediate item feedback without depending on a network connection.',
    role: 'Four-person team project. The public repository names the team but does not specify the individual implementation split.',
    stack: ['C', 'STM32', 'HAL', 'RFID / SPI', 'I²C LCD', 'Keil'],
    architecture: ['RFID + Start / Checkout inputs', 'STM32 item & billing logic', 'LCD / buzzer feedback'],
    implementation: [
      ['Read physical items', 'An RC522 reader communicates with the STM32 over SPI.'],
      ['Keep the loop local', 'Local item identifiers and totals drive the LCD and buzzer feedback.'],
      ['Physical interaction', 'Start and checkout buttons control the embedded flow.'],
    ],
    evaluation: 'The README documents hardware connections and the prototype flow. No controlled field accuracy or commercial checkout results are claimed here.',
    limitations: 'HX711 weight verification and servo integration are planned, not completed features in the documented implementation.',
    next: 'Implement and calibrate weight checks, then test tag handling, removal and hardware fault conditions.',
    ...repo('TrolleyMakers', 'c0fdfd3d2876dc0e38e6574e5a66ba1b88fc75ea'),
  },
  {
    id: 'biogym', title: 'BioGym Arena', category: 'AI & research', status: 'Planned', featured: false,
    summary: 'A documentation-first proposal for evaluating agents on evidence-grounded biomedical tool use.',
    problem: 'An agent evaluation should reveal whether a system used the right evidence and tools, rather than merely producing plausible prose.',
    role: 'Concept and planning documentation in a public repository.',
    stack: ['Evaluation design', 'Tool-use episodes', 'Research planning'],
    architecture: ['Proposed task episode', 'Proposed tool environment', 'Evidence trace', 'Proposed evaluation'],
    implementation: [
      ['Define the episodes', 'The proposal describes LabOps and ResearchSense task families.'],
      ['Plan grounded evaluation', 'The documents outline evidence and transfer tasks around ImmunoGraph.'],
      ['Keep the scope honest', 'This is planning material. There is no implemented runtime, trained agent or measured performance to present.'],
    ],
    evaluation: 'No measured results. The repository explicitly identifies the project as a documentation-first proposal.',
    limitations: 'OpenEnv integration, runtime, training and frontend remain unimplemented.',
    next: 'Build one minimal reproducible episode and its evaluator before extending the proposed environment.',
    ...repo('biogym-arena', '1190dbf73f0df211ab9f21e9cc30d21c86a31549'),
  },
].map(project => ({ ...project, ...projectInsights[project.id] }));

export const categories = ['All', ...new Set(projects.map(p => p.category))];
export const findProject = id => projects.find(p => p.id === id);
