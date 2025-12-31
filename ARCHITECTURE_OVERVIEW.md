# MLRA Assessment - Visual Architecture Overview

## Complete Data Flow

```
USER STARTS ASSESSMENT
         ↓
    MLRAPage.tsx
         ↓
  useAssessmentState()
  ├─ Section: personal_context
  ├─ Questions: 3 text fields
  └─ Component: TextInput
         ↓
  Section: emotional_state (6 questions)
  └─ Component: LikertQuestion (0-4 scale)
         ↓
  Section: stress_control_identity (6 questions)
  └─ Component: LikertQuestion (0-4 scale)
         ↓
  Section: relationship_dynamics (6 questions)
  └─ Component: BinaryQuestion (yes/no/unsure)
         ↓
  Section: timeline_change (3 questions)
  └─ Component: TimelineSelector
         ↓
  Section: safety_risk (4 CRITICAL questions)
  └─ Component: BinaryQuestion with safety alert
         ↓
  User Submits Assessment
         ↓
  scoreAssessment()
  ├─ Compute Emotional Load (q4-q9)
  ├─ Compute Identity Erosion (q10-q13)
  ├─ Compute Relationship Risk (q16-q21)
  ├─ Compute Stress Control (q14-q15)
  ├─ Apply Timeline Modifier (0.7x - 1.4x)
  └─ Detect Safety Flags (q25-q28)
         ↓
  categorizeResult()
  ├─ If safety flag → CRITICAL_EMOTIONAL_RISK
  ├─ Else if emotion ≥70 → CRITICAL_EMOTIONAL_RISK
  ├─ Else if relationship ≥60 + other ≥40 → HIGH_RELATIONSHIP_RISK
  ├─ Else if identity ≥50 + emotion ≥40 → IDENTITY_EROSION
  └─ Else → STABLE_STRAINED
         ↓
  generateAssessmentResult()
  ├─ Generate personalized summary
  ├─ Extract key findings
  ├─ Generate timeline insights
  ├─ Generate recommended path
  └─ Assemble complete result object
         ↓
  ResultsDisplay.tsx
  ├─ Display headline + validation message
  ├─ Show score breakdown
  ├─ Highlight safety concerns (if any)
  ├─ List key findings
  ├─ Show recommended actions
  └─ Display resources + next steps
         ↓
  USER RECEIVES PERSONALIZED GUIDANCE
```

---

## Scoring Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   ASSESSMENT RESPONSES                      │
│  {q4: 3, q5: 2, q6: 3, q7: 2, q8: 3, q9: 2, q10: 2, ...}  │
└────────────────────────┬────────────────────────────────────┘
                         ↓
           ┌─────────────────────────────┐
           │   scoreAssessment()         │
           └──────────┬──────────────────┘
                      ↓
    ┌─────────────────┼─────────────────┐
    ↓                 ↓                 ↓
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ EMOTIONAL    │  │ IDENTITY     │  │ RELATIONSHIP │
│ LOAD SCORE   │  │ EROSION      │  │ RISK SCORE   │
│              │  │ SCORE        │  │              │
│ Questions:   │  │              │  │ Questions:   │
│ q4,5,6,7,8,9│  │ Questions:   │  │ q16-21       │
│              │  │ q10,11,12,13 │  │ (Binary)     │
│ Scale: 0-24  │  │              │  │ Scale: 0-24  │
│ (raw)        │  │ Scale: 0-16  │  │ (raw)        │
└──────┬───────┘  │ (raw)        │  └──────┬───────┘
       │          └──────┬───────┘         │
       │                 ↓                 │
       │          Apply Category           │
       │          Weight (1.1x)            │
       │                                   │
       └─────────────┬─────────────────────┘
                     ↓
    ┌────────────────────────────────┐
    │  Get Timeline Modifier         │
    │  (0.7x - 1.4x)                 │
    │  Based on: when did it start?  │
    └──────────────┬─────────────────┘
                   ↓
    ┌────────────────────────────────┐
    │  Apply Modifier to All Scores  │
    │  score = min(100, score * mod) │
    └──────────────┬─────────────────┘
                   ↓
    ┌────────────────────────────────┐
    │  Determine Severity Level      │
    │  (Low / Moderate / Elevated /  │
    │   Critical)                    │
    └──────────────┬─────────────────┘
                   ↓
    ┌────────────────────────────────┐
    │  Detect Safety Flags           │
    │  q25: Self-harm?               │
    │  q26: Substance abuse?         │
    │  q27: Domestic violence?       │
    │  q28: In crisis?               │
    └──────────────┬─────────────────┘
                   ↓
    ┌────────────────────────────────┐
    │  OUTPUT: AssessmentScores      │
    │  ├─ emotionalLoad              │
    │  ├─ identityErosion            │
    │  ├─ relationshipRisk           │
    │  ├─ stressControl              │
    │  └─ safetyFlags                │
    └────────────────────────────────┘
