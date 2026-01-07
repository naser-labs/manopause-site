# Manopause.help - Refined Site Structure & Documentation

**Date:** January 6, 2026  
**Version:** 2.0 (Hormones & Transitions Edition)

---

## Executive Summary

Manopause.help has been redesigned and expanded to center a multidisciplinary understanding of:

1. **Life-stage transitions** in men and women where hormonal changes interact with stress, emotional regulation, identity, and relationships
2. **Educational, non-clinical content** about hormones in women, men, and their shared effects
3. **Relationship safety guardrails** maintaining that hormones explain context but never excuse harm
4. **Calm, credible, trauma-informed UX** that feels grounded and safe

**Core Brand Redefinition:**
- "Manopause" = a life-stage and transition framework where hormonal changes (in men and women) interact with stress, emotional regulation, identity, and relationships
- Explicitly distinct from purely medical definitions (andropause, menopause) while remaining scientifically grounded
- Hormones explain functional effects on mood, stress tolerance, conflict escalation, and withdrawal—but never justify abuse

---

## New Content Architecture

### 1. HOMEPAGE (Redesigned)

**Path:** `src/pages/index.astro`

**Changes:**
- Updated hero with clearer "Manopause" brand definition
- New tagline: "Clarity, calm, and boundaries — without blame"
- Mission statement: Life-stage framework for hormonal transitions
- Three primary CTAs:
  1. "Explore Hormones & Transitions" (NEW)
  2. "Start a Check-In"
  3. "Get Help Now"

