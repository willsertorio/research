/* ============================================================
   UI Quality Bench — shared data
   v1 (three-rater consensus). Sourced from June 2026 whitepaper.
   Every design rated by 3 senior designers → 1,050 ratings total.
   Inter-rater agreement: Kendall's W = 0.91.
   ============================================================ */

const MODELS = [
  {
    slug: 'claude-opus-4-7',
    name: 'Claude Opus 4.7',
    vendor: 'Anthropic',
    rank: 1,
    tier: 1,
    mean: 1.53,
    ci: [1.34, 1.73],
    rubric_total: 3.47,
    mobile: [8, 105],
    wins: 25,
    top3: 35,
    bottom: 0,
    sd: 0.58,
    range: [1.0, 3.0],
    rubric: { typo: 3.84, color: 3.36, comp: 3.43, inter: 3.38, img: 2.63 },
    category: { creative: 1.4, blogs: 1.3, social: 1.6, games: 1.5, ecomm: 1.7, clones: 1.4, dashbd: 1.8 },
    character: 'The dominant model. Won 25 of 35 prompts as the three-rater consensus #1, placed top-3 on every single prompt, and never finished worse than third — the lowest rank variance on the board. Leads all five rubric dimensions and all seven categories. The only model in Tier 1.',
    fails: 0,
  },
  {
    slug: 'kimi-k2-6',
    name: 'Kimi K2.6',
    vendor: 'Moonshot AI',
    rank: 2,
    tier: 2,
    mean: 2.71,
    ci: [2.15, 3.38],
    rubric_total: 3.00,
    mobile: [19, 103],
    wins: 9,
    top3: 30,
    bottom: 2,
    sd: 1.87,
    range: [1.0, 10.0],
    rubric: { typo: 3.43, color: 2.99, comp: 3.03, inter: 2.80, img: 2.49 },
    category: { creative: 3.4, blogs: 2.6, social: 3.9, games: 1.9, ecomm: 2.8, clones: 2.3, dashbd: 2.1 },
    character: 'A clear but volatile second. Nine outright wins and strong typography and color scores — but the highest variance of any contender, the only top model with a last-place finish (a P14 outlier it failed to generate). Statistically clear of MiniMax (p = 0.02), and alone in Tier 2.',
    fails: 1,
  },
  {
    slug: 'minimax-m2-7',
    name: 'MiniMax M2.7',
    vendor: 'MiniMax',
    rank: 3,
    tier: 3,
    mean: 3.21,
    ci: [2.83, 3.63],
    rubric_total: 2.89,
    mobile: [20, 105],
    wins: 1,
    top3: 24,
    bottom: 0,
    sd: 1.21,
    range: [1.0, 7.0],
    rubric: { typo: 3.17, color: 2.92, comp: 2.87, inter: 2.63, img: 2.30 },
    category: { creative: 3.3, blogs: 3.3, social: 3.5, games: 3.4, ecomm: 2.5, clones: 3.5, dashbd: 2.9 },
    character: 'The steady podium model. Only one outright win, but it never finished below seventh — third place is secured by consistency, not by peaks. An even profile across the rubric, and its own Tier 3, statistically separable from both Kimi above and the mid cluster below.',
    fails: 0,
  },
  {
    slug: 'gpt-5',
    name: 'GPT-5',
    vendor: 'OpenAI',
    rank: 4,
    tier: 4,
    mean: 4.99,
    ci: [4.54, 5.45],
    rubric_total: 2.45,
    mobile: [12, 105],
    wins: 0,
    top3: 6,
    bottom: 1,
    sd: 1.37,
    range: [2.3, 8.3],
    rubric: { typo: 2.53, color: 2.18, comp: 2.63, inter: 2.56, img: 1.90 },
    category: { creative: 5.2, blogs: 5.7, social: 5.4, games: 5.0, ecomm: 4.9, clones: 4.1, dashbd: 4.7 },
    character: 'Heads the mid-table cluster at fourth, but never won a prompt and reached the consensus top-3 only six times. Strongest on App Clones, clearly weakest on Blogs. Statistically tied with everything else in the 4–8 band — the cluster does not admit a fine-grained order.',
    fails: 0,
  },
  {
    slug: 'gemini-2-5-pro',
    name: 'Gemini 2.5 Pro',
    vendor: 'Google DeepMind',
    rank: 5,
    tier: 4,
    mean: 5.30,
    ci: [4.83, 5.77],
    rubric_total: 2.35,
    mobile: [14, 105],
    wins: 0,
    top3: 5,
    bottom: 2,
    sd: 1.44,
    range: [2.0, 8.3],
    rubric: { typo: 2.69, color: 2.18, comp: 2.22, inter: 2.43, img: 2.00 },
    category: { creative: 5.9, blogs: 5.3, social: 4.1, games: 4.4, ecomm: 5.4, clones: 5.9, dashbd: 6.0 },
    character: 'Fifth overall, ahead of Mistral by 0.28 rank points. The three-rater consensus reverses the earlier single-rater order in this slot: two of three raters prefer Gemini to Mistral. Relatively strong on Social and Games prompts but notably weak on Dashboards.',
    fails: 0,
  },
  {
    slug: 'mistral-large-2',
    name: 'Mistral Large 2',
    vendor: 'Mistral',
    rank: 6,
    tier: 4,
    mean: 5.58,
    ci: [5.10, 6.08],
    rubric_total: 2.25,
    mobile: [27, 105],
    wins: 0,
    top3: 3,
    bottom: 2,
    sd: 1.50,
    range: [3.0, 9.0],
    rubric: { typo: 2.54, color: 2.05, comp: 2.45, inter: 1.83, img: 1.89 },
    category: { creative: 4.4, blogs: 4.8, social: 5.1, games: 5.9, ecomm: 6.8, clones: 6.2, dashbd: 5.9 },
    character: 'Sixth, inside the Tier 4 cluster. Its standout result is mobile: a 27/105 pass rate (26%) — the best in the entire field, more than three times the winner. Weakest on interaction, the lowest interaction score in the mid cluster.',
    fails: 0,
  },
  {
    slug: 'hy3-preview',
    name: 'Hy3 Preview',
    vendor: 'Tencent',
    rank: 7,
    tier: 4,
    mean: 6.24,
    ci: [5.75, 6.71],
    rubric_total: 2.19,
    mobile: [5, 105],
    wins: 0,
    top3: 2,
    bottom: 3,
    sd: 1.47,
    range: [2.7, 8.3],
    rubric: { typo: 2.47, color: 2.13, comp: 2.10, inter: 2.19, img: 1.54 },
    category: { creative: 6.3, blogs: 6.3, social: 5.9, games: 6.5, ecomm: 5.9, clones: 5.9, dashbd: 6.9 },
    character: 'Seventh, at the lower edge of the mid cluster. Consistently mid-low across every category, with no standout strength and only two top-3 finishes across the whole benchmark.',
    fails: 0,
  },
  {
    slug: 'doubao-seed-2-0-mini',
    name: 'Doubao Seed 2.0 Mini',
    vendor: 'ByteDance',
    rank: 8,
    tier: 4,
    mean: 7.44,
    ci: [6.99, 7.90],
    rubric_total: 1.89,
    mobile: [9, 103],
    wins: 0,
    top3: 0,
    bottom: 9,
    sd: 1.36,
    range: [4.0, 10.0],
    rubric: { typo: 2.11, color: 1.73, comp: 2.00, inter: 1.96, img: 1.52 },
    category: { creative: 7.2, blogs: 7.1, social: 7.4, games: 9.0, ecomm: 7.0, clones: 8.1, dashbd: 6.3 },
    character: 'Eighth, the floor of the Tier 4 cluster. Nine bottom-tier finishes and the weakest color scores in the cluster; failed to generate output on one prompt (P26). Its best showing is on Dashboards.',
    fails: 1,
  },
  {
    slug: 'grok-4',
    name: 'Grok 4',
    vendor: 'xAI',
    rank: 9,
    tier: 5,
    mean: 8.30,
    ci: [8.01, 8.57],
    rubric_total: 1.68,
    mobile: [2, 104],
    wins: 0,
    top3: 0,
    bottom: 17,
    sd: 0.86,
    range: [5.7, 9.7],
    rubric: { typo: 1.84, color: 1.58, comp: 1.53, inter: 2.10, img: 1.34 },
    category: { creative: 7.9, blogs: 8.8, social: 8.5, games: 8.1, ecomm: 8.2, clones: 8.1, dashbd: 8.5 },
    character: 'Ninth, clearly below the mid cluster in a tier of its own. Logged 17 consensus-bottom-two finishes, never beat 5th place on any prompt, and failed to generate output on one (P25). Low scores across every rubric dimension.',
    fails: 1,
  },
  {
    slug: 'meta-llama-4',
    name: 'Meta Llama 4',
    vendor: 'Meta Superintelligence Labs',
    rank: 10,
    tier: 6,
    mean: 9.70,
    ci: [9.54, 9.84],
    rubric_total: 1.25,
    mobile: [4, 101],
    wins: 0,
    top3: 0,
    bottom: 34,
    sd: 0.45,
    range: [8.3, 10.0],
    rubric: { typo: 1.47, color: 1.13, comp: 1.16, inter: 1.65, img: 1.19 },
    category: { creative: 9.9, blogs: 9.7, social: 9.7, games: 9.3, ecomm: 9.7, clones: 9.6, dashbd: 9.9 },
    character: 'Last. In the consensus bottom two on 34 of 35 prompts. Failed to generate any output on four prompts (P1, P25, P29, P31) and posts the lowest score in every rubric dimension. Alone in Tier 6.',
    fails: 4,
  },
];

