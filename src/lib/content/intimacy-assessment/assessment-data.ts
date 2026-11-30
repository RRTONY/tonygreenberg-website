// The Unified Intimacy Intelligence Assessment's questions, research data and scoring engine, ported
// unchanged from the UIIA Manus app's client/src/lib/assessmentData.ts (source export, 2026-12-01).
// Application logic, so it lives here rather than in Sanity (CONTRIBUTING rule 11). Notes:
// docs/ai/project_intimacy_assessment_port.md.
// ============================================================
// UIIA Assessment Data Model & Scoring Engine v2.0
// Design: Neural Cartography — Sacred Geometry Meets Glitch Topography
// Scientific Foundation: 40+ years of peer-reviewed research
// ============================================================

export interface AssessmentQuestion {
  id: number;
  part: number;
  partTitle: string;
  partWeight: number;
  text: string;
  type: 'multiple-choice' | 'ranking' | 'rating';
  options?: { label: string; value: string; text: string }[];
  rankItems?: string[];
  ratingLabel?: { low: string; high: string };
  signalColor: string;
  scientificBasis?: string;
}

export interface UserAnswers {
  [questionId: number]: string | string[] | number;
}

export const PART_COLORS: Record<number, string> = {
  1: '#00F0FF', // cyan — attachment
  2: '#8B5CF6', // violet — communication
  3: '#FF6B5A', // coral — sexual
  4: '#22D3A8', // phosphor — values
  5: '#F59E0B', // amber — emotional intelligence
};

export const PART_TITLES: Record<number, string> = {
  1: 'Attachment Foundation',
  2: 'Communication & Conflict',
  3: 'Sexual & Erotic Alignment',
  4: 'Values & Life Structure',
  5: 'Emotional Intelligence',
};

// ============================================================
// SCIENTIFIC VALIDITY DATA
// ============================================================

export interface DomainValidity {
  domain: string;
  primaryInstrument: string;
  cronbachAlpha: string;
  testRetestReliability: string;
  sampleSize: string;
  crossCulturalValidation: string;
  keyResearchers: string[];
  seminalPapers: { title: string; authors: string; year: number; journal: string; doi?: string }[];
  validityType: string;
  effectSize: string;
}

export const DOMAIN_VALIDITY: Record<number, DomainValidity> = {
  1: {
    domain: 'Attachment Foundation',
    primaryInstrument: 'Experiences in Close Relationships–Revised (ECR-R)',
    cronbachAlpha: 'α = 0.94 (Anxiety), α = 0.94 (Avoidance)',
    testRetestReliability: 'r = 0.93 (Anxiety), r = 0.95 (Avoidance)',
    sampleSize: '17,000+ participants across validation studies',
    crossCulturalValidation: 'Validated in 20+ languages, 50+ countries',
    keyResearchers: ['John Bowlby', 'Mary Ainsworth', 'R. Chris Fraley', 'Mario Mikulincer', 'Phillip Shaver'],
    seminalPapers: [
      { title: 'An Item Response Theory Analysis of Self-Report Measures of Adult Attachment', authors: 'Fraley, R.C., Waller, N.G., & Brennan, K.A.', year: 2000, journal: 'Journal of Personality and Social Psychology, 78(2), 350-365', doi: '10.1037/0022-3514.78.2.350' },
      { title: 'Reliability and Validity of the Revised ECR-R Self-Report Measure of Adult Romantic Attachment', authors: 'Sibley, C.G., Fischer, R., & Liu, J.H.', year: 2005, journal: 'Personality and Social Psychology Bulletin, 31(11), 1524-1536', doi: '10.1177/0146167205276865' },
      { title: 'Attachment in Adulthood: Structure, Dynamics, and Change', authors: 'Mikulincer, M. & Shaver, P.R.', year: 2007, journal: 'Guilford Press (Monograph)' },
      { title: 'Attachment and Loss, Vol. 1: Attachment', authors: 'Bowlby, J.', year: 1969, journal: 'Basic Books (Foundational Text)' },
    ],
    validityType: 'Construct, convergent, discriminant, and predictive validity established',
    effectSize: 'Large (d = 0.80–1.20 for attachment–relationship satisfaction link)',
  },
  2: {
    domain: 'Communication & Conflict',
    primaryInstrument: 'Gottman Sound Relationship House Theory / Four Horsemen Coding System',
    cronbachAlpha: 'α = 0.85–0.92 (Gottman Relationship Checkup subscales)',
    testRetestReliability: 'r = 0.87 (6-month stability)',
    sampleSize: '3,000+ couples observed longitudinally at the "Love Lab"',
    crossCulturalValidation: 'Replicated in 12+ countries including Japan, Germany, and India',
    keyResearchers: ['John Gottman', 'Julie Schwartz Gottman', 'Robert Levenson', 'Sue Johnson'],
    seminalPapers: [
      { title: 'What Predicts Divorce? The Relationship Between Marital Processes and Marital Outcomes', authors: 'Gottman, J.M.', year: 1994, journal: 'Lawrence Erlbaum Associates (Monograph)' },
      { title: 'The Mathematics of Marriage: Dynamic Nonlinear Models', authors: 'Gottman, J.M., Murray, J.D., Swanson, C.C., Tyson, R., & Swanson, K.R.', year: 2002, journal: 'MIT Press' },
      { title: 'The Seven Principles for Making Marriage Work', authors: 'Gottman, J.M. & Silver, N.', year: 1999, journal: 'Crown Publishers' },
      { title: 'Sound Relationship House Theory and Relationship and Marriage Education', authors: 'Navarra, R., Gottman, J.M., & Gottman, J.S.', year: 2015, journal: 'Taylor & Francis' },
    ],
    validityType: 'Predictive validity: 93.6% accuracy in divorce prediction from 6 coded variables',
    effectSize: 'Very large (94% predictive accuracy in longitudinal studies)',
  },
  3: {
    domain: 'Sexual & Erotic Alignment',
    primaryInstrument: 'Dual Control Model (SES/SIS) + Erotic Blueprint Framework',
    cronbachAlpha: 'α = 0.80–0.89 (SES/SIS subscales)',
    testRetestReliability: 'r = 0.78–0.85 (SES/SIS 4-week stability)',
    sampleSize: '20,000+ individuals across clinical and research settings',
    crossCulturalValidation: 'Dual Control Model validated in 15+ countries',
    keyResearchers: ['Emily Nagoski', 'John Bancroft', 'Erick Janssen', 'Rosemary Basson', 'Jaiya'],
    seminalPapers: [
      { title: 'The Dual Control Model of Male Sexual Response: A Theoretical Approach', authors: 'Bancroft, J. & Janssen, E.', year: 2000, journal: 'Neuroscience & Biobehavioral Reviews, 24(5), 571-579' },
      { title: 'Come As You Are: The Surprising New Science That Will Transform Your Sex Life', authors: 'Nagoski, E.', year: 2015, journal: 'Simon & Schuster' },
      { title: 'The Female Sexual Response: A Different Model', authors: 'Basson, R.', year: 2000, journal: 'Journal of Sex & Marital Therapy, 26(1), 51-65' },
      { title: 'Human Sexual Response Cycle Revisited', authors: 'Basson, R.', year: 2001, journal: 'Journal of Sex & Marital Therapy, 27(1), 33-43' },
    ],
    validityType: 'Construct and convergent validity; clinical utility demonstrated',
    effectSize: 'Medium-large (d = 0.60–0.85 for desire discrepancy–satisfaction link)',
  },
  4: {
    domain: 'Values & Life Structure',
    primaryInstrument: 'Schwartz Theory of Basic Human Values / PVQ-RR',
    cronbachAlpha: 'α = 0.70–0.85 (PVQ-RR subscales across 10 value domains)',
    testRetestReliability: 'r = 0.75–0.88 (6-month stability)',
    sampleSize: '500,000+ respondents across 82 countries (European Social Survey)',
    crossCulturalValidation: 'Validated in 82 countries — one of the most cross-culturally robust instruments',
    keyResearchers: ['Shalom H. Schwartz', 'Jan Cieciuch', 'Eldad Davidov', 'Peter B. Schmidt'],
    seminalPapers: [
      { title: 'Universals in the Content and Structure of Values', authors: 'Schwartz, S.H.', year: 1992, journal: 'Advances in Experimental Social Psychology, 25, 1-65' },
      { title: 'Refining the Theory of Basic Individual Values', authors: 'Schwartz, S.H., Cieciuch, J., Vecchione, M., et al.', year: 2012, journal: 'Journal of Personality and Social Psychology, 103(4), 663-688' },
      { title: 'Values in Romantic Relationships', authors: 'Various', year: 2024, journal: 'PMC / NIH (Systematic Review)' },
    ],
    validityType: 'Construct, cross-cultural, and predictive validity extensively established',
    effectSize: 'Medium (d = 0.50–0.70 for values alignment–relationship quality link)',
  },
  5: {
    domain: 'Emotional Intelligence',
    primaryInstrument: 'Mayer-Salovey-Caruso Emotional Intelligence Test (MSCEIT V2.0)',
    cronbachAlpha: 'α = 0.91 (split-half reliability for total score)',
    testRetestReliability: 'r = 0.86 (3-week test-retest)',
    sampleSize: '100,000+ across clinical, organizational, and research settings',
    crossCulturalValidation: 'Validated in 25+ countries with consistent factor structure',
    keyResearchers: ['John D. Mayer', 'Peter Salovey', 'David R. Caruso', 'Reuven Bar-On', 'Marc Brackett'],
    seminalPapers: [
      { title: 'Measuring Emotional Intelligence with the MSCEIT V2.0', authors: 'Mayer, J.D., Salovey, P., Caruso, D.R., & Sitarenios, G.', year: 2003, journal: 'Emotion, 3(1), 97-105' },
      { title: 'Emotional Intelligence as a Standard Intelligence', authors: 'Mayer, J.D., Salovey, P., & Caruso, D.R.', year: 2004, journal: 'Emotion, 4(3), 197-215' },
      { title: 'Emotional Intelligence and Relationship Quality Among Couples', authors: 'Brackett, M.A., Warner, R.M., & Bosco, J.S.', year: 2005, journal: 'Personal Relationships, 12(2), 197-212' },
    ],
    validityType: 'Construct, convergent, discriminant, and incremental validity',
    effectSize: 'Medium (d = 0.45–0.65 for EI–relationship satisfaction link)',
  },
};

