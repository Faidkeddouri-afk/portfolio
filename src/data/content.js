// ─────────────────────────────────────────────────────────────
//  Single source of truth for all site content.
//  Edit values here to update the site — no component changes needed.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Faid Keddouri',
  firstName: 'Faid',
  lastName: 'Keddouri',
  role: 'AI Engineer',
  tagline: 'Teaching agents to cooperate — and language to shape reward.',
  location: 'Algiers, Algeria',
  email: 'faidkeddouri7@gmail.com',
  phone: '+213 540 562 551',
  resume: '/KEDDOURI_FAID_CV.pdf',
  socials: {
    github: 'https://github.com/Faidkeddouri-afk',
    linkedin: 'https://www.linkedin.com/in/faid-keddouri-012686263/',
  },
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'l2r', label: 'L2R' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'timeline', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  intro:
    "I'm an AI Engineer and a fresh graduate of ENSIA (École Nationale Supérieure d'Intelligence Artificielle) in Algiers, where I specialised in Intelligent Systems.",
  body: [
    'My work spans machine learning, computer vision, NLP and multi-agent reinforcement learning — with a strong bias toward systems that actually ship. I like the full arc: framing the problem, training and debugging the model, and wrapping it in software people can use.',
    "Alongside my studies I co-founded Delta 3 SaaS, building AI-powered products for the Algerian and regional market — which taught me to care as much about a clean interface as about a good loss curve.",
  ],
  personality:
    'Off the keyboard you\'ll usually find me training calisthenics or on a football pitch — same feedback loop as ML, just with sorer muscles.',
  highlights: [
    { value: '88.7%', label: 'L2R success rate (+7.7pp over baseline)' },
    { value: '92%', label: 'Braille CNN accuracy at CDTA' },
    { value: '3', label: 'MARL environments benchmarked' },
    { value: '2026', label: 'ENSIA graduate, Intelligent Systems' },
  ],
  focusAreas: [
    'Multi-Agent Reinforcement Learning',
    'LLM-Guided Reward Shaping',
    'Computer Vision',
    'NLP',
    'Full-Stack AI Products',
  ],
}

// ─── Flagship project: L2R ───────────────────────────────────
export const l2r = {
  name: 'L2R',
  fullName: 'Language-to-Reward',
  subtitle:
    'Regime-conditional, stabilized LLM-guided reward shaping for cooperative multi-agent reinforcement learning.',
  context: 'ENSIA Final-Year Project · 2025–2026',
  collaborators: [
    { role: 'Co-author', name: 'Sohaib Houhou' },
    { role: 'Supervisor', name: 'Prof. A. Boulmerka', org: 'ENSIA' },
    {
      role: 'Supervisor',
      name: 'Prof. Nadir Farhi',
      org: 'Université Gustave Eiffel, Paris',
    },
  ],
  tags: ['QMIX', 'MARL', 'LLM', 'Reward Shaping', 'Human-in-the-Loop', 'Qwen 2.5 3B'],
  problem: {
    heading: 'The problem',
    lede: 'Reward design is the hidden bottleneck of multi-agent RL.',
    body: 'Cooperative multi-agent RL algorithms like QMIX learn well — if you can specify the right reward. In practice, hand-crafting reward functions for teams of agents is slow, brittle, and requires deep RL expertise. A natural idea is to let a large language model translate human intent into reward signals on the fly. But naively injecting an LLM into the training loop introduces a critical failure mode: reward non-stationarity. As the LLM re-scores behaviour, the reward landscape shifts underneath the learner, destabilising training and erasing the gains.',
  },
  approach: {
    heading: 'The approach',
    lede: 'Keep the human in the loop, keep the reward stationary enough to learn from.',
    points: [
      {
        title: 'LLM-guided reward shaping',
        text: 'A local Qwen 2.5 3B model (1.91 GB, running on a single RTX 3060) translates natural-language guidance into dense shaping rewards layered on top of the environment reward — no cloud, no API, fully reproducible.',
      },
      {
        title: 'Regime-conditional shaping',
        text: 'Shaping is conditioned on the training regime, so the LLM\'s influence adapts to where the agents are in their learning curve rather than applying one static rule throughout.',
      },
      {
        title: 'Freeze-Schedule',
        text: 'Periodically freezing the LLM-derived reward turns a moving target into a stationary one for a window of updates — letting QMIX actually converge before the signal is refreshed.',
      },
      {
        title: 'EMA smoothing',
        text: 'An exponential moving average over shaping rewards damps high-frequency jitter, taming the non-stationarity that otherwise breaks cooperative credit assignment.',
      },
    ],
  },
  architecture: {
    heading: 'Architecture',
    note: 'Diagram placeholder — swap in your real architecture figure at src/assets/l2r-architecture.svg.',
    stages: [
      { label: 'Human intent', sub: 'natural-language goals' },
      { label: 'Qwen 2.5 3B', sub: 'local LLM · reward proposal' },
      { label: 'Stabilizer', sub: 'Freeze-Schedule + EMA' },
      { label: 'QMIX', sub: 'cooperative value mixing' },
      { label: 'Multi-agent env', sub: 'agents act & observe' },
    ],
  },
  results: {
    heading: 'Results',
    lede: 'Stabilization is what makes LLM guidance pay off.',
    headline: [
      { value: '88.7%', label: 'Success rate' },
      { value: '+7.7pp', label: 'Over baseline' },
    ],
    envs: [
      {
        name: 'Simple Spread',
        text: 'Classic cooperative navigation — agents must cover landmarks without colliding.',
      },
      {
        name: 'Level-Based Foraging (LBF)',
        text: 'Agents cooperate to harvest food items that require combined levels to collect.',
      },
      {
        name: 'SMAC (3m)',
        text: 'StarCraft Multi-Agent Challenge, 3-Marine micro scenario — tight, reactive coordination.',
      },
    ],
    takeaway:
      'Across all three environments, regime-conditional shaping with Freeze-Schedule and EMA smoothing recovered stable training and beat the unshaped QMIX baseline — evidence that the win comes from taming non-stationarity, not from the LLM alone.',
  },
}