const CATEGORIES = [
  { key: 'creative', label: 'Creative', range: [1, 5] },
  { key: 'blogs', label: 'Blogs', range: [6, 10] },
  { key: 'social', label: 'Social', range: [11, 15] },
  { key: 'games', label: 'Games', range: [16, 20] },
  { key: 'ecomm', label: 'E-comm', range: [21, 25] },
  { key: 'clones', label: 'Clones', range: [26, 30] },
  { key: 'dashbd', label: 'Dashboards', range: [31, 35] },
];

const RUBRIC = [
  { key: 'typo', label: 'Typography', weight: 25 },
  { key: 'color', label: 'Color', weight: 25 },
  { key: 'comp', label: 'Composition', weight: 30 },
  { key: 'inter', label: 'Interaction', weight: 15 },
  { key: 'img', label: 'Imagery', weight: 5 },
];

// Per-prompt rank matrix (v1, three-rater means)
// Rows: P1..P35. Columns: [Claude, Kimi, MiniMax, GPT-5, Gemini, Mistral, Hy3, Doubao, Grok, Llama]
// Values are mean ranks across 3 raters (fractional). Lower is better.
const PROMPT_MATRIX = [
  [1.0, 8.0, 4.0, 2.7, 3.3, 5.0, 7.7, 5.3, 8.0, 10.0],  // P1
  [1.3, 1.7, 3.7, 8.3, 5.3, 5.3, 4.0, 7.7, 8.0, 9.7],   // P2
  [2.0, 1.0, 3.7, 3.3, 8.3, 5.0, 7.3, 7.3, 7.0, 10.0],  // P3
  [1.0, 3.0, 3.3, 5.3, 8.3, 3.0, 5.7, 8.0, 7.7, 9.7],   // P4
  [1.7, 3.3, 2.0, 6.3, 4.3, 3.7, 7.0, 7.7, 9.0, 10.0],  // P5
  [2.3, 1.0, 2.7, 4.3, 5.3, 9.0, 7.0, 6.0, 7.3, 10.0],  // P6
  [1.0, 2.0, 6.0, 7.0, 4.7, 3.0, 4.7, 7.7, 9.7, 9.3],   // P7
  [1.0, 3.0, 2.7, 5.7, 6.7, 4.0, 5.3, 7.7, 9.0, 10.0],  // P8
  [1.0, 5.3, 2.0, 6.3, 3.3, 3.7, 7.3, 7.3, 8.7, 10.0],  // P9
  [1.3, 1.7, 3.3, 5.3, 6.7, 4.3, 7.0, 7.0, 9.3, 9.0],   // P10
  [1.0, 4.0, 6.3, 4.3, 2.0, 6.7, 3.7, 8.3, 8.7, 10.0],  // P11
  [1.7, 1.3, 3.7, 5.3, 6.3, 3.7, 6.0, 8.7, 8.3, 10.0],  // P12
  [3.0, 1.3, 2.3, 4.7, 5.0, 5.7, 7.3, 6.7, 9.0, 10.0],  // P13
  [1.3, 10.0, 2.3, 6.3, 2.7, 4.7, 4.3, 6.3, 8.3, 8.7],  // P14
  [1.0, 2.7, 2.7, 6.3, 4.7, 4.7, 8.0, 7.0, 8.0, 10.0],  // P15
  [1.0, 3.0, 4.3, 2.3, 5.0, 5.7, 6.7, 8.7, 8.3, 10.0],  // P16
  [1.0, 2.3, 3.3, 4.7, 4.3, 5.3, 7.3, 8.3, 8.3, 10.0],  // P17
  [1.0, 2.0, 3.0, 5.0, 5.3, 6.7, 5.0, 10.0, 8.0, 9.0],  // P18
  [2.3, 1.3, 2.7, 7.0, 3.7, 5.3, 8.0, 8.7, 6.7, 9.3],   // P19
  [2.0, 1.0, 3.7, 6.0, 3.7, 6.3, 5.3, 9.3, 9.3, 8.3],   // P20
  [1.3, 3.7, 3.3, 5.0, 4.0, 8.3, 8.0, 5.7, 5.7, 10.0],  // P21
  [2.0, 4.7, 1.0, 4.3, 6.0, 5.7, 5.0, 7.3, 9.0, 10.0],  // P22
  [2.7, 1.7, 1.7, 4.7, 6.0, 5.7, 5.7, 9.3, 8.7, 9.0],   // P23
  [1.0, 2.3, 3.0, 5.0, 6.0, 7.3, 4.0, 8.0, 8.7, 9.7],   // P24
  [1.7, 1.7, 3.7, 5.3, 5.0, 7.0, 7.0, 4.7, 9.0, 10.0],  // P25
  [1.3, 2.0, 7.0, 4.0, 5.7, 6.0, 2.7, 10.0, 7.3, 9.0],  // P26
  [1.7, 1.7, 2.7, 5.0, 6.3, 4.7, 7.0, 7.3, 8.7, 10.0],  // P27
  [1.0, 2.7, 3.3, 4.0, 6.7, 4.0, 7.0, 7.3, 9.0, 10.0],  // P28
  [2.0, 2.0, 2.3, 3.7, 6.0, 8.0, 5.3, 9.3, 6.7, 9.7],   // P29
  [1.0, 3.3, 2.3, 3.7, 4.7, 8.3, 7.3, 6.3, 8.7, 9.3],   // P30
  [1.0, 3.0, 2.7, 6.3, 5.7, 6.3, 4.7, 6.7, 8.7, 10.0],  // P31
  [1.3, 2.0, 3.3, 4.0, 8.0, 4.7, 6.0, 6.7, 9.0, 10.0],  // P32
  [2.7, 1.3, 2.3, 7.0, 5.0, 6.3, 7.3, 4.0, 9.0, 10.0],  // P33
  [2.0, 1.3, 3.3, 3.3, 6.0, 5.7, 8.3, 7.0, 8.0, 10.0],  // P34
  [2.0, 2.7, 2.7, 2.7, 5.3, 6.7, 8.3, 7.0, 8.0, 9.7],   // P35
];

// Matrix column order — Gemini and Mistral swap places vs v0
const MATRIX_MODEL_ORDER = [
  'claude-opus-4-7','kimi-k2-6','minimax-m2-7','gpt-5','gemini-2-5-pro',
  'mistral-large-2','hy3-preview','doubao-seed-2-0-mini','grok-4','meta-llama-4'
];

// Helpers
function modelBySlug(slug) {
  return MODELS.find(m => m.slug === slug);
}
function categoryOfPrompt(n) {
  return CATEGORIES.find(c => n >= c.range[0] && n <= c.range[1]);
}
function rankOnPrompt(slug, promptNum) {
  const colIdx = MATRIX_MODEL_ORDER.indexOf(slug);
  return PROMPT_MATRIX[promptNum - 1][colIdx];
}