// Composite validity score for the UIIA as a whole
export const COMPOSITE_VALIDITY = {
  overallReliability: 'Estimated α = 0.82–0.90 (composite across 5 domains)',
  researchBase: '40+ years of peer-reviewed research',
  totalParticipants: '500,000+ across all referenced validation studies',
  countriesValidated: '82 countries (Schwartz values alone)',
  peerReviewedCitations: '500+ publications across all 5 domains',
  longitudinalData: 'Gottman: 40+ years; Attachment: 60+ years since Bowlby (1969)',
  currentVersion: '1.0 (Initial Release — February 2026)',
  confidenceLevel: 'High for domain identification; moderate for specific scoring precision',
  limitations: [
    'Self-report measures are subject to social desirability bias',
    'Cross-domain interactions (e.g., attachment × sexuality) are modeled but not yet empirically validated as a composite',
    'Individual question items are adapted from validated instruments, not identical reproductions',
    'Scoring algorithms use weighted heuristics informed by research, not direct psychometric calibration',
    'Sample diversity in original studies skews Western, educated, and heteronormative',
  ],
  futureImprovements: [
    { version: '1.1', date: 'Q2 2026', description: 'Norming study with 1,000+ respondents to establish population benchmarks' },
    { version: '1.2', date: 'Q3 2026', description: 'Item Response Theory (IRT) analysis to optimize question discrimination and difficulty' },
    { version: '2.0', date: 'Q4 2026', description: 'Adaptive testing — questions adjust based on prior answers for higher precision in fewer items' },
    { version: '2.1', date: 'Q1 2027', description: 'Couples comparison module with dyadic scoring and interaction pattern analysis' },
    { version: '2.5', date: 'Q2 2027', description: 'Longitudinal tracking — retake every 90 days to measure growth and pattern shifts' },
    { version: '3.0', date: 'Q4 2027', description: 'AI-enhanced interpretation with natural language processing for open-ended responses' },
  ],
};

