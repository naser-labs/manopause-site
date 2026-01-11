# Image Manifest

This document maps site imagery to pages. Each image is selected for semantic relevance and trauma-informed design principles.

## Image Selection Criteria

- **ONE** best version per concept (highest v-number preferred)
- Clean, professional, trauma-informed aesthetic
- Calm colors, soft lighting, minimal complexity
- No human faces or identifiable individuals
- Support content without overwhelming it

---

## Page-by-Page Image Map

### 1. Anxiety Relief (`/anxiety-relief`)

**Route:** `/anxiety-relief/index.astro`

**Hero Image:**
- File: `calm-ocean-dawn-square--1024-v4.webp`
- Alt: "Peaceful dawn over calm waters representing relief from anxiety"
- Rationale: Highest version of calming ocean scene; evokes peace and spaciousness

**Section Images:** None (hero only)

---

### 2. Boundaries (`/emotional-support`) 

**Route:** `/emotional-support/index.astro`

**Hero Image:**
- File: `boundaries-door-threshold-square--1024-v3.webp`
- Alt: "A threshold representing healthy boundaries and transitions"
- Rationale: Highest version of boundary metaphor; clean visual for setting limits

**Section Images:** None (hero only)

---

### 3. Relationships (`/learn/relationship-check-in`)

**Route:** `/learn/relationship-check-in/index.astro` (if exists) or related page

**Hero Image:**
- File: `relationships-chairs-dialogue-square--1024-v8.webp`
- Alt: "Two chairs facing each other representing open dialogue and connection"
- Rationale: Highest version; minimalist representation of healthy communication

**Section Images:** None (hero only)

---

### 4. Resilience (Tools or Learning Context)

**Suggested Use:** Tools page or resilience-focused learning content

**Hero Image:**
- File: `resilience-tree-roots-square--1024-v4.webp`
- Alt: "Strong tree roots representing resilience and deep foundations"
- Rationale: Highest version; powerful metaphor for inner strength

**Section Images:** None (hero only)

---

### 5. Guidance Tools (`/guidance-tools`)

**Route:** `/guidance-tools/index.astro`

**Hero Image:**
- File: `guidance-hallway-path-square--1024-v4.webp`
- Alt: "A clear pathway forward representing guidance and direction"
- Rationale: Highest version; literal path metaphor for tools that guide

**Section Images:** None (hero only)

---

### 6. Learning Paths (`/learning-paths`)

**Route:** `/learning-paths/index.astro`

**Hero Image:**
- File: `learning-study-desk-warm-square--1024-v3.webp`
- Alt: "A warm, organized learning space representing structured growth"
- Rationale: Highest version; inviting study environment for educational content

**Section Images:** None (hero only)

---

### 7. Tools Overview (`/tools`)

**Route:** `/tools/index.astro` (if exists, or main tools listing)

**Hero Image:**
- File: `tools-tools-organized-square--1024-v4.webp`
- Alt: "Carefully organized tools representing practical resources"
- Rationale: Highest version; literal tools metaphor for practical strategies

**Section Images:**
- `reflection-journal-desk-square--1024-v4.webp` — For journaling/reflection tools section
  - Alt: "A journal and pen representing self-reflection and tracking"
  - Rationale: Supports introspective tools content

---

## Images Renamed for Production

From `images-webp/` to `public/images/site/`:

| Original Filename | Production Filename | Page Use |
|-------------------|---------------------|----------|
| `calm-ocean-dawn-square--1024-v4.webp` | `anxiety-hero.webp` | Anxiety Relief |
| `boundaries-door-threshold-square--1024-v3.webp` | `boundaries-threshold.webp` | Emotional Support |
| `relationships-chairs-dialogue-square--1024-v8.webp` | `relationships-dialogue.webp` | Relationships |
| `resilience-tree-roots-square--1024-v4.webp` | `resilience-roots.webp` | Tools/Learning |
| `guidance-hallway-path-square--1024-v4.webp` | `guidance-pathway.webp` | Guidance Tools |
| `learning-study-desk-warm-square--1024-v3.webp` | `learning-desk.webp` | Learning Paths |
| `tools-tools-organized-square--1024-v4.webp` | `tools-organized.webp` | Tools Overview |
| `reflection-journal-desk-square--1024-v4.webp` | `reflection-journal.webp` | Tools (section) |
| `calm-room-dusk-window-square--1024-v4.webp` | `calm-room.webp` | (Reserve) |
| `metaphor-stone-balance-square--1024-v7.webp` | `balance-stones.webp` | (Reserve) |

---

## Production File Structure

```
public/
└── images/
    └── site/
        ├── anxiety-hero.webp
        ├── boundaries-threshold.webp
        ├── relationships-dialogue.webp
        ├── resilience-roots.webp
        ├── guidance-pathway.webp
        ├── learning-desk.webp
        ├── tools-organized.webp
        ├── reflection-journal.webp
        ├── calm-room.webp (reserve)
        └── balance-stones.webp (reserve)
```

---

## Implementation Notes

### Loading Strategy
- **Heroes:** `loading="eager"` (above-the-fold)
- **Section images:** `loading="lazy"` (below-the-fold)
- **Width/height:** Always specified to prevent CLS

### HTML Pattern
```astro
<picture>
  <source srcset="/images/site/anxiety-hero.webp" type="image/webp">
  <img 
    src="/images/site/anxiety-hero.webp"
    alt="Peaceful dawn over calm waters representing relief from anxiety"
    width="1024"
    height="1024"
    loading="eager"
    style="width: 100%; max-width: 600px; height: auto; border-radius: 12px;"
  >
</picture>
```

### Accessibility
- Descriptive, calm alt text
- No medical language
- Supportive, non-triggering descriptions
- Focus on metaphor and feeling states

---

## Verification Checklist

- [ ] All production images exist in `public/images/site/`
- [ ] All images referenced in code match manifest
- [ ] No broken image paths
- [ ] All pages build successfully
- [ ] Visual spot-check of each page
- [ ] Alt text is supportive and trauma-informed
- [ ] Loading attributes correctly set
- [ ] No layout shift (CLS) on page load

---

**Last Updated:** January 2026  
**Status:** Implementation Ready
