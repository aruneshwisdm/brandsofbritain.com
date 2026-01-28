# Quick Wins: Brands of Britain

Low-effort, high-impact improvements that can be implemented quickly.

---

## Immediate Quick Wins (1-2 hours each)

### 1. Fix Hero Image Loading
**Impact:** Critical | **Effort:** Low
- Remove `loading="lazy"` from above-fold hero images
- Set `fetchpriority="high"` on LCP image
- Verify image URLs are correct

### 2. Add Alt Text to All Images
**Impact:** Critical (Accessibility) | **Effort:** Low
- Add descriptive alt text to all 8 images
- Example: `alt="Premium British tea and preserves from Taylors of Harrogate"`

### 3. Add CTA to Services Page
**Impact:** High (Conversion) | **Effort:** Low
- Add "Discuss Your Brand" or "Request Consultation" button
- Link to Work With Us page

### 4. Replace Generic CTAs
**Impact:** Medium | **Effort:** Low
- "Read More" → "See Our 20-Year Track Record"
- "Learn More" → "Explore Our Approach"
- "Submit" → "Send Partnership Inquiry"

### 5. Add Company/Brand Name to Contact Form
**Impact:** High (Lead Quality) | **Effort:** Low
- Add required "Company/Brand Name" field
- Improves lead qualification

### 6. Make Phone/Email Clickable Links
**Impact:** Medium (Accessibility/UX) | **Effort:** Low
```html
<a href="tel:+19258069400">+1 (925) 806-9400</a>
<a href="mailto:info@brandsofbritain.com">info@brandsofbritain.com</a>
```

---

## Short-Term Quick Wins (Half day each)

### 7. Add Hover States to Buttons
**Impact:** High (Polish) | **Effort:** Medium
```css
button:hover, a.button:hover {
  opacity: 0.9;
  transform: translateY(-1px);
  transition: all 0.2s ease;
}
```

### 8. Add Inquiry Type to Contact Form
**Impact:** High (Lead Quality) | **Effort:** Medium
- Add dropdown: "I am a..." (UK Brand, US Retailer, Media, Other)
- Enables proper routing and follow-up

### 9. Load Google Maps Asynchronously
**Impact:** High (Performance) | **Effort:** Medium
```html
<script async defer src="https://maps.googleapis.com/maps/api/js?callback=initMap"></script>
```

### 10. Fix Line Length at Desktop
**Impact:** Medium (Readability) | **Effort:** Low
```css
.page-section p, article p {
  max-width: 65ch;
}
```

---

## Expected Impact Summary

| Quick Win | Score Impact | Time |
|-----------|-------------|------|
| Fix hero images | +5 Design | 1 hr |
| Add alt text | +10 A11y | 1 hr |
| Services CTA | +3 UX | 30 min |
| Replace generic CTAs | +2 UX | 1 hr |
| Add company field | +2 UX | 30 min |
| Clickable contact | +2 A11y | 30 min |
| Hover states | +3 Design | 2 hr |
| Inquiry type | +3 UX | 2 hr |
| Async Maps | +5 Perf | 1 hr |
| Line length | +2 Resp | 30 min |
| **Total** | **+37 points** | **~10 hrs** |

Implementing all quick wins could raise the overall score from **62/100 to approximately 75/100**.