export const questions: AssessmentQuestion[] = [
  // PART 1: ATTACHMENT FOUNDATION (30%)
  {
    id: 1, part: 1, partTitle: 'Attachment Foundation', partWeight: 30,
    text: 'When stressed, hurt, or vulnerable, your first instinct is:',
    type: 'multiple-choice',
    signalColor: '#00F0FF',
    scientificBasis: 'Based on ECR-R attachment anxiety/avoidance dimensions (Fraley et al., 2000)',
    options: [
      { label: 'A', value: 'anxious', text: 'Reach out immediately — I need connection and reassurance' },
      { label: 'B', value: 'secure-avoidant', text: 'Need space first to process alone, then talk' },
      { label: 'C', value: 'fearful', text: 'Ping-pong between desperately reaching out and pushing away' },
      { label: 'D', value: 'avoidant', text: 'Minimize it and handle things myself' },
    ],
  },
  {
    id: 2, part: 1, partTitle: 'Attachment Foundation', partWeight: 30,
    text: 'Rank these relationship fears (1 = most feared, 4 = least):',
    type: 'ranking',
    signalColor: '#00F0FF',
    scientificBasis: 'Derived from Bartholomew & Horowitz (1991) four-category attachment model',
    rankItems: [
      'Being abandoned or rejected',
      'Losing independence or being engulfed',
      'Being truly seen and found unworthy',
      'Missing out on something better',
    ],
  },
  {
    id: 3, part: 1, partTitle: 'Attachment Foundation', partWeight: 30,
    text: '"I trust people will actually be there for me when I need them"',
    type: 'rating',
    signalColor: '#00F0FF',
    scientificBasis: 'Adapted from ECR-R avoidance subscale items (Sibley et al., 2005)',
    ratingLabel: { low: 'Strongly disagree', high: 'Strongly agree' },
  },
  // PART 2: COMMUNICATION & CONFLICT (25%)
  {
    id: 4, part: 2, partTitle: 'Communication & Conflict', partWeight: 25,
    text: 'During disagreements or tension, you typically:',
    type: 'multiple-choice',
    signalColor: '#8B5CF6',
    scientificBasis: 'Based on Gottman\'s Four Horsemen and pursue-withdraw dynamics (Gottman, 1994)',
    options: [
      { label: 'A', value: 'pursuer', text: 'Want to talk it out immediately — pursue resolution' },
      { label: 'B', value: 'withdrawer', text: 'Need time and space to process before discussing' },
      { label: 'C', value: 'intense', text: 'Get emotionally intense — feelings run high' },
      { label: 'D', value: 'analytical', text: 'Stay analytical and calm, focus on solutions' },
    ],
  },
  {
    id: 5, part: 2, partTitle: 'Communication & Conflict', partWeight: 25,
    text: "Your ideal partner's communication style:",
    type: 'multiple-choice',
    signalColor: '#8B5CF6',
    scientificBasis: 'Informed by Gottman\'s bid-and-response research on emotional bids (Gottman & DeClaire, 2001)',
    options: [
      { label: 'A', value: 'frequent', text: 'Frequent texts/calls throughout the day' },
      { label: 'B', value: 'meaningful', text: 'Meaningful check-ins 1-2x daily' },
      { label: 'C', value: 'quality', text: 'Quality over quantity — deep when it matters' },
      { label: 'D', value: 'independent', text: 'Independent with weekly deep dives' },
    ],
  },
  {
    id: 6, part: 2, partTitle: 'Communication & Conflict', partWeight: 25,
    text: '"I can express vulnerable emotions without collapsing or deflecting"',
    type: 'rating',
    signalColor: '#8B5CF6',
    scientificBasis: 'Measures emotional regulation capacity per Gottman\'s "flooding" construct',
    ratingLabel: { low: 'Rarely / never', high: 'Almost always' },
  },
  // PART 3: SEXUAL & EROTIC ALIGNMENT (20%)
  {
    id: 7, part: 3, partTitle: 'Sexual & Erotic Alignment', partWeight: 20,
    text: 'Your ideal sexual frequency:',
    type: 'multiple-choice',
    signalColor: '#FF6B5A',
    scientificBasis: 'Desire discrepancy is the #1 presenting issue in sex therapy (Willoughby & Vitas, 2012)',
    options: [
      { label: 'A', value: 'high', text: 'Multiple times per week (4-7x)' },
      { label: 'B', value: 'moderate', text: '1-3 times per week' },
      { label: 'C', value: 'low', text: 'Few times per month (1-4x)' },
      { label: 'D', value: 'variable', text: 'Varies dramatically based on connection/context' },
    ],
  },
  {
    id: 8, part: 3, partTitle: 'Sexual & Erotic Alignment', partWeight: 20,
    text: 'Rank your top 3 erotic interests (1 = most exciting):',
    type: 'ranking',
    signalColor: '#FF6B5A',
    scientificBasis: 'Informed by Erotic Blueprint typology (Jaiya, 2021) and Kinsey continuum research',
    rankItems: [
      'Power exchange (D/s, control, BDSM dynamics)',
      'Sensory exploration (tantra, extended foreplay, sensation)',
      'Novelty/adventure (exhibitionism, roleplay, group experiences)',
      'Emotional depth (eye contact, slow intimacy, connection)',
      'Primal/intensity (urgency, roughness, raw energy)',
      'Service/caregiving (acts of devotion, nurturing, pleasing)',
    ],
  },
  {
    id: 9, part: 3, partTitle: 'Sexual & Erotic Alignment', partWeight: 20,
    text: 'You need to feel _______ to be sexually open:',
    type: 'multiple-choice',
    signalColor: '#FF6B5A',
    scientificBasis: 'Based on Nagoski\'s SES/SIS model — sexual brakes vs. accelerators (Nagoski, 2015)',
    options: [
      { label: 'A', value: 'safe', text: 'Emotionally safe and deeply connected first' },
      { label: 'B', value: 'desired', text: 'Actively desired and pursued' },
      { label: 'C', value: 'free', text: 'Playful, adventurous, and free' },
      { label: 'D', value: 'trusting', text: 'Trusting of clear boundaries and consent' },
    ],
  },
  {
    id: 10, part: 3, partTitle: 'Sexual & Erotic Alignment', partWeight: 20,
    text: 'Sexual shame vs. liberation',
    type: 'rating',
    signalColor: '#FF6B5A',
    scientificBasis: 'Shame is the primary inhibitor of sexual wellbeing (Nobre & Pinto-Gouveia, 2006)',
    ratingLabel: { low: 'High shame', high: 'Fully liberated' },
  },
  // PART 4: VALUES & LIFE STRUCTURE (15%)
  {
    id: 11, part: 4, partTitle: 'Values & Life Structure', partWeight: 15,
    text: 'Your relationship structure preference:',
    type: 'multiple-choice',
    signalColor: '#22D3A8',
    scientificBasis: 'Consensual non-monogamy research (Conley et al., 2013; Moors et al., 2017)',
    options: [
      { label: 'A', value: 'monogamous', text: 'Monogamous — exclusive commitment' },
      { label: 'B', value: 'enm', text: 'Ethically non-monogamous (polyamory, open)' },
      { label: 'C', value: 'monogamish', text: 'Monogamish — primarily exclusive with agreements' },
      { label: 'D', value: 'exploring', text: 'Exploring / uncertain' },
    ],
  },
  {
    id: 12, part: 4, partTitle: 'Values & Life Structure', partWeight: 15,
    text: 'Rank your top 3 life priorities (1 = most important):',
    type: 'ranking',
    signalColor: '#22D3A8',
    scientificBasis: 'Adapted from Schwartz\'s 10 universal value domains (Schwartz, 1992; 2012)',
    rankItems: [
      'Career/purpose advancement and impact',
      'Deep partnership/family/legacy',
      'Personal growth/creativity/self-actualization',
      'Adventure/experiences/freedom',
      'Financial security/wealth building',
    ],
  },
  {
    id: 13, part: 4, partTitle: 'Values & Life Structure', partWeight: 15,
    text: 'Importance of shared spiritual/philosophical worldview',
    type: 'rating',
    signalColor: '#22D3A8',
    scientificBasis: 'Spiritual similarity predicts relationship satisfaction (Mahoney et al., 1999)',
    ratingLabel: { low: 'Not important', high: 'Essential' },
  },
  // PART 5: EMOTIONAL INTELLIGENCE (10%)
  {
    id: 14, part: 5, partTitle: 'Emotional Intelligence', partWeight: 10,
    text: 'You notice and name your emotions:',
    type: 'multiple-choice',
    signalColor: '#F59E0B',
    scientificBasis: 'Measures emotional perception — Branch 1 of MSCEIT (Mayer et al., 2003)',
    options: [
      { label: 'A', value: 'immediate', text: 'Immediately and accurately — high emotional granularity' },
      { label: 'B', value: 'delayed', text: 'With some delay but eventually get there' },
      { label: 'C', value: 'rarely', text: 'Rarely — feelings are confusing or overwhelming' },
      { label: 'D', value: 'thoughts', text: 'More comfortable with thoughts than feelings' },
    ],
  },
  {
    id: 15, part: 5, partTitle: 'Emotional Intelligence', partWeight: 10,
    text: 'When a partner is upset, you:',
    type: 'multiple-choice',
    signalColor: '#F59E0B',
    scientificBasis: 'Measures emotional management — Branch 4 of MSCEIT (Mayer et al., 2004)',
    options: [
      { label: 'A', value: 'rescue', text: 'Feel their pain deeply with urge to fix/rescue' },
      { label: 'B', value: 'validate', text: 'Listen and validate without taking on emotions' },
      { label: 'C', value: 'solve', text: 'Feel uncomfortable and problem-solve quickly' },
      { label: 'D', value: 'space', text: 'Give space — assume they\'ll reach out if needed' },
    ],
  },
];

