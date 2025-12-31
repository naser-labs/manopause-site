# Relationship Check-In

> Educational, safety-first reflection flow. No diagnosis, no labels. No backend writes.

## Purpose
- Provide a short, neutral self-reflection about patterns in conflict, safety, and connection.
- Keep safety first: encourages private device use, links to help, avoids blame and labels.
- Enable next steps to de-escalation, boundaries, documentation, and digital safety resources.

## Where it lives
- UI route: `/learn/relationship-check-in` (noindex set via `BaseLayout noindex={true}`).
- React island: `src/components/relationship-check-in/RelationshipCheckIn.tsx` (client:load).
- Data and scoring:
  - Questions: `src/relationship-check-in/questions.ts`
  - Scoring + insights: `src/relationship-check-in/scoring.ts`
- Entry points:
  - Nav/footer Learn menu: “Relationship Check-In”
  - Homepage quick start: secondary CTA in “Quick start” box
  - Start Here page: “Want to reflect on your relationship patterns?” card
  - Stories page: sidebar + bottom CTA to the check-in

## UX behaviors
- 22 questions across 5 domains: Emotional Safety, Conflict Behavior, Control & Autonomy, Accountability & Repair, Stress Load. Neutral, education-first prompts with skip option.
- Navigation: back/next, skip question, progress bar with counts.
- Privacy: nothing is sent anywhere. Local opt-in storage (`relationship-check-in:v1`) when the user toggles “Save progress”. Clear button wipes answers + storage.
- Results: domain scores (0–100, higher = more strain), overall score (average of answered domains), insight cards, next-step links to tools.
- Export: copy summary (plain text) and print.
- Language guardrails: no diagnosis/labels; safety callouts on escalation/control; repeated reminders this is educational only.

## Scoring rules (see `scoring.ts`)
- Scale mapping: `never=0`, `rarely=25`, `sometimes=50`, `often=75`, `almostAlways=100`. `skip` is ignored.
- Reverse-coded items (`reverse: true`): score becomes `100 - base`.
- Domain score: mean of answered items in that domain, rounded to nearest integer. Null when no answers in a domain.
- Overall score: mean of non-null domain scores, rounded; null if no domains answered.

## Insights (thresholds)
- Conflict Behavior ≥ 65 → `escalation` (severity `high` at ≥ 80 else `elevated`, safety callout)
- Control & Autonomy ≥ 60 → `control` (severity `high` at ≥ 75 else `elevated`, safety callout)
- Emotional Safety ≥ 60 → `emotional-strain` (severity `high` at ≥ 75 else `elevated`)
- Accountability & Repair ≥ 55 → `repair-gaps` (severity `high` at ≥ 70 else `elevated`)
- Stress Load ≥ 55 → `stress-spillover` (severity `high` at ≥ 70 else `elevated`)
- If none fire → `steady` (info)

## Summary text
- Built by `buildSummaryText` for copy/print: includes domain scores, insight titles+summaries, and a reminder that this is not a diagnosis.

## Safety & privacy
- No network calls; fully client-side.
- Local storage only when user opts in; users can clear answers at any time.
- Safety guidance on page (SafetyCallout, Safety Note, help links) and inside insight cards for escalation/control.
- Page is excluded from indexing via `noindex`.

## How to adjust
- Add/edit questions: `questions.ts` (mark `reverse: true` for reverse-coded items; optional `helperText`).
- Tune thresholds or summaries: `scoring.ts` in `generateInsights` and `buildSummaryText`.
- Adjust styling/accessibility: update component CSS in `RelationshipCheckIn.tsx` or page-level overrides in `src/pages/learn/relationship-check-in/index.astro`.

## Testing
- Run `npm test` (Vitest). See `src/relationship-check-in/scoring.test.ts` for coverage of scoring, insights, and summary text.