**New Section: Hormone Context**
- Explains why hormonal transitions matter in relationships
- Four context cards:
  1. Sleep Disruption
  2. Stress Intolerance
  3. Emotional Reactivity
  4. Important Distinction (hormones explain, don't excuse)

**Feature Updates:**
- Added "Hormones & Life Transitions" to features grid
- Updated feature descriptions to include hormone language
- Maintained all existing entry paths (For Men, For Women, For Children, For Families)

**SEO & Messaging:**
- Clear definition of "Manopause" as brand term
- Educational framing emphasizes non-clinical, educational nature
- Safety-first orientation with crisis resource availability

---

### 2. NEW PRIMARY SECTION: Hormones & Transitions

**Base Path:** `src/pages/learn/hormones-transitions/`

#### A. Index Page (`index.astro`)
**Purpose:** Hub page for all hormone-related educational content

**Content:**
- Clear introduction to hormonal transitions as life stages
- Core principle emphasized: "Hormones explain context. They do not excuse harm."
- Three-path navigation (Women, Men, Shared Effects)
- FAQ addressing:
  - Difference from medical information
  - Why "Manopause" vs. medical terminology
  - Can hormones cause abuse? (NO)
  - What if partner blames everything on hormones?
  - Can relationships improve with understanding?

**Key Features:**
- Trauma-informed tone
- Non-judgmental language
- Clear safety guardrails
- Links to expert resources (NAMS, Mayo Clinic, ACOG, AUA)

---

#### B. Women's Hormones (`women.astro`)
**Purpose:** Educational overview of women's hormonal transitions

**Sections:**
1. **Estrogen**
   - What it does
   - Effects on mood & behavior
   - When it changes (menstrual cycle, perimenopause, menopause)

2. **Progesterone**
   - Calming hormone function
   - Effects on anxiety, irritability, sleep
   - Premenstrual syndrome context

3. **Testosterone in Women**
   - Libido, energy, confidence
   - Ovulation peaks
   - Perimenopause decline

4. **Cortisol (Stress Hormone)**
   - Fight/flight activation
   - Anxiety and hypervigilance effects
   - Interaction with estrogen/progesterone decline

5. **Thyroid Hormones**
   - Metabolism, energy, mood effects
   - Higher prevalence in women
   - Testing recommendations

6. **The Menstrual Cycle: Four Phases**
   - Menstruation (Days 1-5)
   - Follicular phase (Days 5-13)
   - Ovulation (Days 13-15)
   - Luteal phase (Days 15-28)
   - Visual cards for each phase with typical experiences

7. **Perimenopause & Menopause**
   - Early, late, and post-menopause stages
   - Timeline of changes
   - Common experiences at each stage

8. **Relationship Impact**
   - Emotional reactivity & conflict
   - Reduced libido & sexual desire
   - Withdrawal & emotional shutdown
   - Sleep disruption cascades
   - Anxiety & hypervigilance

9. **Self-Care & Medical Support**
   - Medical evaluation pathways
   - HRT, SSRIs, other medications
   - Sleep & lifestyle interventions
   - Therapy & counseling

10. **Key Takeaways & Resources**

---

#### C. Men's Hormones (`men.astro`)
**Purpose:** Educational overview of men's hormonal transitions

**Sections:**
1. **Testosterone**
   - Primary male hormone effects
   - Mood, energy, sexual function, stress resilience
   - Age-related decline (~1% per year after 30)
   - Andropause context

2. **Estradiol (Estrogen in Men)**
   - Bone health, cognition, mood
   - Sexual function and cardiovascular health
   - Changes with age

3. **Cortisol**
   - Stress hormone interactions
   - Testosterone suppression cycle
   - Chronic stress impacts

4. **Thyroid Hormones**
   - Less common than in women, still significant
   - Energy, fatigue, mood effects

5. **Age-Related Hormonal Decline**
   - 30s-40s: Early decline
   - 50s-60s: Moderate decline (most noticeable)
   - 70s+: Variable decline
   - Lifestyle factors (exercise, sleep, stress) dramatically influence

6. **Relationship Impact**
   - Reduced stress tolerance & irritability
   - Sexual dysfunction & reduced libido
   - Fatigue & withdrawal
   - Emotional flatness vs. volatility
   - Identity shifts & loss

7. **Important: Testosterone & Accountability**
   - Key distinction: irritability ≠ abuse
   - Hormonal factors explain mood, not behavior
   - Understanding supports accountability, not escape
   - Safety always comes first

8. **Self-Care & Medical Support**
   - Medical evaluation (urologist, endocrinologist)
   - Testosterone Replacement Therapy (TRT)
   - SSRIs/SNRIs, PDE5 inhibitors
   - Thyroid testing
   - Lifestyle: exercise, sleep, nutrition, weight management

9. **Key Takeaways & Resources**

---

#### D. Shared Effects Across Genders (`shared-effects.astro`)
**Purpose:** Explore common psychological and relational impacts of hormonal transitions in both men and women

**Sections:**
1. **Introduction**
   - Different biology, similar functional effects
   - Shared ground for understanding

2. **Core Shared Effects**
   - Stress Intolerance & Reduced Emotional Bandwidth
   - Sleep Disruption & Cascading Effects
   - Emotional Reactivity & Conflict Escalation
   - Emotional Withdrawal & Disconnection
   - Cognitive Impairment & "Brain Fog"
   - Anxiety & Hypervigilance
   - Reduced Libido & Sexual Changes
   - Fatigue & Low Energy

3. **How These Transform Relationships**
   - Pattern 1: The Blame Cycle
   - Pattern 2: The Withdrawal Spiral
   - Pattern 3: The Caretaking Imbalance
   - Pattern 4: Mutual Misunderstanding

4. **Breaking Negative Patterns: A Framework**
   - Step 1: Recognize the pattern, not just behavior
   - Step 2: Get medical information
   - Step 3: Develop compassionate accountability
   - Step 4: Rebuild intimacy intentionally
   - Step 5: Create sustainable support systems

5. **When to Seek Professional Help**
   - When symptoms are severe
   - Relationship conflict escalating
   - Sexual dysfunction
   - One partner using symptoms as excuse for harm
   - Stuck patterns
   - Suicidal ideation

6. **Core Principles (Revisited)**
   - Biology ≠ Character
   - Shared understanding builds compassion
   - Accountability always matters
   - Safety comes first
   - Support strengthens relationships

7. **Moving Forward Together**
   - Closing reflection on responding to transitions

---

### 3. UPDATED: Learn Hub (`src/pages/learn/index.astro`)

**Changes:**
- Added Hormones & Transitions as FEATURED article card (full grid width)
- Placed first in article grid for prominence
- Updated article grid to include hormone section with all three subsections

**New Article Card:**
- Title: "Hormones & Transitions"
- Description: "Featured Section • Multiple articles"
- Links to `/learn/hormones-transitions` (hub page)

**CSS Updates:**
- `.article-card.featured` styling for prominence
- Full-width grid layout for featured card
- Visual distinction (border, gradient background)

---

### 4. NEW COMPONENT: HormoneContext

**Path:** `src/components/results/HormoneContext.astro`

**Purpose:** Assessment results enhancement providing hormonal context

**Features:**
- Non-diagnostic education
- Four sections:
  1. "What We Know" (4 key hormonal effects)
  2. "⚠️ Important Distinction" (hormones ≠ excuse)
  3. "What You Can Do" (medical evaluation, learning, lifestyle)
  4. Links to Hormones & Transitions section

**Integration Points:**
- Can be added to assessment results pages
- Optional based on severity level or user preferences
- Maintains safety-first framing
- Compassion + accountability balance

**Styling:**
- Distinct visual treatment (gradient background, left border)
- Clear typography hierarchy
- Mobile responsive
- Accessible color contrast

---

## Navigation & Information Architecture

### Main Site Paths

```
/
├── index.astro (REDESIGNED HOMEPAGE)
│   ├── Hero: Manopause Definition
│   ├── Hormone Context Section
│   ├── Entry Paths (For Men, Women, Children, Families)
│   └── Features Grid (including Hormones & Transitions)
│
├── /learn
│   ├── index.astro (Updated with Hormones & Transitions featured)
│   └── /hormones-transitions (NEW SECTION)
│       ├── index.astro (Hub page)
│       ├── women.astro (Women's hormones)
│       ├── men.astro (Men's hormones)
│       └── shared-effects.astro (Shared effects)
│
├── /learn/what-is-abuse
├── /learn/trauma-responses
├── /learn/patterns
├── /learn/stories
├── /for-men
├── /for-women
├── /for-children
├── /for-families
├── /assessment/[...paths]
├── /assessment/results
├── /tools
├── /get-help
└── [Legal pages: /terms, /privacy, /accessibility, /about]
```

---

## Content Principles & Tone

### Core Principles Throughout All New Content

1. **Educational, Not Diagnostic**
   - Explain how hormones work and common effects
   - Do NOT diagnose, prescribe, or provide medical advice
   - Always recommend professional consultation

2. **Hormone Explains Context, Never Excuses Harm**
   - Emotional intensity ≠ abuse
   - Irritability ≠ aggression
   - Understanding biology increases compassion AND accountability
   - Safety always comes first

3. **Gender-Inclusive but Specific**
   - Acknowledge biological differences (women experience menopause, men age-related androgen decline)
   - Recognize similar functional effects
   - Avoid essentializing; respect variation

4. **Trauma-Informed**
   - Non-alarmist language
   - Validation without pathologization
   - Recognize stress and sleep disruption as real factors
   - Compassionate framing

5. **Grounded in Evidence**
   - Reference reputable sources (CDC, NAMS, ACOG, AUA, AAFP, research studies)
   - Acknowledge individual variation
   - Avoid overgeneralization

6. **Accountability-Centered**
   - Accountability remains even with hormonal context
   - Support and boundaries go together
   - Therapy and behavior change are always possible

---

## UX/Design Principles Applied

- **Calm Color Palette:** Greens, soft neutrals, minimal red/alarm colors
- **Generous Spacing:** Breathing room, not cramped
- **Clear Typography:** Serif for headers, sans-serif for body
- **High Readability:** Line length ~60-70 characters, 1.6+ line height
- **Non-Alarmist Language:** Grounded, realistic, hopeful
- **Accessibility:** WCAG AA contrast, keyboard navigation, semantic HTML
- **Trust Signals:** Clear author credibility, citations, safety warnings

---

## New Links & Cross-References

### Homepage
- "Explore Hormones & Transitions" (PRIMARY CTA)
- Hormone context cards link to detailed sections

### Learn Hub
- Featured "Hormones & Transitions" card
- All three subsections linked

### Hormones & Transitions Hub
- Clear navigation between women, men, shared effects
- FAQ links to "why Manopause"
- Resources link to expert organizations

### Assessment Results (via HormoneContext component)
- Link to `/learn/hormones-transitions`
- Contextual information about hormonal factors
- Encouragement for medical consultation

---

## Implementation Checklist

### Completed ✓

- [x] Redesigned homepage with brand definition
- [x] Created Hormones & Transitions hub
- [x] Created Women's Hormones educational page
- [x] Created Men's Hormones educational page
- [x] Created Shared Effects page
- [x] Updated Learn hub with featured card
- [x] Created HormoneContext component for results
- [x] Updated site navigation messaging
- [x] Added hormone-related CTAs

### To Complete (Next Steps)

- [ ] Integrate HormoneContext component into assessment results pages
- [ ] Update assessment configuration to include hormone-related questions (optional)
- [ ] Update navigation.astro to include Hormones & Transitions link in main nav (if applicable)
- [ ] Test cross-linking and ensure all paths work
- [ ] Verify mobile responsiveness across new pages
- [ ] Run accessibility audit (Lighthouse, WAVE)
- [ ] Update SEO metadata for all new pages
- [ ] Create/update redirects for old hormone-related paths (if they existed)
- [ ] Deploy and monitor performance

---

## SEO & Discoverability

### Keywords Targeted

- "Manopause" (branded term for life-stage transitions)
- "Hormones and relationships"
- "Women's hormones and mood"
- "Men's hormones and aging"
- "Perimenopause and relationships"
- "Testosterone decline and relationships"
- "Hormonal transitions and relationship conflict"
- "Sleep disruption and emotional regulation"

### Meta Descriptions (New Pages)

| Page | Meta Description |
|------|------------------|
| Hormones & Transitions Hub | Understanding how hormonal changes affect mood, stress tolerance, and relationships in men and women. Educational, not diagnostic. |
| Women's Hormones | Learn how estrogen, progesterone, testosterone, and cortisol affect women's emotional regulation and relationships through perimenopause and menopause. |
| Men's Hormones | Explore testosterone decline, age-related hormonal changes, and how andropause affects mood, stress tolerance, and relationships in men. |
| Shared Effects | Discover similar hormonal impacts on mood, stress, sleep, and relationships across genders, and strategies for mutual understanding. |

---

## Safety Guardrails

All new content maintains these safeguards:

1. **Never Excuses Abuse**
   - Every content section includes explicit statement
   - "Hormones explain context, not character"
   - "Accountability remains essential"

2. **Crisis Resources**
   - National Domestic Violence Hotline: 1-800-799-7233
   - 988 Suicide & Crisis Lifeline
   - 911 for immediate danger

3. **Professional Support**
   - Always recommend medical, therapy, or counseling consultation
   - Specific language: "consult a healthcare provider"
   - No diagnostic or prescriptive claims

4. **Victim-Centered**
   - Content supports victims' understanding and safety
   - Validates experiences
   - Provides practical tools
   - Never asks victims to accept harm

---

## Testing & Quality Assurance

### Content Review Checklist

- [ ] Fact-check all hormonal/medical information against reputable sources
- [ ] Verify tone is trauma-informed and non-alarmist
- [ ] Confirm safety guardrails are present on every page
- [ ] Check that accountability language is clear and consistent
- [ ] Ensure gender language is inclusive and precise
- [ ] Validate all internal and external links work
- [ ] Test readability on mobile (font size, spacing, touch targets)
- [ ] Run Lighthouse accessibility audit (target: 90+)
- [ ] Check WCAG contrast ratios (AA standard)
- [ ] Verify semantic HTML structure

### User Testing (Future)

- [ ] Test with domestic violence survivors (safety, validation, clarity)
- [ ] Test with men (resonance, relevance, non-blaming tone)
- [ ] Test with perimenopausal women (recognition, hope)
- [ ] Test with couples (mutual understanding potential)
- [ ] Collect feedback on tone, clarity, actionability

---

## Conclusion

The Manopause.help website has been refined and expanded to center a multidisciplinary understanding of hormonal transitions as life-stage phenomena that affect both men and women. The new "Hormones & Transitions" section provides thorough, compassionate, non-diagnostic education while maintaining absolute commitment to relationship safety and accountability.

The brand positioning of "Manopause" as a unifying term for life-stage transitions—not a medical diagnosis—differentiates the site while remaining scientifically grounded. The integration of hormone content throughout the site (homepage, Learn hub, assessment results) ensures users can easily connect hormonal understanding to relationship dynamics.

All content maintains the site's core mission: **Clarity, calm, and boundaries — without blame.**

---

**Documentation by:** AI Agent / Copywriter Team  
**Last Updated:** January 6, 2026  
**Next Review:** Q1 2026
