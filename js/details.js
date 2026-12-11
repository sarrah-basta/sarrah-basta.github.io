/* ==========================================================================
   Detailed Case Studies, Research Briefs & Experience Narratives
   Grounded in Sarrah_Resume_2026.pdf & Sarrah Experiences & Research Detail.pdf
   ========================================================================== */

window.PORTFOLIO_DETAILS = {
  'governance-safety-net': {
    badge: 'SocialAgent@NeurIPS 2026 · Poster',
    dates: 'December 2026 · Atlanta',
    title: 'Governance as a Safety Net: An LLM Agent-Based Study of Open-Source Community Sustainability',
    meta: [
      { label: 'Authors', value: 'Sarrah Bastawala (First Author), Himanshu Chougule, Jesse Parent, Bradly Alicea' },
      { label: 'Venue', value: 'SocialAgent@NeurIPS 2026 — 2nd Workshop on LLMs for Social Reasoning & Simulation' },
      { label: 'Affiliation', value: 'Orthogonal Research & Education Laboratory (OREL) · JOPRO · INCF' }
    ],
    metrics: [
      { value: '60', label: 'Governance Simulations' },
      { value: '−40.3%', label: 'Severe Burnout Reduction' },
      { value: '31.3% → 18.7%', label: 'Top-Down vs. Peer Bidding' }
    ],
    paragraphs: [
      'Open-source software underpins modern scientific and industrial infrastructure, yet maintainer burnout and brittle governance routinely threaten project survival. In this study, we use execution-grounded LLM agents to empirically compare centralized top-down assignment against decentralized peer-bidding governance across realistic software collaboration cycles.',
      'Across 60 controlled governance simulations inside isolated Docker repositories, decentralized peer bidding lowered severe simulated contributor burnout by 40.3% (dropping from 31.3% under top-down assignment to 18.7%) while preserving deterministic code-verification standards.',
      'By pairing stateful contributor dynamics (workload, fatigue, specialization) with real repository tests and review gates, the work demonstrates how governance structure itself acts as a structural safety net for open-source sustainability.'
    ],
    highlights: [
      'First-author poster paper accepted at SocialAgent@NeurIPS 2026.',
      'Evaluated stateful contributor agents across real pull-request, code-review, and test-execution loops.',
      'Demonstrated how decentralized delegation distributes cognitive load and improves community resilience.'
    ],
    tags: ['LLM Agents', 'Multi-Agent Governance', 'Open-Source Sustainability', 'Docker Sandboxes', 'Computational Social Science'],
    links: [
      { label: 'NeurIPS 2026 Page', href: 'https://neurips.cc/virtual/2026/loc/atlanta/176580' },
      { label: 'OpenReview Forum', href: 'https://openreview.net/forum?id=0pPqnpXQWx' },
      { label: 'Read Paper (PDF)', href: 'https://openreview.net/pdf/4ee58a965fc1540c000dbda6e21af91fe7315b62.pdf' },
      { label: 'JOPRO Publication Page', href: 'https://jopro.org/research/publications/governance-safety-net-llamosc-2026/' },
      { label: 'LLAMOSC Project', href: 'https://jopro.org/llamosc/' }
    ]
  },

  'llamosc-coordination': {
    badge: 'OREL · INCF · JOPRO',
    dates: 'April 2024 – Present · Champaign-Urbana, IL (Remote)',
    title: 'LLAMOSC & Accountable Human-AI Coordination',
    meta: [
      { label: 'Role', value: 'GSoC Contributor & Researcher (2024) → Lab Member & Researcher (2024–Present)' },
      { label: 'Principal Investigator', value: 'Dr. Bradly Alicea (OREL / UIUC)' },
      { label: 'Partners', value: 'INCF · JOPRO · Data Reuse Initiative' }
    ],
    metrics: [
      { value: '100+', label: 'Simulated Contributor Interactions' },
      { value: '2+ yrs', label: 'Continuous Research Collaboration' },
      { value: 'Foresight', label: 'AI Safety Grant Proposal' }
    ],
    paragraphs: [
      'This research began when I wrote "Multi Agent Systems: From RL to LLMs," a blog post anchored by Prof. Michael Bernstein\'s "Generative Agents" paper, proposing a shift in OREL\'s open-source sustainability research. The subsequent literature review shaped my GSoC 2024 project, where I architected LLAMOSC — an execution-grounded multi-agent framework for computational social science.',
      'LLAMOSC combines autonomous LLM orchestrators, dynamic peer-bidding delegation, and isolated Docker environments for deterministic code evaluation. Continuing this research alongside my full-time engineering role at Oracle, I expanded LLAMOSC into a broader study of multi-agent governance, safety, and review-failure auditing.',
      'These findings directly motivated OREL and JOPRO\'s collaborative Foresight Institute grant proposal on taking LLAMOSC from offline simulations into a live human-AI coordination platform governing real software repositories. Through OREL\'s weekly Saturday Morning NeuroSim seminars, I also engage with interdisciplinary research spanning OpenWorm (C. elegans), DevoWorm, Braitenberg vehicles, and cognitive architectures.'
    ],
    highlights: [
      'Selected to present LLAMOSC at the Google Summer of Code Virtual Lightning Talks (Oct 2024).',
      'Presented at the Fifth Active Inference Symposium (Nov 2025) connecting open-source sustainability to Active Inference.',
      'Co-authored OREL & JOPRO\'s Foresight Institute grant proposal on accountable human-AI collaboration.'
    ],
    tags: ['LLAMOSC', 'Multi-Agent Orchestration', 'Docker', 'Human-AI Coordination', 'Active Inference', 'OpenWorm'],
    links: [
      { label: 'LLAMOSC Landing Page', href: 'https://jopro.org/llamosc/' },
      { label: 'JOPRO People Profile', href: 'https://jopro.org/people/sarrah-bastawala/' },
      { label: 'Data Reuse Initiative', href: 'https://data-reuse.weebly.com/' },
      { label: 'OREL Members & Alumni', href: 'https://orthogonal-research.weebly.com/current-members-and-alumni.html' },
      { label: 'GitHub', href: 'https://github.com/sarrah-basta' }
    ]
  },

  'levelgpt-games': {
    badge: 'VJTI Capstone · First-Author Survey (Under Review)',
    dates: 'August 2023 – May 2024 (Survey: 2027) · Mumbai, India',
    title: 'LevelGPT & Survey of LLM Agents in Video Games',
    meta: [
      { label: 'Advisor', value: 'Dr. Shraddha Suratkar (VJTI Mumbai)' },
      { label: 'Co-Authors', value: 'Sarrah Bastawala, Himanshu Chougule, Jash Shah' },
      { label: 'Venue', value: '8th Int\'l Conf. on Research in Computational Intelligence & Communication Networks (Under Review)' }
    ],
    metrics: [
      { value: '4 Agents', label: 'Theme, Quest, Level & Asset' },
      { value: 'A* Critic', label: 'Deterministic Playability Gate' },
      { value: '20+ Papers', label: 'Surveyed in Literature Review' }
    ],
    paragraphs: [
      'For my final-year capstone thesis at VJTI, we investigated multi-agent orchestration for procedural content generation in video games. Starting with a comparative survey of RL and LLM agents in games, we mapped key gaps in unifying narrative design, spatial level synthesis, and stylized 2D asset generation.',
      'We built LevelGPT to autonomously generate playable 2D platformer levels from a single prompt via end-to-end multimodal collaboration across four specialized agents (theme, quest, level, and visual-asset generators) driven by ReAct prompting and domain-specific fine-tuning for visual and spatial consistency.',
      'When the level generator produced unplayable layouts, we integrated an A* pathfinding critic to deterministically reject broken maps until every level passed playability checks — my first hands-on lesson in pairing generative agents with deterministic verification.'
    ],
    highlights: [
      'First-author survey paper "A Comprehensive Survey of Large Language Model Agents in Video Games: Architecture, Gameplay, and Development" currently under review.',
      'Unified prompt-based quest, level layout, and texture generation in a playable platformer pipeline.',
      'Paired LLM generation with deterministic A* pathfinding verification to guarantee solvability.'
    ],
    tags: ['Multi-Agent Systems', 'ReAct Prompting', 'Procedural Generation', 'A* Verification', 'LLMs in Games'],
    links: [
      { label: 'GitHub Repositories', href: 'https://github.com/sarrah-basta' }
    ]
  },

  'epileptic-seizure': {
    badge: 'Biomedical Deep Learning · VJTI',
    dates: 'January 2023 – May 2023 · Mumbai, India',
    title: 'Epileptic Seizure Onset Detection via Unsupervised Stacked LSTM Autoencoders',
    meta: [
      { label: 'Lab', value: 'AI and ML Laboratory, Centre of Excellence, VJTI' },
      { label: 'Principal Investigator', value: 'Dr. Sandeep Udmale' },
      { label: 'Role', value: 'Student Researcher' }
    ],
    metrics: [
      { value: '92%', label: 'EEG Detection Accuracy' },
      { value: '99%', label: 'ECG Detection Accuracy' },
      { value: 'Unsupervised', label: 'Healthy-Baseline Anomaly Model' }
    ],
    paragraphs: [
      'Real clinical epileptic seizure events are far too rare for balanced supervised classification across continuous physiological recordings. To address this extreme class imbalance, I investigated unsupervised sequence modeling across brainwave (EEG) and cardiac (ECG) signals.',
      'Using stacked LSTM autoencoders trained exclusively on healthy baseline recordings, the model detects seizure onset as reconstruction anomalies. Handling noisy physiological waveforms and carefully tuning reconstruction thresholds to avoid missed alarms grounded my understanding of biomedical deep learning and temporal signal analysis.'
    ],
    highlights: [
      'Trained stacked LSTM autoencoders solely on healthy baseline windows to handle severe clinical class imbalance.',
      'Achieved 92% detection accuracy on EEG and 99% detection accuracy on ECG recordings.',
      'Tuned anomaly reconstruction thresholds for noisy multi-channel physiological time series.'
    ],
    tags: ['Unsupervised Learning', 'Stacked LSTM Autoencoders', 'EEG / ECG', 'Anomaly Detection', 'PyTorch'],
    links: [
      { label: 'GitHub', href: 'https://github.com/sarrah-basta' }
    ]
  },

  'gsoc-mentor': {
    badge: 'GSoC Mentor ’25–’26 · Summit Delegate',
    dates: 'March 2025 – Present · INCF (Stockholm) & OREL (Remote)',
    title: 'Google Summer of Code Mentor & Munich Summit Delegate',
    meta: [
      { label: 'Organizations', value: 'INCF (International Neuroinformatics Coordinating Facility) · OREL' },
      { label: 'Principal Investigators', value: 'Dr. Mathew Abrams (INCF) · Dr. Bradly Alicea (OREL)' },
      { label: 'Mentees', value: 'Vidhi Rohira (2025) · Kavya Zala (2026)' }
    ],
    metrics: [
      { value: '2 Years', label: 'Consecutive GSoC Mentorship' },
      { value: 'Munich ’25', label: 'GSoC Mentor Summit Delegate' },
      { value: 'New Delhi ’26', label: 'GSoC Alumni CAMP Speaker' }
    ],
    paragraphs: [
      'After completing GSoC as a contributor in 2022 (GNU Octave) and 2024 (INCF / OREL), I stepped into mentoring GSoC fellows for two consecutive years across open-source sustainability and computational modeling projects.',
      'I guided Vidhi Rohira\'s multi-agent RL research on open-source sustainability using SARSA, persistent JSON Q-tables, and role-based reward shaping. I presented her work in my metrics session at the GSoC Mentor Summit 2025 in Munich (co-presented with Robert Kaye) and helped translate maintainer insights directly into her evaluation framework: a Health Index blending task completion with Gini-based contribution fairness, plus a Resilience Quotient measuring stability and recovery under sudden contributor dropouts.',
      'Following this, Kavya Zala continued the research line with a focus on Developmental Active Inference. In July 2026, I also co-presented "AI Accountability in Open-Source Pull Requests" with Aashima Wadhwa at the GSoC Alumni CAMP India in New Delhi.'
    ],
    highlights: [
      'Designed sustainability evaluation metrics: Gini-fairness Health Index and dropout Resilience Quotient.',
      'Represented INCF/OREL at the GSoC Mentor Summit 2025 in Munich, Germany.',
      'Mentored contributors through first PRs, proposal design, and publication-grade experimental evaluation.'
    ],
    tags: ['GSoC Mentorship', 'Multi-Agent RL', 'SARSA', 'Gini Fairness', 'Active Inference', 'Open-Source Governance'],
    links: [
      { label: 'Google Open Source Blog (GSoC India ’26)', href: 'https://opensource.googleblog.com/2026/09/reconnecting-with-the-heart-of-open-source-highlights-from-our-2026-gsoc-india-tour.html' },
      { label: 'Munich Summit Recap Video', href: 'https://www.youtube.com/watch?v=Yhpcb_1ALGs' },
      { label: 'OREL Members & Alumni', href: 'https://orthogonal-research.weebly.com/current-members-and-alumni.html' },
      { label: 'Data Reuse Presentation Footprint', href: 'https://data-reuse.weebly.com/' }
    ]
  },

  'wasmedge': {
    badge: 'Cloud Native Computing Foundation (CNCF)',
    dates: 'March 2023 – May 2023 · Austin, TX (Remote)',
    title: 'SecondState.io (WasmEdge, CNCF) — Document AI & Edge ML Intern',
    meta: [
      { label: 'Organization', value: 'SecondState.io · WasmEdge Runtime (CNCF)' },
      { label: 'Role', value: 'Systems & ML Engineering Intern' }
    ],
    metrics: [
      { value: 'docai-hf-rs', label: 'Rust OCR & ML Crate' },
      { value: 'C++ / WASI-NN', label: 'Upstream Host Functions' },
      { value: 'DiT + OCR', label: 'End-to-End Document AI' }
    ],
    paragraphs: [
      'Contributing to WasmEdge\'s Document AI initiative via SecondState.io with a global Cloud Native Computing Foundation team introduced me to systems programming for edge computing in production open-source infrastructure.',
      'To run document processing inside lightweight WebAssembly sandboxes without heavy dependency overhead, I built the docai-hf-rs Rust OCR and ML inference crate, authored upstream C++ host functions for Tesseract and Leptonica, and added PyTorch support inside WASI-NN.',
      'Enabled by these runtime bindings, I implemented end-to-end document intelligence features spanning raw text extraction through DiT (Document Image Transformer) image classification inside WebAssembly.'
    ],
    highlights: [
      'Built the docai-hf-rs Rust crate for OCR and HuggingFace-style ML inference inside WasmEdge.',
      'Authored upstream C++ host functions integrating Tesseract and Leptonica into the WebAssembly runtime.',
      'Extended WASI-NN with PyTorch support to enable DiT document image classification at the edge.'
    ],
    tags: ['Rust', 'C++', 'WebAssembly', 'WasmEdge', 'WASI-NN', 'PyTorch', 'Tesseract', 'Leptonica'],
    links: [
      { label: 'GitHub Profile', href: 'https://github.com/sarrah-basta' }
    ]
  },

  'gnu-octave': {
    badge: 'Free Software Foundation · GSoC 2022',
    dates: 'May 2022 – September 2022 · Boston, MA (Remote)',
    title: 'GNU Octave — Sparse Differential-Algebraic Solvers (GSoC 2022)',
    meta: [
      { label: 'Organization', value: 'GNU Octave (Free Software Foundation)' },
      { label: 'Mentor', value: 'Prof. Carlo de Falco (Politecnico di Milano)' },
      { label: 'Role', value: 'Open Source Developer (Google Summer of Code)' }
    ],
    metrics: [
      { value: '−92%', label: '3D Heat-Equation Solve Time' },
      { value: '~12×', label: 'Sparse Matrix Speedup' },
      { value: 'ode15i / ode15s', label: 'SUNDIALS C++ Wrappers' }
    ],
    paragraphs: [
      'Sparked by discrete mathematics and numerical linear algebra, my first Google Summer of Code fellowship with GNU Octave immersed me in scientific computing internals under Prof. Carlo de Falco.',
      'Previously, Octave\'s stiff differential-algebraic equation solvers (ode15i and ode15s) fell back to dense matrices when external sparse libraries were absent, causing severe slowdowns on large PDE discretizations. I wrote C and C++ wrappers linking SUNDIALS directly to Octave\'s native sparse matrix engine using Octave classes.',
      'The optimization reduced 3D heat-equation solve times by 92% — making sparse matrix processing nearly 12× faster — while debugging memory layouts, vectorization, and GNU Autotools build systems shaped how I engineer reliable systems software.'
    ],
    highlights: [
      'Eliminated dense-matrix fallback in ode15i and ode15s by bridging SUNDIALS to Octave\'s native sparse engine.',
      'Achieved a 92% reduction in computation time (~12× speedup) on 3D heat-equation benchmarks.',
      'Worked directly in C/C++, Octave classes, numerical linear algebra, and GNU Autotools.'
    ],
    tags: ['C/C++', 'GNU Octave', 'SUNDIALS', 'Sparse Linear Algebra', 'ODE/DAE Solvers', 'GNU Autotools'],
    links: [
      { label: 'GSoC 2022 Project Page', href: 'https://summerofcode.withgoogle.com/programs/2022/projects/fg4hsOK0' },
      { label: 'Technical Blog Reports', href: 'https://sarrah-basta.github.io/blogs' }
    ]
  },

  'oracle-ofss': {
    badge: 'Enterprise SaaS & Applied AI',
    dates: 'July 2024 – Present · Mumbai, India',
    title: 'Oracle Financial Services Software Limited — Application Software Engineer 1',
    meta: [
      { label: 'Team', value: 'Enterprise Banking Pricing & Decision Engine' },
      { label: 'Scope', value: 'Java Services · Database Migrations · Distributed Caching · Frontend · Applied AI' },
      { label: 'Recognition', value: '1st Place AI Productivity Hackathon (2025) · Top 15 Agentic AI Hackathon (2026)' }
    ],
    metrics: [
      { value: 'Full SDLC', label: 'Scoping to Release Cycles' },
      { value: 'Auditable AI', label: 'Human-in-the-Loop Workflows' },
      { value: '1st Place', label: 'Oracle AI Productivity Hackathon' }
    ],
    paragraphs: [
      'I work on enterprise banking pricing software that immerses me in financial data governance and platform engineering at scale. As part of the pricing and decision team, I help build and scale the central engine powering eligibility, interest, and fee calculations across dozens of enterprise banking products.',
      'Across Java services, database migrations, distributed caching, and frontend interfaces, I take part in the complete product lifecycle — from requirement scoping with business stakeholders to supporting integration and release cycles. Operating within the rules module where calculations depend on multiple interconnected services, I designed and implemented a runtime input-resolution pipeline equipped with dependency tracking and audit logs, enabling teams to trace all transformations end-to-end.',
      'To aid developers on my team, I also build developer utilities and applied AI workflows with auditable approvals that keep domain experts in control — including exploring Cline Memory Bank–inspired shared knowledge graphs across microservices and building MCP-based developer tooling.'
    ],
    highlights: [
      'Designed a runtime input-resolution pipeline with dependency tracking and end-to-end audit logs across interconnected services.',
      'Built developer utilities and applied AI workflows with auditable approvals keeping domain experts in control.',
      '1st Place, Oracle Productivity with AI Hackathon (Aug 2025): OpenAPI-to-MCP server generator; Top 15 Finalist, Oracle Agentic AI Hackathon (Mar 2026).'
    ],
    tags: ['Java', 'Spring Boot', 'Distributed Caching', 'Financial Data Governance', 'MCP', 'Auditable AI Workflows'],
    links: [
      { label: 'LinkedIn Profile', href: 'https://www.linkedin.com/in/sarrah-bastawala' },
      { label: 'View Resume (PDF)', href: 'assets/Sarrah_Resume_2026.pdf' }
    ]
  },

  'goldman-sachs': {
    badge: 'Core Engineering Division · Internship',
    dates: 'June 2023 – July 2023 · Bengaluru, India',
    title: 'Goldman Sachs — Summer Analyst, Core Engineering',
    meta: [
      { label: 'Division', value: 'Core Engineering · Central Automation Platform' },
      { label: 'Location', value: 'Bengaluru, India' }
    ],
    metrics: [
      { value: '50+', label: 'Manual Code Checks Automated' },
      { value: '−80%', label: 'Groovy & BPMN Runtime Errors' },
      { value: 'Full SDLC', label: 'Architecture to Release' }
    ],
    paragraphs: [
      'Interning in Goldman Sachs\' Core Engineering Division gave me firsthand exposure to regulatory technology and enterprise workflow automation at banking scale.',
      'Tasked with adding static program analysis to the firm\'s internal process-modeling platform, I designed an extensible CodeNarc rule-based Workflow Scanner and Validator plugin without coupling it to the core compiler. I owned the full SDLC across architecture, unit testing, documentation, and release readiness — automating 50+ manual checks and reducing Groovy compilation failures and BPMN runtime errors by 80%.'
    ],
    highlights: [
      'Designed a compiler-decoupled static analysis plugin architecture for embedded Groovy/BPMN workflows.',
      'Automated 50+ manual review checks and cut runtime & compilation failures by 80%.',
      'Delivered full test coverage, documentation, and production release readiness within an 8-week internship.'
    ],
    tags: ['Static Program Analysis', 'CodeNarc', 'Groovy', 'BPMN', 'Java', 'Plugin Architecture'],
    links: [
      { label: 'LinkedIn Profile', href: 'https://www.linkedin.com/in/sarrah-bastawala' }
    ]
  },

  'iit-guwahati': {
    badge: 'External Research Lab · Computer Vision',
    dates: 'July 2022 – April 2023 · Guwahati, India',
    title: 'IIT Guwahati (Multimedia Lab, TIH-TIDF) — Research Intern',
    meta: [
      { label: 'Lab', value: 'Multimedia Lab, Technology Innovation Hub (TIH-TIDF), IIT Guwahati' },
      { label: 'Principal Investigator', value: 'Dr. Arijit Sur' },
      { label: 'Role', value: 'Research Intern (20 hrs/week)' }
    ],
    metrics: [
      { value: '10 Months', label: 'Applied CV Research' },
      { value: 'HUITC', label: 'UNIST Subsea Benchmark' },
      { value: 'Python & MATLAB', label: 'Baseline Reproducibility' }
    ],
    paragraphs: [
      'As my first experience inside an external academic research lab, I worked at IIT Guwahati\'s Multimedia Lab (TIH-TIDF) under Prof. Arijit Sur on underwater image restoration for aquatic robotics.',
      'Unlike clean terrestrial benchmarks, subsea imagery degrades severely through wavelength-dependent light scattering and turbidity. I reproduced classical and deep-learning restoration baselines in Python and MATLAB to benchmark the lab\'s model on standard datasets — even reaching out directly to UNIST authors to obtain their HUITC dataset and augmentation scripts — giving me a deep appreciation for rigorous, hands-on empirical research.'
    ],
    highlights: [
      'Reproduced classical and deep-learning underwater image enhancement baselines in Python and MATLAB.',
      'Coordinated with UNIST researchers to benchmark against the HUITC underwater imagery dataset.',
      'Evaluated restoration quality for downstream aquatic robotics perception tasks.'
    ],
    tags: ['Computer Vision', 'Image Restoration', 'Aquatic Robotics', 'Python', 'MATLAB', 'Deep Learning'],
    links: [
      { label: 'GitHub', href: 'https://github.com/sarrah-basta' }
    ]
  }
};