```

---

## Result Categorization Logic

```
┌──────────────────────┐
│  Computed Scores     │
└──────────┬───────────┘
           ↓
    ┌──────────────────┐
    │ Check for Safety │
    │ Flag?            │
    └────────┬─────────┘
             │ YES
             ↓
    CRITICAL_EMOTIONAL_RISK
    ├─ Red color (#c53030)
    ├─ Immediate priority
    └─ Crisis resources
             │ NO
             ↓
    ┌──────────────────┐
    │ Emotional Load   │
    │ score ≥ 70?      │
    └────────┬─────────┘
             │ YES
             ↓
    CRITICAL_EMOTIONAL_RISK
             │ NO
             ↓
    ┌──────────────────────────┐
    │ Relationship Risk ≥ 60   │
    │ AND (Emotional ≥ 40 OR   │
    │      Identity ≥ 40)?     │
    └────────┬─────────────────┘
             │ YES
             ↓
    HIGH_RELATIONSHIP_RISK
    ├─ Red color (#fc8181)
    ├─ High priority
    └─ Couples therapy focus
             │ NO
             ↓
    ┌──────────────────────────┐
    │ Identity ≥ 50 AND        │
    │ Emotional ≥ 40?          │
    └────────┬─────────────────┘
             │ YES
             ↓
    IDENTITY_EROSION
    ├─ Pink color (#f687b3)
    ├─ High priority
    └─ Identity work focus
             │ NO
             ↓
    STABLE_STRAINED
    ├─ Amber color (#ecc94b)
    ├─ Standard priority
    └─ Self-care focus
```

---

## Component Hierarchy

```
MLRAPage
├─ ProgressIndicator
│  ├─ Progress bar (visual)
│  └─ Section buttons (navigation)
│
├─ Question Display (by type)
│  ├─ LikertQuestion
│  │  ├─ Legend (title + description)
│  │  └─ Radio buttons (0-4)
│  │
│  ├─ BinaryQuestion
│  │  ├─ Legend (title + description)
│  │  └─ Radio buttons (yes/no/unsure)
│  │
│  └─ TextInput
│     ├─ Label
│     └─ Input field
│
├─ Navigation Buttons
│  ├─ Previous button
│  ├─ Question counter
│  └─ Next / Submit button
│
└─ ResultsDisplay (when complete)
   ├─ Header (headline + validation)
   ├─ Safety alert (if flagged)
   ├─ Score breakdown (4 cards)
   ├─ Key findings list
   ├─ Timeline insights
   ├─ Recommended path section
   │  ├─ Priority badge
   │  ├─ Actions list
   │  └─ Resources grid
   ├─ Metadata (duration, session)
   └─ Export buttons
```

---

## Question Distribution

```
Total: 24 Questions across 6 sections

Personal Context (3 - NOT SCORED)
├─ Age range
├─ Relationship status
└─ Work/primary activity

Emotional State (6 Likert 0-4)
├─ Overwhelm
├─ Anxiety/worry
├─ Mood/motivation
├─ Irritability/anger
├─ Sleep/exhaustion
└─ Concentration/decisions

Stress, Control & Identity (6 Likert 0-4)
├─ Loss of identity (Identity Erosion)
├─ Lack of control (Identity Erosion)
├─ Loss of purpose (Identity Erosion)
├─ Pressure to perform (Identity Erosion)
├─ Healthy coping (Stress Control)
└─ Unhealthy coping (Stress Control)

Relationship Dynamics (6 Binary Yes/No/Unsure)
├─ Communication difficulty
├─ Frequent conflict
├─ Emotional/physical disconnect
├─ Lack of support
├─ Resentment
└─ Isolation from others

Timeline & Change (3 Timeline)
├─ When emotional struggles began
├─ When relationship concerns started
└─ Rate of change (rapid vs. gradual)

Safety & Risk (4 Binary Yes/No/Unsure) ⚠️ CRITICAL
├─ Thoughts of self-harm/suicide
├─ Substance abuse/addiction
├─ Domestic violence (giving/receiving)
└─ Current crisis/uncontrollable thoughts
```

---

## Result Messages Flow

```
┌─────────────────────────────────────┐
│      Categorized Result              │
│  (stable_strained, identity_erosion, │
│   high_relationship_risk, critical)  │
└──────────────┬──────────────────────┘
               ↓
    ┌──────────────────────────┐
    │ generateAssessmentResult │
    └──────────────┬───────────┘
                   ↓
    ┌──────────────────────────────────┐
    │ HEADLINE                         │
    │ (e.g., "Stable but Strained")   │
    └──────────────┬───────────────────┘
                   ↓
    ┌──────────────────────────────────────┐
    │ VALIDATION MESSAGE                   │
    │ (e.g., "Many men experience periods  │
    │  of strain while maintaining...")    │
    └──────────────┬──────────────────────┘
                   ↓
    ┌──────────────────────────────────┐
    │ PERSONALIZED SUMMARY              │
    │ (analyzes their specific scores)  │
    └──────────────┬───────────────────┘
                   ↓
    ┌──────────────────────────────────┐
    │ KEY FINDINGS                     │
    │ (extracted from high scores)     │
    └──────────────┬───────────────────┘
                   ↓
    ┌──────────────────────────────────┐
    │ TIMELINE INSIGHTS                │
    │ (when changes happened, speed)   │
    └──────────────┬───────────────────┘
                   ↓
    ┌──────────────────────────────────┐
    │ RECOMMENDED PATH                 │
    │ ├─ Priority level                │
    │ ├─ Specific actions              │
    │ └─ Relevant resources            │
    └──────────────┬───────────────────┘
                   ↓
    ┌──────────────────────────────────┐
    │ AssessmentResult Object          │
    │ (ready for display)              │
    └──────────────────────────────────┘
```

---

## Technology Stack

```
Frontend
├─ React 18+
├─ TypeScript 5+ (strict mode)
├─ Styled-JSX (no external CSS library)
├─ React Hooks (useState, useCallback, useMemo)
├─ Optional: Next.js App Router
└─ Optional: React Query / TanStack Query

Logic Layer
├─ Pure TypeScript functions
├─ No external dependencies for scoring
├─ localStorage for session persistence
└─ No backend required (works standalone)

Accessibility
├─ WCAG AA compliant
├─ ARIA labels on all form elements
├─ Semantic HTML (fieldset, legend)
├─ Keyboard navigation support
├─ 44px+ touch targets
└─ Color contrast compliance

Performance
├─ ~50KB gzipped bundle
├─ <10ms scoring computation
├─ 60fps animations
├─ Mobile optimized
└─ No external API calls required
```

---

## Data Persistence (Optional)

```
┌──────────────────────┐
│  Assessment Session  │
└──────────┬───────────┘
           ↓
┌──────────────────────────────────┐
│ localStorage (device-only)       │
│                                  │
│ mlra_progress_{sessionId}        │
│ └─ responses                     │
│    └─ {questionId: response}    │
│                                  │
│ mlra_current_session             │
│ └─ sessionId                     │
└──────────────────────────────────┘
           ↓
    (On completion)
           ↓
┌──────────────────────────────────┐
│ Optional: Send to Backend        │
│ POST /api/assessments            │
│ └─ Full AssessmentResult object  │
└──────────────────────────────────┘
```

---

**Architecture Version**: 1.0.0  
**Last Updated**: December 30, 2025  
**Diagram Format**: ASCII Flow Charts