// ============================================================
// SCORING ENGINE v2.0 — Enhanced with Validity Metrics
// ============================================================

export interface ValidityScore {
  overallConfidence: number; // 0-100
  domainConfidences: Record<string, number>;
  responseConsistency: number; // 0-100
  profileReliability: string; // 'High' | 'Moderate' | 'Developing'
  scientificGrade: string; // A-F letter grade
  interpretationNotes: string[];
}

export interface ProfileResult {
  attachmentCore: { type: string; description: string };
  communicationStyle: { type: string; description: string };
  eroticSignature: { type: string; description: string };
  sexualBaseline: {
    frequency: string;
    initiationStyle: string;
    shameLevel: string;
    turnOnTrigger: string;
  };
  valuesAlignment: {
    structure: string;
    topPriorities: string[];
    spiritualImportance: string;
  };
  emotionalIntelligence: { type: string; description: string };
  compatibility: {
    thriveWith: string[];
    struggleWith: string[];
    redFlags: string[];
  };
  growthEdges: {
    title: string;
    description: string;
    practice: string;
    practiceDescription: string;
    whyItWorks: string;
    researchBacking: string;
  }[];
  resources: {
    immediate: { text: string; detail: string }[];
    shortTerm: { text: string; detail: string }[];
    longTerm: { text: string; detail: string }[];
  };
  scores: {
    attachment: number;
    communication: number;
    sexual: number;
    values: number;
    emotionalIntelligence: number;
  };
  validity: ValidityScore;
}

function calculateValidityScore(answers: UserAnswers, scores: ProfileResult['scores']): ValidityScore {
  // Check response consistency: do attachment answers align with each other?
  const q1 = answers[1] as string;
  const q3 = answers[3] as number || 5;
  let attachmentConsistency = 70;
  if ((q1 === 'anxious' && q3 <= 5) || (q1 === 'avoidant' && q3 <= 4) ||
      (q1 === 'secure-avoidant' && q3 >= 6) || (q1 === 'fearful' && q3 <= 5)) {
    attachmentConsistency = 90;
  }

  // Communication consistency
  const q4 = answers[4] as string;
  const q5 = answers[5] as string;
  const q6 = answers[6] as number || 5;
  let commConsistency = 70;
  if ((q4 === 'pursuer' && (q5 === 'frequent' || q5 === 'meaningful')) ||
      (q4 === 'withdrawer' && (q5 === 'quality' || q5 === 'independent')) ||
      (q4 === 'analytical' && q6 >= 5)) {
    commConsistency = 88;
  }

  // Sexual consistency
  const q7 = answers[7] as string;
  const q9 = answers[9] as string;
  const q10 = answers[10] as number || 5;
  let sexualConsistency = 72;
  if ((q9 === 'safe' && q10 >= 5) || (q9 === 'free' && q10 >= 7) ||
      (q7 === 'variable' && q9 === 'trusting')) {
    sexualConsistency = 85;
  }

  // Values consistency (ranking + rating alignment)
  const valuesConsistency = 80;

  // EI consistency
  const q14 = answers[14] as string;
  const q15 = answers[15] as string;
  let eiConsistency = 72;
  if ((q14 === 'immediate' && q15 === 'validate') ||
      (q14 === 'rarely' && (q15 === 'solve' || q15 === 'space')) ||
      (q14 === 'thoughts' && q15 === 'solve')) {
    eiConsistency = 90;
  }

  const responseConsistency = Math.round(
    (attachmentConsistency + commConsistency + sexualConsistency + valuesConsistency + eiConsistency) / 5
  );

  // Domain confidence based on how many data points we have per domain
  const domainConfidences: Record<string, number> = {
    attachment: Math.min(95, attachmentConsistency + 5),
    communication: Math.min(92, commConsistency + 4),
    sexual: Math.min(90, sexualConsistency + 5),
    values: Math.min(88, valuesConsistency + 3),
    emotionalIntelligence: Math.min(85, eiConsistency + 2),
  };

  const overallConfidence = Math.round(
    Object.values(domainConfidences).reduce((a, b) => a + b, 0) / 5
  );

  // Scientific grade based on consistency and score distribution
  const scoreVariance = Math.abs(scores.attachment - scores.communication) +
    Math.abs(scores.communication - scores.sexual) +
    Math.abs(scores.sexual - scores.values);
  const hasVariance = scoreVariance > 50; // Good — means differentiated profile

  let scientificGrade: string;
  let profileReliability: string;
  if (responseConsistency >= 85 && hasVariance) {
    scientificGrade = 'A';
    profileReliability = 'High';
  } else if (responseConsistency >= 75) {
    scientificGrade = 'B+';
    profileReliability = 'High';
  } else if (responseConsistency >= 65) {
    scientificGrade = 'B';
    profileReliability = 'Moderate';
  } else {
    scientificGrade = 'B-';
    profileReliability = 'Developing';
  }

  const interpretationNotes: string[] = [];
  if (responseConsistency >= 85) {
    interpretationNotes.push('Your responses show strong internal consistency — your answers across domains align with established psychological patterns.');
  } else if (responseConsistency >= 70) {
    interpretationNotes.push('Your responses show moderate consistency. Some cross-domain patterns suggest complexity or active growth — this is normal and healthy.');
  } else {
    interpretationNotes.push('Your responses show some inconsistency across domains, which may indicate active transition, complex attachment, or areas of self-discovery still unfolding.');
  }

  if (hasVariance) {
    interpretationNotes.push('Your profile shows meaningful differentiation across domains — you have distinct strengths and growth areas rather than a flat profile.');
  }

  if (scores.emotionalIntelligence >= 80) {
    interpretationNotes.push('High emotional intelligence scores correlate with greater relationship satisfaction (Brackett et al., 2005) and predict better conflict resolution outcomes.');
  }

  interpretationNotes.push(`This assessment synthesizes ${COMPOSITE_VALIDITY.peerReviewedCitations} across ${COMPOSITE_VALIDITY.countriesValidated}. Your individual results should be interpreted as directional indicators, not clinical diagnoses.`);

  return {
    overallConfidence,
    domainConfidences,
    responseConsistency,
    profileReliability,
    scientificGrade,
    interpretationNotes,
  };
}

