export type Domain =
  | 'emotionalSafety'
  | 'conflictBehavior'
  | 'controlAutonomy'
  | 'accountabilityRepair'
  | 'stressLoad';

export type AnswerOption =
  | 'never'
  | 'rarely'
  | 'sometimes'
  | 'often'
  | 'almostAlways'
  | 'skip';

export interface CheckInQuestion {
  id: string;
  domain: Domain;
  prompt: string;
  reverse?: boolean; // reverse-coded: higher agreement = lower risk
  helperText?: string;
}

export const DOMAIN_COPY: Record<Domain, { label: string; description: string }> = {
  emotionalSafety: {
    label: 'Emotional Safety',
    description: 'How steady, respected, and emotionally safe the relationship feels day-to-day.'
  },
  conflictBehavior: {
    label: 'Conflict Behavior',
    description: 'How conflict starts, escalates, and resolves.'
  },
  controlAutonomy: {
    label: 'Control & Autonomy',
    description: 'Boundaries, monitoring, and freedom to make decisions.'
  },
  accountabilityRepair: {
    label: 'Accountability & Repair',
    description: 'How well apologies, repair attempts, and follow-through happen after conflict.'
  },
  stressLoad: {
    label: 'Stress Load',
    description: 'How external stress spills into the relationship and conflict patterns.'
  }
};

export const ANSWER_SCALE: { value: AnswerOption; label: string }[] = [
  { value: 'never', label: 'Never' },
  { value: 'rarely', label: 'Rarely' },
  { value: 'sometimes', label: 'Sometimes' },
  { value: 'often', label: 'Often' },
  { value: 'almostAlways', label: 'Almost Always' }
];

// 22 questions (education-first, neutral language)
export const QUESTIONS: CheckInQuestion[] = [
  // Emotional Safety
  {
    id: 'es-1',
    domain: 'emotionalSafety',
    prompt: 'I feel safe sharing how I feel without it being used against me later.',
    reverse: true
  },
  {
    id: 'es-2',
    domain: 'emotionalSafety',
    prompt: 'When I set a boundary, it is respected without punishment or ridicule.',
    reverse: true
  },
  {
    id: 'es-3',
    domain: 'emotionalSafety',
    prompt: 'I brace myself before bringing up concerns because I expect a negative reaction.'
  },
  {
    id: 'es-4',
    domain: 'emotionalSafety',
    prompt: 'My partner checks in on my wellbeing and emotional state with care.',
    reverse: true
  },

  // Conflict Behavior
  {
    id: 'cb-1',
    domain: 'conflictBehavior',
    prompt: 'Arguments escalate quickly (raised voices, insults, threats, intimidation).'
  },
  {
    id: 'cb-2',
    domain: 'conflictBehavior',
    prompt: 'Conflict often includes name-calling, mocking, or character attacks.'
  },
  {
    id: 'cb-3',
    domain: 'conflictBehavior',
    prompt: 'We pause or slow down conflict to de-escalate before continuing.',
    reverse: true
  },
  {
    id: 'cb-4',
    domain: 'conflictBehavior',
    prompt: 'Disagreements end with some resolution instead of lingering tension.',
    reverse: true
  },

  // Control & Autonomy
  {
    id: 'ca-1',
    domain: 'controlAutonomy',
    prompt: 'I feel pressured to share passwords, location, or account access.'
  },
  {
    id: 'ca-2',
    domain: 'controlAutonomy',
    prompt: 'I change what I wear, say, or do to avoid accusations or surveillance.'
  },
  {
    id: 'ca-3',
    domain: 'controlAutonomy',
    prompt: 'Decisions about money and major choices feel mutual and transparent.',
    reverse: true
  },
  {
    id: 'ca-4',
    domain: 'controlAutonomy',
    prompt: 'My partner restricts or questions my time with friends, family, or supports.'
  },

  // Accountability & Repair
  {
    id: 'ar-1',
    domain: 'accountabilityRepair',
    prompt: 'When harm happens, apologies are sincere and followed by behavior change.',
    reverse: true
  },
  {
    id: 'ar-2',
    domain: 'accountabilityRepair',
    prompt: 'Blame is shifted onto me when my partner is upset or has crossed a line.'
  },
  {
    id: 'ar-3',
    domain: 'accountabilityRepair',
    prompt: 'After conflict, we can repair: calm down, revisit the issue, and make a plan.',
    reverse: true
  },
  {
    id: 'ar-4',
    domain: 'accountabilityRepair',
    prompt: 'Promises to change are made but not followed through.'
  },

  // Stress Load
  {
    id: 'sl-1',
    domain: 'stressLoad',
    prompt: 'Stress from work, health, or finances spills into how we treat each other.'
  },
  {
    id: 'sl-2',
    domain: 'stressLoad',
    prompt: 'We have ways to lower stress (sleep, breaks, movement) and actually use them.',
    reverse: true
  },
  {
    id: 'sl-3',
    domain: 'stressLoad',
    prompt: 'During high stress, conflicts become more frequent or intense.'
  },
  {
    id: 'sl-4',
    domain: 'stressLoad',
    prompt: 'Outside pressures make it harder for us to listen or stay patient with each other.'
  },
  {
    id: 'sl-5',
    domain: 'stressLoad',
    prompt: 'We intentionally check in on each other when things are stressful.',
    reverse: true
  },

  // Extra cross-cutting
  {
    id: 'x-1',
    domain: 'emotionalSafety',
    prompt: 'I track my words to avoid being quoted later in a way that hurts me.'
  },
  {
    id: 'x-2',
    domain: 'controlAutonomy',
    prompt: 'I feel I can leave a conversation or room to cool down without it being blocked.',
    reverse: true
  }
];
