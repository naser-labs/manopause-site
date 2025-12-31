This document describes internal logic only. It is not a diagnostic or clinical framework.

# How the Internal Pattern & Assessment System Works

> **Internal only.** Pattern-based, trauma-informed, non-diagnostic. Avoids labels, blame, or gender hostility.

## Guardrails (non-negotiable)
- Pattern-focused, observational language; no diagnostic terms.
- Non-judgmental, trauma-informed tone; avoid blame or pathologizing.
- Role-aware interpretations (men, women, teens, families) with gentle prompts—not accusations.
- No use of the term “abuser” in data or outputs.
- Safety-sensitive: escalate to safety guidance when threat/isolation/financial-control patterns are present.

## Core Data Schemas (TypeScript shapes)
- **Audience**: `men | women | teens | families`
- **BehavioralPattern**: `{ id, domain, tactic_name, description, sample_phrases[], psychological_function, typical_emotional_impact[], escalation_risk, applicable_audiences[] }`
- **Interpretation**: `{ pattern_id, audience, framing, reflective_prompts[] }`
- **ChecklistItem**: `{ id, audience, pattern_id, text }` (first-person, relatable)
- **AssessmentQuestion**: `{ id, audience, pattern_id, question_text, response_scale[5], base_weight 1–5, frequency_multiplier, duration_multiplier }`
- **Scoring**: per-pattern breakdown and total → band: `low_concern | concerning_patterns | elevated_emotional_impact | safety_review_recommended`
- **RoutingDecision**: `{ band, audience, dominant_domains[], recommended_routes[], rationale }`

### Domains (examples)
- Control & Surveillance (`control_surveillance`)
- Identity Undermining (`identity_undermining`)
- Emotional Manipulation (`emotional_manipulation`)
- Gaslighting / Reality Distortion (`gaslighting`)
- Verbal Degradation (`verbal_degradation`)
- Conditional Approval (`conditional_approval`)
- Isolation Tactics (`isolation`)
- Threat-Based Control (`threat_control`)
- Blame Shifting / DARVO (`blame_shifting_darvo`)
- Intermittent Reinforcement / Trauma Bonding (`intermittent_reinforcement`)
- Financial Control (`financial_control`)
- Moral / Religious / Cultural Weaponization (`moral_cultural_weaponization`)

## Core Behavioral Pattern Library (sample entries)
Each entry includes neutral description, sample phrases, psychological function, typical emotional impact, escalation risk, applicable audiences.

- **pat_control_001** (control_surveillance): Location monitoring / constant check-ins; function: control; impact: pressure, anxiety, hypervigilance; risk: moderate.
- **pat_identity_001** (identity_undermining): Diminishing competence; function: dominance; impact: self-doubt, shame; risk: moderate.
- **pat_emomanip_001** (emotional_manipulation): Guilt leveraging; function: approval; impact: guilt, obligation; risk: moderate.
- **pat_gaslight_001** (gaslighting): Memory challenging; function: avoidance; impact: confusion, self-doubt; risk: high.
- **pat_verbal_001** (verbal_degradation): Name-calling / put-downs; function: dominance; impact: hurt, withdrawal; risk: moderate.
- **pat_conditional_001** (conditional_approval): Approval only upon compliance; function: control; impact: insecurity, anxiety; risk: moderate.
- **pat_isolation_001** (isolation): Discouraging outside support; function: control; impact: loneliness, dependence; risk: high.
- **pat_threat_001** (threat_control): Consequences for non-compliance; function: fear; impact: fear, avoidance; risk: high.
- **pat_blame_001** (blame_shifting_darvo): Reversal of responsibility; function: avoidance; impact: self-blame, confusion; risk: moderate.
- **pat_intermit_001** (intermittent_reinforcement): Unpredictable warmth; function: validation; impact: hope/anxiety mix, dependency; risk: high.
- **pat_financial_001** (financial_control): Resource gatekeeping; function: control; impact: dependence, anxiety; risk: high.
- **pat_moral_001** (moral_cultural_weaponization): Selective moral leverage; function: status; impact: shame, confusion; risk: moderate.

## Role-Specific Interpretation Layers (samples)
- **Men**: leadership, boundaries, responsibility, emotional regulation, maintaining frame. Prompts invite reflection (e.g., “Where can I reinforce capability with collaboration rather than diminishing comments?”).
- **Women**: emotional safety, boundaries, relational trust, self-worth, invalidation awareness. Prompts support autonomy and safety (e.g., “What boundary helps you feel safe while keeping choice?”).
- **Teens**: never label as manipulative/abusive; frame as stress, unmet needs, boundary confusion. Prompts emphasize safety, communication, and trusted support.
- **Families**: system balance, shared values, healthy space for external support. Prompts encourage collaborative norms.

## Checklist Question Bank (samples)
- Men: “I feel pressured to justify where I am or who I’m with.” → pat_control_001
- Women: “I question my own memory of events after discussions.” → pat_gaslight_001
- Families: “Rules get cited selectively to end discussions rather than to guide shared values.” → pat_moral_001
All items are first-person, relatable, non-blaming, and map to pattern IDs.

## Assessment Model (scorable)
- Each question ties to a pattern and audience.
- Response scale: Never → Very Often (0–4).
- Score per question: `response_value * base_weight * frequency_multiplier * duration_multiplier`.
- Aggregate per pattern, then sum.

## Severity Scoring
- Bands: low_concern; concerning_patterns; elevated_emotional_impact; safety_review_recommended.
- Example thresholds (tunable):
  - 0–12: low_concern
  - 13–24: concerning_patterns
  - 25–36: elevated_emotional_impact
  - 37+: safety_review_recommended
- Output: total_score, band, per-pattern breakdown, notes (non-diagnostic).

## Decision Routing
- Inputs: severity band, audience, dominant domains (from patterns triggered).
- Base routes: education, communication_guidance, boundary_coaching.
- Elevated/elevated+high-risk domains add: support_resources; safety_review_recommended and high-risk domains (threat_control, isolation, financial_control) add: safety_resources.
- Rationale stays pattern-based and non-judgmental.

## Safety & UX Guardrails
- No diagnostic framing; no labels or blame.
- Use calm, supportive language; avoid gender hostility.
- Pattern-based explanations; reflective prompts rather than accusations.
- When high-risk domains surface, include safety-oriented guidance paths.

## Extensibility
- Data is modular: patterns, interpretations, checklists, assessments, scoring, routing.
- Easily extended with additional patterns, audiences, or rules-engine / AI layer.
- Keep strict separation of data, scoring, and routing logic for auditability.