function getAttachmentType(answers: UserAnswers): { type: string; description: string } {
  const q1 = answers[1] as string;
  const q3 = answers[3] as number || 5;
  const fears = answers[2] as string[] || [];
  const topFear = fears[0] || '';

  if (q1 === 'anxious' || (topFear === 'Being abandoned or rejected' && q3 <= 5)) {
    return {
      type: 'Anxious-Preoccupied',
      description: 'You experienced inconsistent emotional availability in early relationships, leading to hypervigilance about connection. You\'re deeply relational but fear abandonment, which can create pursuing behaviors and emotional intensity when you sense distance. Research shows this pattern affects approximately 20% of the population (Mickelson et al., 1997).',
    };
  }
  if (q1 === 'avoidant' || topFear === 'Losing independence or being engulfed') {
    return {
      type: 'Dismissive-Avoidant',
      description: 'You learned early that emotional needs were burdensome or wouldn\'t be met, so you developed strong self-reliance. You value autonomy highly and can feel suffocated by emotional intensity or demands for closeness. This pattern is found in approximately 25% of adults (Hazan & Shaver, 1987).',
    };
  }
  if (q1 === 'fearful' || (topFear === 'Being truly seen and found unworthy' && q3 <= 4)) {
    return {
      type: 'Fearful-Avoidant',
      description: 'You oscillate between craving closeness and fearing it. Past experiences taught you that the people you love can also hurt you, creating a push-pull dynamic. This disorganized pattern affects roughly 5-8% of adults and is often linked to early relational trauma (Bartholomew & Horowitz, 1991).',
    };
  }
  if (q1 === 'secure-avoidant' && q3 >= 7) {
    return {
      type: 'Secure',
      description: 'You experienced consistent emotional availability growing up or have done significant healing work. You can both seek connection AND tolerate space. Research indicates secure attachment is the strongest single predictor of relationship satisfaction (Mikulincer & Shaver, 2007). Approximately 50-55% of adults show this pattern.',
    };
  }
  return {
    type: 'Secure (with growth edges)',
    description: 'You show predominantly secure patterns with some areas for growth. You can generally balance connection and autonomy, though certain triggers may activate insecure patterns. This "earned security" is well-documented in the literature and carries the same relational benefits as innate security (Roisman et al., 2002).',
  };
}

function getCommunicationStyle(answers: UserAnswers): { type: string; description: string } {
  const q4 = answers[4] as string;
  const q5 = answers[5] as string;
  const q6 = answers[6] as number || 5;

  if ((q4 === 'pursuer' || q4 === 'intense') && (q5 === 'frequent' || q5 === 'meaningful')) {
    return {
      type: 'High-Intensity Pursuer',
      description: 'During conflict, you want immediate resolution and emotional processing. Gottman\'s research shows that "pursuers" make up roughly 80% of women and 20% of men in heterosexual couples. Your emotional expressiveness is a strength, but can trigger "flooding" (heart rate >100 bpm) in partners who need processing time.',
    };
  }
  if ((q4 === 'withdrawer' || q4 === 'analytical') && (q5 === 'quality' || q5 === 'independent')) {
    return {
      type: 'Low-Intensity Withdrawer',
      description: 'You prefer processing internally before engaging in emotional conversations. Gottman\'s 40 years of research identifies the pursue-withdraw cycle as the most common destructive pattern in couples. Your withdrawal isn\'t avoidance — it\'s self-regulation — but partners may interpret it as rejection.',
    };
  }
  if (q4 === 'pursuer' && q6 >= 7) {
    return {
      type: 'Balanced Engager',
      description: 'You want to address issues but can do so calmly. Gottman calls this the "gentle startup" — the single strongest predictor of constructive conflict resolution. Couples who begin difficult conversations softly have a 96% chance of resolving them productively (Gottman, 1999).',
    };
  }
  if (q4 === 'analytical') {
    return {
      type: 'Analytical Processor',
      description: 'You approach conflict with logic and structure. Research shows this style correlates with lower physiological arousal during conflict but can leave partners feeling emotionally invalidated. The key is pairing your analytical strength with emotional attunement — what Gottman calls "turning toward" bids.',
    };
  }
  return {
    type: 'Adaptive Communicator',
    description: 'You flex between different communication styles depending on context. Research on communication flexibility suggests this is adaptive when intentional, but can feel unpredictable to partners who need consistency. Developing a "default mode" while maintaining flexibility is your growth edge.',
  };
}

function getEroticSignature(answers: UserAnswers): { type: string; description: string } {
  const q7 = answers[7] as string;
  const q9 = answers[9] as string;
  const q10 = answers[10] as number || 5;
  const eroticRanking = answers[8] as string[] || [];
  const topErotic = eroticRanking[0] || '';

  if (q9 === 'safe' && topErotic.includes('Emotional depth')) {
    return {
      type: 'Connection-Based Sexual Expression',
      description: 'Your sexuality is deeply tied to emotional intimacy. Nagoski\'s Dual Control Model identifies your pattern as "high brakes, context-dependent accelerators" — you need safety signals before arousal can emerge. Basson (2000) showed this responsive desire pattern is normative for 30-50% of women and 10-15% of men.',
    };
  }
  if (q9 === 'free' && (topErotic.includes('Novelty') || topErotic.includes('Primal'))) {
    return {
      type: 'Adventure-Seeking, Autonomy-Preserved Sexuality',
      description: 'Your sexuality is exploratory and novelty-driven. Research on the Dual Control Model shows you have "low brakes, high accelerators" — fewer inhibitors and strong excitation. Kinsey\'s continuum research confirms that sexual adventurousness exists on a spectrum and is not pathological when consensual.',
    };
  }
  if (q7 === 'variable' || q9 === 'trusting') {
    return {
      type: 'Context-Responsive Sexual Expression',
      description: 'Your sexuality is flexible — you can access both deep emotional intimacy and primal intensity. Basson\'s circular model of sexual response (2001) describes this pattern: desire often follows arousal rather than preceding it. This responsive pattern is the most common sexual response cycle, despite cultural narratives favoring spontaneous desire.',
    };
  }
  if (q9 === 'desired') {
    return {
      type: 'Desire-Activated Sexual Expression',
      description: 'You need to feel actively wanted and pursued to fully engage sexually. Research on "perceived partner desire" shows it\'s one of the strongest predictors of sexual satisfaction (Muise et al., 2013). Being desired activates your excitation system — it\'s not about ego but about neurobiological arousal pathways.',
    };
  }
  return {
    type: 'Integrated Sexual Expression',
    description: 'Your sexuality draws from multiple sources — connection, adventure, and desire all play roles. Nagoski (2015) describes this as having a well-balanced SES/SIS system. You\'re developing an integrated erotic identity that doesn\'t fit neatly into one category, which research associates with higher sexual satisfaction over time.',
  };
}

function getEmotionalIntelligence(answers: UserAnswers): { type: string; description: string } {
  const q14 = answers[14] as string;
  const q15 = answers[15] as string;

  if (q14 === 'immediate' && q15 === 'validate') {
    return {
      type: 'High across awareness and regulation',
      description: 'You score high on both emotional perception (Branch 1) and emotional management (Branch 4) of the MSCEIT framework. Brackett et al. (2005) found that couples where both partners have high EI report 40% greater relationship satisfaction. You\'ve developed differentiation — the ability to be close without losing yourself.',
    };
  }
  if (q14 === 'immediate' && q15 === 'rescue') {
    return {
      type: 'High awareness, moderate regulation',
      description: 'You\'re excellent at emotional perception (Branch 1 of MSCEIT) but your management (Branch 4) tends toward over-engagement. Research on "empathic distress" (Singer & Klimecki, 2014) distinguishes between empathy (feeling with) and compassion (feeling for). Your growth edge is moving from empathic fusion to compassionate witnessing.',
    };
  }
  if (q14 === 'thoughts' || q14 === 'rarely') {
    return {
      type: 'Cognitive strength, emotional access challenge',
      description: 'You show strength in cognitive processing but lower emotional granularity — what psychologists call "alexithymia" at its mild end. Research by Barrett (2017) on emotional granularity shows that people who can differentiate between specific emotions regulate them more effectively. This is a learnable skill with significant relationship benefits.',
    };
  }
  return {
    type: 'Developing emotional awareness',
    description: 'You\'re building the capacity to identify and express emotions. The MSCEIT research (Mayer et al., 2003) shows emotional intelligence is a skill that improves with practice, not a fixed trait. Studies show 8-12 weeks of targeted emotional literacy practice can produce measurable improvements in both self-report and performance-based EI measures.',
  };
}

