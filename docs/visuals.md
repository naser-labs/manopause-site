# Visual System & Illustration Guidelines

## Overview
This site uses a consistent illustration system with simple, calming SVG graphics that support the trauma-informed, supportive tone of manopause.help.

## Illustration Style Rules

### Design Principles
- **Simple & Abstract**: Avoid literal representations; use abstract shapes
- **Soft & Rounded**: All corners rounded, gentle curves, no sharp angles
- **Consistent Stroke**: 2px stroke width throughout
- **Limited Color**: Primary green (#2D5A47) and accent terracotta (#C17F59)
- **Breathing Room**: Plenty of whitespace within each illustration
- **Calming & Supportive**: Never busy, cluttered, or anxiety-inducing

### Technical Specs
- **Format**: SVG only
- **ViewBox**: 200x200 standard
- **File Size**: < 40KB per file
- **Stroke**: `width="2"` `linecap="round"` `linejoin="round"`
- **Color**: Use `currentColor` for stroke to enable theming
- **Background**: Soft circle at 8-10% opacity using `fill="currentColor"`

### Color Palette (from site variables)
```css
--color-primary: #2D5A47       /* Main green */
--color-primary-light: #3D7A5F /* Lighter green */
--color-accent: #C17F59         /* Warm terracotta */
--color-accent-light: #D4A07A   /* Lighter terracotta */
```

## How to Add a New Illustration

### 1. Create the SVG

**By Hand (Recommended for Simple Shapes):**
```svg
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <!-- Background circle (soft glow) -->
  <circle cx="100" cy="100" r="80" fill="currentColor" opacity="0.08"/>
  
  <!-- Your illustration elements here -->
  <!-- Use stroke="currentColor" and stroke-width="2" -->
  <path d="..." fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  
  <!-- Optional fills at low opacity for depth -->
  <circle cx="100" cy="100" r="10" fill="currentColor" opacity="0.2"/>
</svg>
```

**Using Design Tools:**
- Design in Figma, Illustrator, or Inkscape
- Keep elements simple and rounded
- Export as SVG with clean markup
- Optimize using [SVGO](https://jakearchibald.github.io/svgomg/) or manual cleanup

### 2. Save the File

**Location:** `/public/images/illustrations/`

**Naming:** `illu-{topic}.svg` (lowercase, kebab-case)

**Examples:**
- `illu-welcome.svg`
- `illu-anxiety.svg`
- `illu-digital-safety.svg`

### 3. Update the Mapping

Add entries to `src/content/illustrations.ts`:

```typescript
export const illustrationMap = {
  // ... existing entries
  '/your/page/path': 'your-topic',
} as const;

export const altTextMap = {
  // ... existing entries
  'your-topic': 'Meaningful description of what this represents',
} as const;
```

### 4. Use in Pages

```astro
---
import Illustration from '../components/Illustration.astro';
import { altTextMap } from '../content/illustrations';
---

<Illustration 
  name="your-topic" 
  alt={altTextMap['your-topic']}
  size="lg"
  align="center"
/>
```

## Component Props

The `<Illustration>` component accepts these props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | string | required | Illustration name (without `illu-` prefix) |
| `alt` | string | `""` | Alt text for accessibility |
| `decorative` | boolean | `false` | If true, marks image as decorative (aria-hidden) |
| `size` | 'sm'\|'md'\|'lg'\|'xl' | 'md' | Size variant |
| `align` | 'left'\|'center'\|'right' | 'center' | Alignment |
| `className` | string | `""` | Additional CSS classes |

### Size Reference
- **sm**: 120px max-width (small accents)
- **md**: 200px max-width (section illustrations)
- **lg**: 320px max-width (large content illustrations)
- **xl**: 400px max-width (hero illustrations)

On mobile (< 768px), `lg` and `xl` are capped at 240px.

## Accessibility Rules

### Alt Text Requirements

**Meaningful Illustrations:**
Provide descriptive alt text explaining what the illustration **represents conceptually**, not what it looks like visually.

✅ **Good:**
```astro
<Illustration 
  name="boundaries" 
  alt="A gentle boundary with room for healthy connection"
/>
```

❌ **Bad:**
```astro
<Illustration 
  name="boundaries" 
  alt="SVG illustration with green fence and gate"
/>
```

**Decorative Illustrations:**
Use `decorative={true}` when the illustration adds visual interest but conveys no unique information (e.g., when the same concept is explained in adjacent text).

```astro
<Illustration 
  name="growth" 
  decorative={true}
  size="sm"
/>
```

### Alt Text Guidelines
- **Never** describe the visual literally ("green lines forming a shape")
- **Always** describe the meaning or concept ("A welcoming path forward")
- Keep it concise (1-2 sentences maximum)
- Don't start with "Image of" or "Illustration of"
- Match the tone of the site (calm, supportive, clear)

## Current Illustrations

| Name | File | Best Used For | Alt Text |
|------|------|---------------|----------|
| welcome | illu-welcome.svg | Home, start pages | A welcoming open doorway with a gentle path leading forward |
| support | illu-support.svg | Support/help pages | Abstract hands forming a supportive circle |
| family | illu-family.svg | Family/community pages | Connected shapes representing family and community support |
| tools | illu-tools.svg | Tools hub | A friendly toolbox with helpful resources |
| assessment | illu-assessment.svg | Assessment pages | A clipboard with a gentle checklist |
| boundaries | illu-boundaries.svg | Boundaries content | A gentle fence with an open, inviting gate |
| anxiety | illu-anxiety.svg | Anxiety/grounding pages | Calming breathing waves representing grounding techniques |
| stories | illu-stories.svg | Stories/narratives | An open book with gentle pages |
| growth | illu-growth.svg | Progress/healing pages | A sprouting plant representing personal growth |
| documentation | illu-documentation.svg | Documentation guides | A notepad and pen for keeping records |
| safety | illu-safety.svg | Safety planning | A protective shield with a heart |
| learn | illu-learn.svg | Educational content | A glowing light bulb representing knowledge and insight |
| de-escalation | illu-de-escalation.svg | De-escalation techniques | Descending calm waves representing de-escalation |
| digital-safety | illu-digital-safety.svg | Digital safety | A protected device with a security shield |

## Performance Guidelines

### Loading Strategy
- All illustrations use `loading="lazy"` by default
- Hero illustrations (above the fold) are loaded eagerly
- Images use `decoding="async"` to prevent blocking

### Optimization
- Keep SVG file sizes under 40KB
- Remove unnecessary metadata and comments
- Simplify paths where possible
- Use viewBox instead of width/height attributes

### Best Practices
- Place only **one** hero illustration per page (size xl or lg)
- Use **no more than 2-3** total illustrations per page
- Ensure illustrations don't push critical content below the fold on mobile
- Test on slow connections to verify performance

## Prohibited Content

**Never create illustrations depicting:**
- Medical/clinical imagery (syringes, pills, hospitals, lab coats)
- Fear-based visuals (aggressive facial expressions, weapons, violence)
- Literal depictions of abuse, distress, or harm
- Stock-photo style "corporate smiles" or posed figures
- Gendered or racialized human figures (keep abstract)
- Shame, blame, or judgment visually represented
- Anything that could trigger or re-traumatize visitors

## Design Consistency Checklist

Before adding a new illustration, verify:

- [ ] ViewBox is `0 0 200 200`
- [ ] Stroke width is `2` throughout
- [ ] Stroke uses `linecap="round"` and `linejoin="round"`
- [ ] Background circle exists at 8-10% opacity
- [ ] Colors use `currentColor` for theming
- [ ] All corners are rounded (no sharp angles)
- [ ] File size is under 40KB
- [ ] Style matches existing illustrations
- [ ] Concept is supportive and non-threatening
- [ ] Tested at all size variants

## Examples

### Good Illustration Characteristics
- ✅ Soft, rounded shapes
- ✅ Generous whitespace
- ✅ Abstract representation
- ✅ Calming color at low opacity
- ✅ Simple, uncluttered composition
- ✅ Evokes feeling, not literal meaning

### Poor Illustration Characteristics
- ❌ Sharp angles or aggressive shapes
- ❌ Too much detail or visual noise
- ❌ Literal depiction of people
- ❌ Bright, saturated colors
- ❌ Complex, busy composition
- ❌ Clinical or sterile feeling

## Questions?

If you're unsure whether a new illustration fits the visual system:
1. Compare it to existing illustrations
2. Ask: "Does this feel calm, supportive, and safe?"
3. Verify it passes all checklist items above
4. Test it at different sizes and on mobile

When in doubt, **simpler is better**. The goal is to welcome and support visitors, not to impress with artistic complexity.
