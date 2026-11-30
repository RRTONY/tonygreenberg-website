// The three example profiles (fictional personas) from the UIIA Manus app's client/src/pages/Personas.tsx
// (source export, 2026-12-01), moved out of the page into a data module, content unchanged. `color` is one
// of the app's signal colors (see palette.ts).
import type { SignalHex } from "@/lib/content/intimacy-assessment/palette";

export interface PersonaData {
  id: string;
  name: string;
  age: number;
  title: string;
  color: SignalHex;
  tagline: string;
  scores: { attachment: number; communication: number; sexual: number; values: number; emotionalIntelligence: number };
  attachment: { type: string; description: string };
  communication: { type: string; description: string };
  erotic: { type: string; description: string };
  sexual: { frequency: string; initiation: string; shame: string; trigger: string };
  values: { structure: string; priorities: string[]; spiritual: string };
  ei: { type: string; description: string };
  thriveWith: string[];
  redFlags: string[];
  growthEdges: { title: string; practice: string; description: string }[];
}

export const personas: PersonaData[] = [
  {
    id: 'sarah',
    name: 'Sarah Chen',
    age: 34,
    title: 'Marketing Director',
    color: '#00F0FF',
    tagline: 'Anxious-Preoccupied, Monogamous, High Libido, Connection-Based',
    scores: { attachment: 40, communication: 45, sexual: 35, values: 70, emotionalIntelligence: 60 },
    attachment: {
      type: 'Anxious-Preoccupied',
      description: 'Sarah experienced inconsistent emotional availability in early relationships, leading to hypervigilance about connection. She\'s deeply relational but fears abandonment, which creates pursuing behaviors and emotional intensity when she senses distance.',
    },
    communication: {
      type: 'High-Intensity Pursuer',
      description: 'During conflict, Sarah wants immediate resolution and emotional processing. She feels anxiety when there\'s unresolved tension. Her emotional expressiveness is a strength, but can overwhelm partners who need processing time.',
    },
    erotic: {
      type: 'Connection-Based Sexual Expression',
      description: 'Sarah\'s sexuality is deeply tied to emotional intimacy. She needs to feel safe, seen, and cherished to fully open sexually. Her erotic interests center on relational connection — depth, sensation, and devotion.',
    },
    sexual: {
      frequency: '4-7x per week (high)',
      initiation: 'Responsive to feeling desired',
      shame: 'High shame (3/10)',
      trigger: 'Emotional safety and verbal affirmation',
    },
    values: {
      structure: 'Monogamous commitment',
      priorities: ['Deep partnership/family/legacy', 'Career/purpose advancement', 'Personal growth/creativity'],
      spiritual: 'Very important (8/10)',
    },
    ei: {
      type: 'High awareness, moderate regulation',
      description: 'Sarah is excellent at identifying emotions immediately, both hers and others\'. Challenge: She can become emotionally flooded and may need to develop self-soothing skills independent of partner reassurance.',
    },
    thriveWith: [
      'Partners with secure attachment who provide consistency',
      'Those comfortable with emotional intensity and frequent communication',
      'Partners who match her connection-based desire style',
      'People who share her priority on deep partnership',
    ],
    redFlags: [
      'Partners who seem "mysterious" or hard to read (anxious-avoidant trap)',
      'Love-bombing followed by withdrawal',
      'Partners who need "space" without clear timelines',
    ],
    growthEdges: [
      {
        title: 'Develop Self-Soothing',
        practice: 'The 20-Minute Rule',
        description: 'When you feel the urge to text/call for reassurance, set a timer for 20 minutes. Name the feeling, validate yourself, and self-soothe with deep breathing.',
      },
      {
        title: 'Expand Erotic Range',
        practice: 'Solo Sexual Exploration',
        description: 'Scheduled self-pleasure twice a week with no outcome focus. Experiment with fantasies outside your comfort zone.',
      },
      {
        title: 'Regulate Before Engaging',
        practice: '"Speak from the Scar, Not the Wound"',
        description: 'When activated in conflict, pause and check: "Am I in my wise adult self or my wounded child?" If wounded, say: "I need 10 minutes to regulate."',
      },
    ],
  },
  {
    id: 'marcus',
    name: 'Marcus Taylor',
    age: 41,
    title: 'Software Architect',
    color: '#8B5CF6',
    tagline: 'Dismissive-Avoidant, Exploring Non-Monogamy, Adventure-Seeking',
    scores: { attachment: 30, communication: 35, sexual: 75, values: 55, emotionalIntelligence: 45 },
    attachment: {
      type: 'Dismissive-Avoidant',
      description: 'Marcus learned early that emotional needs were burdensome or wouldn\'t be met, so he developed strong self-reliance. He values autonomy highly and can feel suffocated by emotional intensity or demands for closeness.',
    },
    communication: {
      type: 'Low-Intensity Withdrawer',
      description: 'Marcus prefers processing internally before engaging in emotional conversations. Conflict feels uncomfortable, and he tends to intellectualize or create distance when things get heated.',
    },
    erotic: {
      type: 'Adventure-Seeking, Autonomy-Preserved Sexuality',
      description: 'Marcus\'s sexuality is exploratory and less tied to emotional intimacy. He\'s drawn to novelty, intensity, and experiences that feel liberating rather than binding.',
    },
    sexual: {
      frequency: '1-3x per week (moderate)',
      initiation: 'Spontaneous, novelty-driven',
      shame: 'Low shame (8/10) — sexually liberated',
      trigger: 'Playfulness, adventure, freedom from expectation',
    },
    values: {
      structure: 'Exploring non-monogamy',
      priorities: ['Personal growth/creativity', 'Adventure/experiences/freedom', 'Career/purpose advancement'],
      spiritual: 'Moderate importance (5/10)',
    },
    ei: {
      type: 'Cognitive strength, emotional access challenge',
      description: 'Marcus is highly analytical and can understand emotions intellectually, but accessing and expressing vulnerable feelings is difficult. He may dismiss or minimize emotional experiences.',
    },
    thriveWith: [
      'Securely attached partners with strong sense of self',
      'Those comfortable with independence',
      'Partners matching his sexual adventurousness',
      'People who prioritize personal growth and experiences',
    ],
    redFlags: [
      'Partners who want to "save" or "open you up" emotionally',
      'Situations where autonomy is framed as commitment-phobia',
      'Partners who escalate emotion to get attention',
    ],
    growthEdges: [
      {
        title: 'Expand Emotional Range',
        practice: 'The Feelings Check-In',
        description: '3x per week, set a 5-minute timer: "Right now I\'m feeling _______", "In my body, this feels like _______", "What I might need is _______".',
      },
      {
        title: 'Honor Your Desire Pattern',
        practice: 'Desire Mapping',
        description: 'Create two lists: Accelerators (what reliably turns you on) and Brakes (what kills desire). Share with partners.',
      },
      {
        title: 'Build Vulnerability Capacity',
        practice: 'One Vulnerable Share Per Week',
        description: 'With a trusted person, share one fear, insecurity, or tender feeling. Notice the urge to minimize — resist it.',
      },
    ],
  },
  {
    id: 'jordan',
    name: 'Jordan Rivera',
    age: 29,
    title: 'Nonprofit Director',
    color: '#22D3A8',
    tagline: 'Secure, Monogamish, Responsive Desire, Balanced',
    scores: { attachment: 80, communication: 75, sexual: 65, values: 85, emotionalIntelligence: 90 },
    attachment: {
      type: 'Secure',
      description: 'Jordan experienced consistent emotional availability growing up and has done significant healing work. They can both seek connection AND tolerate space. They trust others generally and don\'t catastrophize disconnection.',
    },
    communication: {
      type: 'Balanced Engager',
      description: 'Jordan wants to address issues but can do so calmly. They\'re comfortable with emotional expression without becoming flooded. They can hold space for others\' emotions while maintaining their center.',
    },
    erotic: {
      type: 'Context-Responsive Sexual Expression',
      description: 'Jordan\'s sexuality is flexible — they can access both deep emotional intimacy and primal intensity. Their responsive desire means they need the right conditions but can be highly sexual when present.',
    },
    sexual: {
      frequency: 'Variable (responsive desire pattern)',
      initiation: 'Contextual — needs relational + physical alignment',
      shame: 'Moderate-low (7/10) — mostly liberated',
      trigger: 'Trust in boundaries, feeling safe to explore',
    },
    values: {
      structure: 'Monogamish (primary + negotiated openness)',
      priorities: ['Deep partnership/family/legacy', 'Personal growth/creativity', 'Career/purpose advancement'],
      spiritual: 'Important (7/10)',
    },
    ei: {
      type: 'High across awareness and regulation',
      description: 'Jordan can identify emotions accurately and respond appropriately without becoming overwhelmed or dismissive. They\'ve developed differentiation — the ability to be close without losing themselves.',
    },
    thriveWith: [
      'Partners who are also secure or working toward earned security',
      'Those who communicate directly without high drama',
      'Partners who share their responsive desire pattern',
      'People who value both growth AND partnership',
    ],
    redFlags: [
      'Partners who seem too good to be true early (love-bombing)',
      'Situations where you\'re always the "therapist"',
      'Partners who admire your security but don\'t do their own work',
    ],
    growthEdges: [
      {
        title: 'Share Your Imperfect Parts',
        practice: 'Imperfect Vulnerability',
        description: 'Once a week, share something messy, unresolved, or potentially disappointing with a trusted person. Notice the urge to polish it — resist.',
      },
      {
        title: 'Honor Your Desire Pattern',
        practice: 'Desire Mapping',
        description: 'Create two lists: Accelerators and Brakes. Share with partners: "My sexuality works best when..."',
      },
      {
        title: 'Regulate Before Engaging',
        practice: '"Speak from the Scar, Not the Wound"',
        description: 'Even with secure attachment, practice checking in: "Am I in my wise adult self or my wounded child?"',
      },
    ],
  },
];

/** The persona with this id (the /personas/[id] route), or undefined. */
export function getPersona(id: string) {
  return personas.find((p) => p.id === id);
}

/** "Sarah Chen" -> "SC", the avatar initials the app showed. */
export function personaInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("");
}