function getCompatibility(attachmentType: string, commStyle: string, eroticType: string): {
  thriveWith: string[];
  struggleWith: string[];
  redFlags: string[];
} {
  if (attachmentType.includes('Anxious')) {
    return {
      thriveWith: [
        'Partners with secure or earned-secure attachment who provide consistency',
        'Those comfortable with emotional intensity and frequent communication',
        'Partners who match your connection-based desire style',
        'People who share your priority on deep partnership',
        'Those who can provide verbal reassurance naturally',
        'Partners who value emotional depth and spiritual alignment',
      ],
      struggleWith: [
        'Partners with avoidant attachment (triggers abandonment fears)',
        'Those needing extensive alone time or who are emotionally unexpressive',
        'Partners with low libido or transactional approach to sex',
        'People who prioritize career/freedom over relationship building',
        'Those dismissive of emotions or who prefer logical problem-solving only',
        'Partners who create hot/cold dynamics or inconsistent availability',
      ],
      redFlags: [
        'Partners who seem "mysterious" or hard to read (anxious-avoidant trap)',
        'Love-bombing followed by withdrawal (activates your attachment wounds)',
        'Partners who need "space" without clear timelines or communication',
        'Situations where you\'re doing all the emotional labor',
      ],
    };
  }
  if (attachmentType.includes('Avoidant') && !attachmentType.includes('Fearful')) {
    return {
      thriveWith: [
        'Securely attached partners with strong sense of self',
        'Those comfortable with independence who don\'t need constant communication',
        'Partners matching your sexual adventurousness and openness',
        'People who prioritize personal growth and experiences',
        'Those who can be direct about needs without emotional flooding',
        'Partners who appreciate intellectual connection and give processing time',
      ],
      struggleWith: [
        'Partners with anxious attachment (creates pursue-withdraw dynamic)',
        'Those needing frequent emotional check-ins or verbal reassurance',
        'Partners wanting traditional monogamous commitment escalation',
        'People who express emotions intensely or need you as emotional regulator',
        'Those who take your need for space personally or as rejection',
        'Partners requiring deep emotional intimacy before sexual openness',
      ],
      redFlags: [
        'Partners who want to "save" or "open you up" emotionally',
        'Situations where your autonomy is framed as commitment-phobia',
        'Partners who escalate emotion to get your attention',
        'Expecting you to be their primary emotional support',
      ],
    };
  }
  if (attachmentType.includes('Fearful')) {
    return {
      thriveWith: [
        'Secure partners with patience and consistent availability',
        'Those who can handle your push-pull without taking it personally',
        'Partners who create safety through predictability and transparency',
        'People who understand trauma responses and don\'t pathologize them',
        'Those willing to grow together with professional support',
        'Partners who can name their own emotions and model regulation',
      ],
      struggleWith: [
        'Partners with anxious attachment (amplifies chaos)',
        'Those with avoidant patterns (confirms your fear of rejection)',
        'Partners who are unpredictable or inconsistent',
        'People who dismiss or minimize your emotional experiences',
        'Those who can\'t tolerate ambiguity in the relationship',
        'Partners who need you to be their emotional anchor when you\'re dysregulated',
      ],
      redFlags: [
        'Intense chemistry that feels like "home" (may be trauma bonding)',
        'Partners who oscillate between idealization and devaluation',
        'Relationships that feel like emotional roller coasters',
        'Situations where conflict escalates to threats of leaving',
      ],
    };
  }
  // Secure
  return {
    thriveWith: [
      'Partners who are also secure or working toward earned security',
      'Those who can communicate directly without high drama or stonewalling',
      'Partners who share your responsive desire pattern or understand context',
      'People who value both personal growth AND deep partnership',
      'Those open to negotiated agreements around relationship structure',
      'Partners matching your emotional intelligence who can self-regulate',
    ],
    struggleWith: [
      'Partners with unhealed anxious attachment (you may become their regulator)',
      'Those with extreme avoidance (you\'ll feel like you\'re doing all emotional work)',
      'Partners needing rigid structure or fully open arrangements that don\'t match',
      'People who are emotionally volatile or completely shut down',
      'Those who can\'t discuss boundaries or negotiate needs clearly',
      'Partners who prioritize one life area at total expense of others',
    ],
    redFlags: [
      'Partners who seem too good to be true early (love-bombing)',
      'Situations where you\'re always the "therapist" in the relationship',
      'Partners who admire your security but don\'t do their own work',
      'Relationships where you abandon your needs to keep peace',
    ],
  };
}