// ─── Other projects ──────────────────────────────────────────
export const projects = [
  {
    title: 'Braille Character Detection',
    org: 'CDTA · Computer Vision Internship',
    period: '2024–2025',
    blurb:
      'Custom CNN (TensorFlow/Keras) detecting Braille characters on scanned paper at 92% accuracy over a 5,000-image dataset, served through a Flask API for assistive text-to-speech.',
    tags: ['CNN', 'TensorFlow', 'Flask', 'Assistive Tech'],
    metric: '92% accuracy',
    featured: true,
  },
  {
    title: 'Medical Prescription Management',
    org: 'Web application',
    period: 'Academic / Personal',
    blurb:
      'Web app for Algerian doctors backed by a 16,000+ medicine database, with bilingual FR/AR support, smart duplicate detection and one-tap quick-refill.',
    tags: ['Web App', 'Healthcare', 'FR/AR i18n'],
    metric: '16k+ medicines',
    featured: true,
  },
  {
    title: 'AutoShop DZ',
    org: 'Full-stack garage management',
    period: 'Academic / Personal',
    blurb:
      'End-to-end garage management system — work orders, inventory, barcode scanning and bilingual EN/AR with full RTL support.',
    tags: ['React', 'TypeScript', 'Node.js', 'SQLite', 'RTL'],
    metric: 'Full-stack',
    featured: true,
  },
  {
    title: 'Student-Support Chatbot',
    org: 'Rule-based assistant',
    period: 'Academic / Personal',
    blurb:
      'Rule-based conversational assistant built with Python and Rasa to answer common student questions.',
    tags: ['Python', 'Rasa', 'NLP'],
    metric: null,
    featured: false,
  },
  {
    title: 'Cyberbullying Detection',
    org: 'Browser extension · Algerian dialect',
    period: 'Academic / Personal',
    blurb:
      'NLP browser extension flagging cyberbullying in Algerian dialect (Darija) text in real time.',
    tags: ['NLP', 'Browser Extension', 'Darija'],
    metric: null,
    featured: false,
  },
  {
    title: 'RL Fraud Detection Agent',
    org: 'Financial transactions',
    period: 'Academic / Personal',
    blurb:
      'Reinforcement-learning agent that flags fraudulent activity in transaction systems.',
    tags: ['Reinforcement Learning', 'FinTech'],
    metric: null,
    featured: false,
  },
]

// ─── Skills ──────────────────────────────────────────────────
export const skills = [
  {
    category: 'ML / AI',
    items: ['TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn', 'Computer Vision', 'NLP', 'Reinforcement Learning'],
  },
  {
    category: 'Languages',
    items: ['Python', 'C++', 'Java', 'TypeScript', 'JavaScript', 'SQL'],
  },
  {
    category: 'Web & Full-Stack',
    items: ['React', 'Node.js', 'HTML/CSS/JS', 'REST APIs', 'Flask'],
  },
  {
    category: 'Tools & Data',
    items: ['Git', 'Docker', 'Linux', 'Jupyter', 'SQL', 'NoSQL', 'PowerBI'],
  },
  {
    category: 'Methods',
    items: ['Data Preprocessing', 'Model Evaluation', 'Hyperparameter Tuning'],
  },
]

// ─── Timeline (experience + education) ───────────────────────
export const timeline = [
  {
    period: '2025 — Present',
    title: 'Co-Founder',
    org: 'Delta 3 SaaS · Algiers',
    text: 'Co-founded a SaaS startup building AI-powered software for the Algerian and regional market.',
    kind: 'work',
  },
  {
    period: '2025 — 2026',
    title: 'Final-Year Project — L2R',
    org: 'ENSIA',
    text: 'LLM-augmented multi-agent RL for human-in-the-loop decision making. QMIX + local Qwen 2.5 3B with Freeze-Schedule and EMA stabilization — 88.7% success rate.',
    kind: 'work',
  },
  {
    period: '2024 — 2025',
    title: 'Computer Vision Intern',
    org: 'CDTA · Algiers',
    text: 'Braille character detection with a custom CNN at 92% accuracy, deployed via a Flask API for assistive text-to-speech.',
    kind: 'work',
  },
  {
    period: '2021 — 2026',
    title: 'Engineering in Intelligent Systems',
    org: 'ENSIA — École Nationale Supérieure d\'Intelligence Artificielle',
    text: 'Five-year engineering degree specialising in Artificial Intelligence and Intelligent Systems.',
    kind: 'education',
  },
]

export const languages = [
  { name: 'English', level: 'Fluent' },
  { name: 'French', level: 'Fluent' },
  { name: 'Arabic', level: 'Native' },
]
