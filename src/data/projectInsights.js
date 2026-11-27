// Source-derived interpretation of documented architecture, not invented owner quotations.
export const projectInsights = {
  immunograph: {
    goal: 'Give an MCP-capable research assistant validated access to computational epitope tools and traceable outputs.',
    users: 'Researchers and developers exploring computational immunology workflows through an MCP host.',
    tradeoffs: [
      ['Provider breadth vs reproducibility', 'Optional live providers expand what the server can do, but availability and configuration vary. Provenance and fixtures make that distinction explicit.'],
      ['Automation vs approval', 'A plan is useful without executing it. Explicit approval of supplied calls keeps the workflow boundary visible.'],
    ],
    lessons: 'Typed inputs and provenance are part of the scientific interface. A successful software call is not the same thing as a validated scientific result.',
  },
  drawarch: {
    goal: 'Produce portable architecture diagrams with native editable shapes and connectors, rather than a flattened picture.',
    users: 'Developers and technical writers using an MCP-capable host to create or recreate architecture diagrams.',
    tradeoffs: [
      ['Editability vs visual approximation', 'Native shapes remain maintainable, but reference interpretation and layout need review. Structural validity alone cannot prove a visual match.'],
      ['Host reasoning vs server scope', 'The host supplies the interpreted scene graph. Keeping rendering separate makes the server useful without a second model or API key.'],
    ],
    lessons: 'A diagram is both a picture and structured data. Validation needs to respect the editable document, while visual review checks the rendered result.',
  },
  maatla: {
    goal: 'Assist a Telugu seller during a multilingual conversation while keeping the exact outgoing reply under human control.',
    users: 'Two participants in the documented Telugu–Hinglish seller/buyer browser-call scenario.',
    tradeoffs: [
      ['Assistance speed vs user control', 'Private provisional cues can help during a call. Buyer-facing speech still requires review of the exact reply, and edits invalidate approval.'],
      ['Local demonstration vs remote reliability', 'A local prototype can demonstrate the flow. Remote calls introduce HTTPS, TURN, provider configuration and two-device testing requirements.'],
    ],
    lessons: 'Listening, drafting, approval and speech delivery are separate states. A change to the draft must also change what is authorised to be spoken.',
  },
  trolleymakers: {
    goal: 'Demonstrate local item detection and billing feedback using inexpensive embedded components.',
    users: 'The project team and evaluators exploring an offline smart-cart prototype.',
    tradeoffs: [
      ['Offline simplicity vs product coverage', 'Local item IDs avoid a network dependency but do not establish a production inventory, payments or commercial checkout system.'],
      ['Tag detection vs physical verification', 'An RFID read identifies a tag. Planned weight checks are a separate sensing and calibration problem, not an already implemented guarantee.'],
    ],
    lessons: 'A physical interface needs clear states and immediate feedback. Adding a new sensor also adds calibration, fault handling and test cases.',
  },
  biogym: {
    goal: 'Define a future environment for evidence-grounded biomedical tool-use episodes and evaluation.',
    users: 'Prospective agent researchers and evaluators; the environment has not been implemented.',
    tradeoffs: [
      ['Broad proposal vs minimal evidence', 'Many task families are possible, but a single reproducible episode and evaluator are needed before claims about training or agent performance.'],
      ['Plausible answers vs grounded evaluation', 'The proposal aims to evaluate evidence and tool use, rather than treat fluent text as proof of a correct workflow.'],
    ],
    lessons: 'Evaluation criteria should be defined before performance claims. A planning document establishes an idea, not a running benchmark.',
  },
};