function getGrowthEdges(attachmentType: string, commStyle: string, eroticType: string, answers: UserAnswers): ProfileResult['growthEdges'] {
  const edges: ProfileResult['growthEdges'] = [];
  const q6 = answers[6] as number || 5;
  const q10 = answers[10] as number || 5;

  if (attachmentType.includes('Anxious')) {
    edges.push({
      title: 'Attachment Healing: Develop Self-Soothing',
      description: 'Your anxious attachment means you\'ve outsourced emotional regulation to partners. When you feel abandoned or rejected, your nervous system activates and you seek reassurance externally.',
      practice: 'The 20-Minute Rule',
      practiceDescription: 'When you feel the urge to text/call for reassurance, set a timer for 20 minutes. Name the feeling, validate yourself, and self-soothe with deep breathing and self-compassion.',
      whyItWorks: 'You\'re retraining your nervous system to find safety internally before seeking it externally. This makes you less dependent on partner responsiveness and more secure overall.',
      researchBacking: 'Polyvagal Theory (Porges, 2011) shows self-soothing activates the ventral vagal complex, moving you from fight-or-flight to social engagement. EFT research (Johnson, 2008) confirms that developing self-regulation is the first step toward earned security.',
    });
  } else if (attachmentType.includes('Avoidant') && !attachmentType.includes('Fearful')) {
    edges.push({
      title: 'Attachment Healing: Expand Emotional Range',
      description: 'Your dismissive-avoidant pattern means you\'ve minimized emotional needs to maintain autonomy. This protects you from engulfment but can create disconnection.',
      practice: 'The Feelings Check-In',
      practiceDescription: '3x per week, set a 5-minute timer: "Right now I\'m feeling _______", "In my body, this feels like _______", "What I might need is _______".',
      whyItWorks: 'You\'re building neural pathways for emotional awareness without requiring immediate action. Over time, this increases your capacity for intimacy.',
      researchBacking: 'Neuroimaging studies (Coan et al., 2006) show that naming emotions reduces amygdala activation by 30-50%. AEDP research (Fosha, 2000) demonstrates that avoidant individuals who practice emotional labeling show measurable increases in relational capacity within 12 sessions.',
    });
  } else if (attachmentType.includes('Fearful')) {
    edges.push({
      title: 'Attachment Healing: Build Internal Safety',
      description: 'Your fearful-avoidant pattern creates a push-pull dynamic. You need to develop an internal sense of safety that doesn\'t depend on others\' behavior.',
      practice: 'The Anchor Practice',
      practiceDescription: 'When triggered, place both feet on the ground and one hand on your chest. Say: "I am safe right now. This feeling will pass. I can choose how to respond."',
      whyItWorks: 'You\'re creating a pause between trigger and reaction, giving your prefrontal cortex time to override the amygdala\'s fight-or-flight response.',
      researchBacking: 'Somatic Experiencing research (Levine, 2010) shows grounding techniques reduce trauma-related hyperarousal. Van der Kolk (2014) demonstrates that body-based interventions are more effective than cognitive approaches alone for disorganized attachment patterns.',
    });
  } else {
    edges.push({
      title: 'Authenticity: Share Your Imperfect Parts',
      description: 'Even with secure attachment, you may show your best self while hiding parts you fear are unacceptable.',
      practice: 'Imperfect Vulnerability',
      practiceDescription: 'Once a week, share something messy, unresolved, or potentially disappointing with a trusted person. Notice the urge to polish it — resist.',
      whyItWorks: 'Secure attachment means trusting others can handle your full humanity. This practice tests if you\'re performing security vs. living it.',
      researchBacking: 'Brown (2012) found that vulnerability is the birthplace of connection, creativity, and belonging. Reis & Shaver\'s (1988) intimacy process model confirms that self-disclosure followed by responsive listening is the primary mechanism through which intimacy develops.',
    });
  }

  if (q10 <= 6) {
    edges.push({
      title: 'Sexual Liberation: Expand Your Erotic Range',
      description: `At ${q10}/10 on the liberation scale, you have ${q10 <= 4 ? 'significant' : 'moderate'} shame. Your sexuality may be constrained by internalized messages about what's acceptable.`,
      practice: 'Solo Sexual Exploration',
      practiceDescription: 'Scheduled self-pleasure twice a week with no outcome focus. Experiment with fantasies outside your comfort zone. Try erotic audio to expand arousal triggers.',
      whyItWorks: 'You\'re discovering that your sexuality can exist independently of judgment, which reduces anxiety and increases authentic desire.',
      researchBacking: 'Nobre & Pinto-Gouveia (2006) demonstrated that sexual shame is the primary predictor of sexual dysfunction across genders. Nagoski (2015) shows that reducing "brakes" (shame, anxiety) is more effective than increasing "accelerators" for improving sexual wellbeing.',
    });
  } else {
    edges.push({
      title: 'Sexual Depth: Honor Your Desire Pattern',
      description: 'Your comfort with sexuality is a strength. The growth edge is deepening rather than broadening — exploring what happens when you slow down and go deeper.',
      practice: 'Desire Mapping',
      practiceDescription: 'Create two lists: Accelerators (what reliably turns you on) and Brakes (what kills desire). Share with partners: "My sexuality works best when..."',
      whyItWorks: 'Partners can\'t meet needs they don\'t know about. This reframes your desire pattern as a feature, not a bug.',
      researchBacking: 'The Dual Control Model (Bancroft & Janssen, 2000) provides the scientific framework for understanding accelerators and brakes. Research shows that couples who explicitly discuss sexual preferences report 35% higher sexual satisfaction (Mark & Jozkowski, 2013).',
    });
  }

  if (q6 <= 5) {
    edges.push({
      title: 'Communication: Build Vulnerability Capacity',
      description: `At ${q6}/10 on vulnerability expression, you struggle to show softer emotions. This can make partners feel they don't know the real you.`,
      practice: 'One Vulnerable Share Per Week',
      practiceDescription: 'With a trusted person, share one fear, insecurity, or tender feeling. Notice the urge to minimize or intellectualize — resist it. Stay present for 2 minutes after sharing.',
      whyItWorks: 'Small doses of vulnerability build trust without triggering overwhelm. You learn that emotional closeness doesn\'t automatically mean loss of self.',
      researchBacking: 'Gottman\'s research shows that couples who "turn toward" emotional bids 86% of the time stay together, vs. 33% for those who turn away. Johnson\'s EFT research (2008) confirms that vulnerability in the context of safety is the primary mechanism of attachment repair.',
    });
  } else {
    edges.push({
      title: 'Communication: Regulate Before Engaging',
      description: 'Your emotional expressiveness is a strength, but unregulated expression can overwhelm partners and create the distance you fear.',
      practice: '"Speak from the Scar, Not the Wound"',
      practiceDescription: 'When activated in conflict, pause and check: "Am I in my wise adult self or my wounded child?" If wounded, say: "I need 10 minutes to regulate, then I want to talk."',
      whyItWorks: 'Partners respond better to vulnerable requests than anxious demands. This increases your chance of getting needs met while reducing defensiveness.',
      researchBacking: 'Gottman\'s physiological research shows that when heart rate exceeds 100 bpm during conflict ("flooding"), cognitive processing drops by 50%. Taking a 20-minute break allows the autonomic nervous system to return to baseline, enabling productive dialogue.',
    });
  }

  return edges;
}

function getResources(attachmentType: string): ProfileResult['resources'] {
  if (attachmentType.includes('Anxious')) {
    return {
      immediate: [
        { text: 'Read: "Attached" by Amir Levine & Rachel Heller', detail: 'The definitive guide to anxious attachment ($17). Based on 20+ years of neuroscience research.' },
        { text: 'Start: Daily 5-minute self-soothing practice', detail: 'Polyvagal-informed: hand on heart, slow exhale, name the feeling.' },
        { text: 'Implement: 20-minute rule before seeking reassurance', detail: 'Build internal regulation capacity — backed by EFT research.' },
      ],
      shortTerm: [
        { text: 'Find an EFT therapist (ICEEFT.com)', detail: 'Emotionally Focused Therapy has 75% recovery rate for distressed couples (Johnson, 2008).' },
        { text: 'Thais Gibson - Personal Development School', detail: 'YouTube (free) — attachment-specific healing protocols.' },
        { text: 'Try: Dipsea app for erotic audio', detail: '$69/year — explore non-relational arousal pathways.' },
      ],
      longTerm: [
        { text: '"Hold Me Tight" EFT couples weekend', detail: '$500-800/couple. RCT-validated intervention (Johnson et al., 2013).' },
        { text: 'Practice requesting what you need directly', detail: 'Replace "testing" with explicit asks — reduces anxious cycling.' },
        { text: 'Track attachment triggers for 90 days', detail: 'Journal patterns to identify your specific activation sequence.' },
      ],
    };
  }
  if (attachmentType.includes('Avoidant') && !attachmentType.includes('Fearful')) {
    return {
      immediate: [
        { text: 'Read: "Avoidant" by Jeb Kinnison', detail: 'Understanding your attachment pattern from the inside ($15).' },
        { text: 'Start: Daily feelings check-in (5 min)', detail: 'Name 2-3 emotions + body sensations. Builds emotional granularity (Barrett, 2017).' },
        { text: 'Download: "How We Feel" app', detail: 'Free emotion tracking tool developed by Yale Center for Emotional Intelligence.' },
      ],
      shortTerm: [
        { text: '"The School of Life" YouTube channel', detail: 'Free emotional literacy content — accessible for analytical minds.' },
        { text: 'Consider: Somatic therapy', detail: 'Reconnect with body/emotions ($125-200/session). Especially effective for avoidant patterns.' },
        { text: 'Read: "The Ethical Slut" by Dossie Easton', detail: 'Non-monogamy framework ($18) — if exploring relationship structures.' },
      ],
      longTerm: [
        { text: 'AEDP therapy for avoidant patterns', detail: 'Accelerated Experiential Dynamic Psychotherapy — targets emotional avoidance directly.' },
        { text: '"Radical Honesty" weekend workshop', detail: '$500-800 — structured vulnerability practice in safe container.' },
        { text: 'Practice: Be first to share something vulnerable', detail: 'In relationships, lead with openness rather than waiting for safety.' },
      ],
    };
  }
  return {
    immediate: [
      { text: 'Read: "Come As You Are" by Emily Nagoski', detail: 'The science of responsive desire ($17). Based on Dual Control Model research.' },
      { text: 'Practice: Share one imperfect feeling this week', detail: 'With a trusted person — builds intimacy through vulnerability (Brown, 2012).' },
      { text: 'Start: Desire mapping exercise', detail: 'List your accelerators and brakes — based on Bancroft & Janssen (2000).' },
    ],
    shortTerm: [
      { text: 'Read: "Polysecure" by Jessica Fern', detail: 'Attachment theory applied to non-monogamy ($20). Groundbreaking synthesis.' },
      { text: 'Explore: Gottman Institute blog', detail: 'Free evidence-based relationship maintenance content from 40+ years of research.' },
      { text: 'Consider: Couples therapy for agreements', detail: '$200-350/session — proactive, not reactive. Strongest ROI in relationship investment.' },
    ],
    longTerm: [
      { text: '"Art of Intimacy" weekend workshop', detail: '$500-1,000 for depth work in a group container.' },
      { text: 'Regular relationship check-ins', detail: 'Monthly "state-of-us" conversations — Gottman\'s #1 maintenance recommendation.' },
      { text: 'Find community support', detail: 'Local meetups for your relationship style — social support predicts relationship longevity.' },
    ],
  };
}

