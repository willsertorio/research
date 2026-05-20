/* ============================================================
   UI Craft Bench — shared data
   All numbers sourced from the v0 preliminary whitepaper (May 2026).
   ============================================================ */

const MODELS = [
  {
    slug: 'claude-opus-4-7',
    name: 'Claude Opus 4.7',
    vendor: 'Anthropic',
    rank: 1,
    tier: 1,
    mean: 1.49,
    ci: [1.26, 1.74],
    rubric_total: 3.58,
    mobile: [4, 35],
    wins: 22,
    top3: 34,
    bottom: 0,
    sd: 0.73,
    range: [1, 4],
    rubric: { typo: 3.94, color: 3.43, comp: 3.57, inter: 3.66, img: 2.34 },
    category: { creative: 1.4, blogs: 1.2, social: 1.8, games: 1.2, ecomm: 1.6, clones: 1.6, dashbd: 1.6 },
    character: 'The dominant model. Won 22 of 35 prompts, placed top-3 on 34, and never finished below 4th — with the lowest rank variance on the board. Leads all five rubric dimensions and all seven categories. The only model in Tier 1.',
    fails: 0,
  },
  {
    slug: 'kimi-k2-6',
    name: 'Kimi K2.6',
    vendor: 'Moonshot AI',
    rank: 2,
    tier: 2,
    mean: 2.71,
    ci: [2.06, 3.46],
    rubric_total: 3.10,
    mobile: [7, 34],
    wins: 11,
    top3: 26,
    bottom: 2,
    sd: 2.11,
    range: [1, 10],
    rubric: { typo: 3.65, color: 3.21, comp: 3.15, inter: 2.74, img: 2.50 },
    category: { creative: 3.6, blogs: 2.4, social: 3.8, games: 2.2, ecomm: 2.6, clones: 2.2, dashbd: 2.2 },
    character: 'A clear but volatile second. Eleven outright wins and strong typography and color scores, but the highest variance of any contender — including one last-place finish. Failed to generate output on one prompt (P14).',
    fails: 1,
  },
  {
    slug: 'minimax-m2-7',
    name: 'MiniMax M2.7',
    vendor: 'MiniMax',
    rank: 3,
    tier: 3,
    mean: 3.23,
    ci: [2.77, 3.71],
    rubric_total: 2.98,
    mobile: [7, 35],
    wins: 2,
    top3: 24,
    bottom: 0,
    sd: 1.44,
    range: [1, 7],
    rubric: { typo: 3.29, color: 3.09, comp: 2.97, inter: 2.54, img: 2.20 },
    category: { creative: 2.8, blogs: 3.4, social: 3.4, games: 3.6, ecomm: 3.6, clones: 3.0, dashbd: 2.8 },
    character: 'The steady podium model. Only two outright wins, but never finished below 7th — consistency, not peak performance, secures third. Even rubric profile across dimensions.',
    fails: 0,
  },
  {
    slug: 'gpt-5',
    name: 'GPT-5',
    vendor: 'OpenAI',
    rank: 4,
    tier: 4,
    mean: 5.09,
    ci: [4.51, 5.69],
    rubric_total: 2.52,
    mobile: [6, 35],
    wins: 0,
    top3: 5,
    bottom: 0,
    sd: 1.75,
    range: [2, 8],
    rubric: { typo: 2.63, color: 2.29, comp: 2.69, inter: 2.63, img: 1.74 },
    category: { creative: 5.2, blogs: 6.8, social: 5.0, games: 4.2, ecomm: 6.2, clones: 3.8, dashbd: 4.4 },
    character: 'Heads the mid cluster at 4th, but never won a prompt and reached the top-3 only five times. Strongest on App Clones, clearly weakest on Blogs. Statistically tied with Mistral and Gemini — the three form one indistinguishable band.',
    fails: 0,
  },
  {
    slug: 'mistral-large-2',
    name: 'Mistral Large 2',
    vendor: 'Mistral',
    rank: 5,
    tier: 4,
    mean: 5.20,
    ci: [4.66, 5.77],
    rubric_total: 2.38,
    mobile: [12, 35],
    wins: 0,
    top3: 8,
    bottom: 2,
    sd: 1.69,
    range: [3, 9],
    rubric: { typo: 2.69, color: 2.29, comp: 2.57, inter: 1.77, img: 1.91 },
    category: { creative: 4.4, blogs: 4.4, social: 4.6, games: 6.2, ecomm: 5.6, clones: 5.8, dashbd: 5.4 },
    character: 'Fifth overall and within the Tier 4 cluster. Its standout result is mobile: a 12/35 pass rate, the best of the entire field and well above the winner. Weakest on interaction.',
    fails: 0,
  },
  {
    slug: 'gemini-2-5-pro',
    name: 'Gemini 2.5 Pro',
    vendor: 'Google DeepMind',
    rank: 6,
    tier: 4,
    mean: 5.43,
    ci: [4.83, 6.03],
    rubric_total: 2.35,
    mobile: [5, 35],
    wins: 0,
    top3: 6,
    bottom: 2,
    sd: 1.81,
    range: [2, 9],
    rubric: { typo: 2.71, color: 2.31, comp: 2.17, inter: 2.31, img: 1.97 },
    category: { creative: 6.4, blogs: 5.0, social: 4.2, games: 4.4, ecomm: 4.6, clones: 6.6, dashbd: 6.8 },
    character: 'Sixth, inside the Tier 4 cluster. Relatively strong on Social and Games prompts but notably weak on Dashboards. Two bottom-tier finishes pull against an otherwise mid profile.',
    fails: 0,
  },
  {
    slug: 'hy3-preview',
    name: 'Hy3 Preview',
    vendor: 'Tencent',
    rank: 7,
    tier: 4,
    mean: 6.40,
    ci: [5.91, 6.89],
    rubric_total: 2.25,
    mobile: [2, 35],
    wins: 0,
    top3: 1,
    bottom: 1,
    sd: 1.50,
    range: [3, 9],
    rubric: { typo: 2.54, color: 2.20, comp: 2.20, inter: 2.20, img: 1.51 },
    category: { creative: 6.2, blogs: 6.8, social: 6.0, games: 6.4, ecomm: 6.4, clones: 6.0, dashbd: 7.0 },
    character: 'Seventh, at the lower edge of the mid cluster. Consistently mid-low across every category with no standout strength and only a single top-3 finish all benchmark.',
    fails: 0,
  },
  {
    slug: 'doubao-seed-2-0-mini',
    name: 'Doubao Seed 2.0 Mini',
    vendor: 'ByteDance',
    rank: 8,
    tier: 4,
    mean: 7.34,
    ci: [6.80, 7.89],
    rubric_total: 1.97,
    mobile: [5, 34],
    wins: 0,
    top3: 1,
    bottom: 7,
    sd: 1.64,
    range: [3, 10],
    rubric: { typo: 2.18, color: 1.82, comp: 2.15, inter: 2.06, img: 1.50 },
    category: { creative: 8.0, blogs: 6.4, social: 8.0, games: 8.8, ecomm: 6.2, clones: 8.0, dashbd: 6.0 },
    character: 'Eighth, the floor of the Tier 4 cluster. Seven bottom-tier finishes and weak color scores; failed to generate output on one prompt (P26). Its best showing is on Dashboards.',
    fails: 1,
  },
  {
    slug: 'grok-4',
    name: 'Grok 4',
    vendor: 'xAI',
    rank: 9,
    tier: 5,
    mean: 8.33,
    ci: [7.93, 8.70],
    rubric_total: 1.68,
    mobile: [2, 34],
    wins: 0,
    top3: 0,
    bottom: 21,
    sd: 1.15,
    range: [5, 10],
    rubric: { typo: 1.94, color: 1.62, comp: 1.53, inter: 2.12, img: 1.21 },
    category: { creative: 7.2, blogs: 8.8, social: 8.4, games: 8.4, ecomm: 8.5, clones: 8.2, dashbd: 8.8 },
    character: 'Ninth and clearly below the mid cluster, in its own tier. Logged 21 bottom-tier finishes, never beat 5th place, and failed to generate output on one prompt (P25). Low scores across every rubric dimension.',
    fails: 1,
  },
  {
    slug: 'meta-llama-4',
    name: 'Meta Llama 4',
    vendor: 'Meta Superintelligence Labs',
    rank: 10,
    tier: 6,
    mean: 9.79,
    ci: [9.64, 9.91],
    rubric_total: 1.19,
    mobile: [1, 31],
    wins: 0,
    top3: 0,
    bottom: 35,
    sd: 0.40,
    range: [9, 10],
    rubric: { typo: 1.52, color: 1.13, comp: 1.19, inter: 1.74, img: 1.16 },
    category: { creative: 9.8, blogs: 9.8, social: 9.8, games: 9.6, ecomm: 9.7, clones: 9.8, dashbd: 10.0 },
    character: 'Last. Finished 9th or 10th on all 35 prompts and failed to generate any output on four prompts. The lowest score in every rubric dimension; alone in Tier 6.',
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

// Per-prompt rank matrix: rows are P1..P35, columns are models in leaderboard order
// [Claude, Kimi, MiniMax, GPT-5, Mistral, Gemini, Hy3, Doubao, Grok, Llama]
const PROMPT_MATRIX = [
  [1, 9, 4, 2, 5, 3, 8, 6, 7, 10],     // P1
  [1, 2, 3, 8, 5, 6, 4, 10, 7, 9],     // P2
  [2, 1, 3, 4, 5, 9, 7, 8, 6, 10],     // P3
  [1, 2, 3, 6, 4, 9, 5, 8, 7, 10],     // P4
  [2, 4, 1, 6, 3, 5, 7, 8, 9, 10],     // P5
  [2, 1, 3, 5, 9, 6, 8, 4, 7, 10],     // P6
  [1, 2, 5, 7, 3, 4, 6, 8, 9, 10],     // P7
  [1, 2, 4, 8, 3, 6, 5, 7, 9, 10],     // P8
  [1, 5, 2, 8, 3, 4, 7, 6, 9, 10],     // P9
  [1, 2, 3, 6, 4, 5, 8, 7, 10, 9],     // P10
  [1, 3, 7, 4, 6, 2, 5, 8, 9, 10],     // P11
  [2, 1, 4, 5, 3, 6, 7, 8, 9, 10],     // P12
  [4, 1, 2, 5, 3, 7, 6, 8, 9, 10],     // P13
  [1, 10, 2, 6, 5, 3, 4, 7, 8, 9],     // P14
  [1, 4, 2, 5, 6, 3, 8, 9, 7, 10],     // P15
  [1, 4, 3, 2, 7, 5, 6, 9, 8, 10],     // P16
  [1, 2, 3, 4, 6, 5, 8, 7, 9, 10],     // P17
  [1, 2, 3, 4, 7, 6, 5, 10, 8, 9],     // P18
  [1, 2, 4, 7, 5, 3, 6, 8, 9, 10],     // P19
  [2, 1, 5, 4, 6, 3, 7, 10, 8, 9],     // P20
  [1, 2, 6, 7, 9, 4, 8, 3, 5, 10],     // P21
  [2, 6, 1, 5, 3, 4, 7, 8, 9, 10],     // P22
  [2, 1, 6, 7, 3, 4, 5, 8, 10, 9],     // P23
  [1, 3, 2, 4, 8, 7, 5, 6, 9, 10],     // P24
  [2, 1, 3, 8, 5, 4, 7, 6, 9.5, 9.5],  // P25
  [1, 2, 6, 4, 5, 7, 3, 10, 8, 9],     // P26
  [2, 1, 3, 4, 5, 6, 8, 7, 9, 10],     // P27
  [1, 4, 2, 3, 5, 8, 6, 7, 9, 10],     // P28
  [3, 1, 2, 4, 8, 7, 5, 9, 6, 10],     // P29
  [1, 3, 2, 4, 6, 5, 8, 7, 9, 10],     // P30
  [1, 2, 3, 6, 5, 8, 4, 7, 9, 10],     // P31
  [1, 3, 4, 2, 5, 8, 6, 7, 9, 10],     // P32
  [2, 1, 3, 7, 5, 6, 8, 4, 9, 10],     // P33
  [3, 1, 2, 4, 5, 7, 9, 6, 8, 10],     // P34
  [1, 4, 2, 3, 7, 5, 8, 6, 9, 10],     // P35
];

// Models in matrix-column order (matches PROMPT_MATRIX columns)
const MATRIX_MODEL_ORDER = [
  'claude-opus-4-7','kimi-k2-6','minimax-m2-7','gpt-5','mistral-large-2',
  'gemini-2-5-pro','hy3-preview','doubao-seed-2-0-mini','grok-4','meta-llama-4'
];

// Helper: get model by slug
function modelBySlug(slug) {
  return MODELS.find(m => m.slug === slug);
}

// Helper: prompt category by prompt number (1..35)
function categoryOfPrompt(n) {
  return CATEGORIES.find(c => n >= c.range[0] && n <= c.range[1]);
}

// Helper: get rank of a model on a given prompt (1..35)
function rankOnPrompt(slug, promptNum) {
  const colIdx = MATRIX_MODEL_ORDER.indexOf(slug);
  return PROMPT_MATRIX[promptNum - 1][colIdx];
}