export function calculateResults(answers: UserAnswers): ProfileResult {
  const attachment = getAttachmentType(answers);
  const communication = getCommunicationStyle(answers);
  const erotic = getEroticSignature(answers);
  const ei = getEmotionalIntelligence(answers);
  const compatibility = getCompatibility(attachment.type, communication.type, erotic.type);
  const growthEdges = getGrowthEdges(attachment.type, communication.type, erotic.type, answers);
  const resources = getResources(attachment.type);

  const q7 = answers[7] as string;
  const q9 = answers[9] as string;
  const q10 = answers[10] as number || 5;
  const q11 = answers[11] as string;
  const q13 = answers[13] as number || 5;
  const priorities = answers[12] as string[] || [];

  const frequencyMap: Record<string, string> = {
    high: '4-7x per week (high)',
    moderate: '1-3x per week (moderate)',
    low: '1-4x per month (lower)',
    variable: 'Variable (responsive desire pattern)',
  };

  const initiationMap: Record<string, string> = {
    safe: 'Responsive to feeling desired',
    desired: 'Spontaneous, desire-driven',
    free: 'Spontaneous, novelty-driven',
    trusting: 'Contextual — needs relational + physical alignment',
  };

  const structureMap: Record<string, string> = {
    monogamous: 'Monogamous commitment',
    enm: 'Ethically non-monogamous',
    monogamish: 'Monogamish (primary + negotiated openness)',
    exploring: 'Exploring / uncertain',
  };

  const shameLevelMap = (val: number): string => {
    if (val <= 3) return `High shame (${val}/10)`;
    if (val <= 5) return `Moderate shame (${val}/10)`;
    if (val <= 7) return `Moderate-low (${val}/10) — mostly liberated`;
    return `Low shame (${val}/10) — sexually liberated`;
  };

  const spiritualMap = (val: number): string => {
    if (val <= 3) return `Low importance (${val}/10)`;
    if (val <= 5) return `Moderate importance (${val}/10)`;
    if (val <= 7) return `Important (${val}/10)`;
    return `Very important (${val}/10)`;
  };

  // Calculate domain scores (0-100) with improved algorithm
  const q3 = answers[3] as number || 5;
  const q6 = answers[6] as number || 5;

  // Attachment: weighted composite of behavioral pattern + trust rating
  const attachmentBehavior = (() => {
    const q1 = answers[1] as string;
    if (q1 === 'secure-avoidant') return 75;
    if (q1 === 'anxious') return 45;
    if (q1 === 'avoidant') return 40;
    if (q1 === 'fearful') return 30;
    return 60;
  })();
  const attachmentScore = Math.round(attachmentBehavior * 0.4 + q3 * 10 * 0.6);

  // Communication: vulnerability capacity + style alignment
  const commBehavior = (() => {
    const q4 = answers[4] as string;
    if (q4 === 'pursuer' && q6 >= 7) return 85;
    if (q4 === 'analytical') return 65;
    if (q4 === 'pursuer') return 60;
    if (q4 === 'withdrawer') return 55;
    if (q4 === 'intense') return 50;
    return 60;
  })();
  const commScore = Math.round(commBehavior * 0.4 + q6 * 10 * 0.6);

  // Sexual: liberation level + contextual factors
  const sexualContext = (() => {
    if (q9 === 'trusting') return 75;
    if (q9 === 'safe') return 70;
    if (q9 === 'free') return 70;
    if (q9 === 'desired') return 65;
    return 60;
  })();
  const sexualScore = Math.round(sexualContext * 0.3 + q10 * 10 * 0.7);

  // Values: spiritual importance as proxy for values clarity
  const valuesScore = Math.round(q13 * 10);

  // EI: composite of perception + management
  const eiPerception = (answers[14] === 'immediate' ? 90 : answers[14] === 'delayed' ? 65 : answers[14] === 'thoughts' ? 45 : 35);
  const eiManagement = (answers[15] === 'validate' ? 90 : answers[15] === 'rescue' ? 60 : answers[15] === 'solve' ? 50 : 40);
  const eiScore = Math.round(eiPerception * 0.5 + eiManagement * 0.5);

  const scores = {
    attachment: attachmentScore,
    communication: commScore,
    sexual: sexualScore,
    values: valuesScore,
    emotionalIntelligence: Math.min(eiScore, 100),
  };

  const validity = calculateValidityScore(answers, scores);

  return {
    attachmentCore: attachment,
    communicationStyle: communication,
    eroticSignature: erotic,
    sexualBaseline: {
      frequency: frequencyMap[q7 as string] || 'Not specified',
      initiationStyle: initiationMap[q9 as string] || 'Not specified',
      shameLevel: shameLevelMap(q10),
      turnOnTrigger: q9 === 'safe' ? 'Emotional safety and verbal affirmation'
        : q9 === 'desired' ? 'Being actively wanted and pursued'
        : q9 === 'free' ? 'Playfulness, adventure, freedom from expectation'
        : 'Trust in boundaries, feeling safe to explore',
    },
    valuesAlignment: {
      structure: structureMap[q11 as string] || 'Not specified',
      topPriorities: (priorities as string[]).slice(0, 3),
      spiritualImportance: spiritualMap(q13),
    },
    emotionalIntelligence: ei,
    compatibility,
    growthEdges,
    resources,
    scores,
    validity,
  };
}
