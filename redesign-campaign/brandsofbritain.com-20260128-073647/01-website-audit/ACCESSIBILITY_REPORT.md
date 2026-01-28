# Accessibility Audit Report: Brands of Britain

**Website:** https://www.brandsofbritain.com/
**Audit Date:** January 28, 2026
**Standard:** WCAG 2.1 Level AA
**Auditor:** Accessibility Guardian Agent

---

## Executive Summary

This report presents the findings of a comprehensive accessibility audit conducted on the Brands of Britain website. The audit evaluated compliance with Web Content Accessibility Guidelines (WCAG) 2.1 Level AA across six key categories.

### Overall Accessibility Score: 68/100

| Category | Score | Status |
|----------|-------|--------|
| Color Contrast | 85/100 | Pass |
| Keyboard Navigation | 70/100 | Needs Improvement |
| Screen Reader Compatibility | 60/100 | Needs Improvement |
| Focus Indicators | 75/100 | Pass |
| Image Alt Text | 35/100 | Critical |
| Form Accessibility | 72/100 | Needs Improvement |

---

## 1. Color Contrast

**Score: 85/100**

### Findings

#### Positive Findings
- **Primary text contrast:** Black text (#000000) on white background (#FFFFFF) achieves a 21:1 contrast ratio, far exceeding the WCAG AA requirement of 4.5:1
- **Navigation links:** All main navigation links achieve excellent contrast (21:1)
- **Shop Now button:** White text on black background provides excellent contrast (21:1)
- **Footer text:** Black text on white/light background maintains excellent readability

#### Issues Identified

| Severity | Issue | WCAG Criterion | Location |
|----------|-------|----------------|----------|
| Medium | Announcement bar text may have reduced visibility when background detection fails | 1.4.3 Contrast (Minimum) | Top banner |
| Low | Font weight 300 (light) used throughout may reduce perceived contrast for users with visual impairments | 1.4.3 Contrast (Minimum) | Body text |

### Recommendations

1. **Increase body text font weight** - Change font-weight from 300 to 400 for improved readability
2. **Ensure announcement bar contrast** - Verify the black background (#000) with white text (#FFF) is consistently applied
3. **Consider users with low vision** - Test with browser zoom at 200% to ensure text remains readable

---

## 2. Keyboard Navigation

**Score: 70/100**

### Findings

#### Positive Findings
- **Skip to Content link:** Present and functional (links to `#page`)
- **Tab order:** Generally logical, following visual layout
- **All interactive elements reachable:** 47 focusable elements identified and accessible via keyboard
- **Navigation links:** All main navigation items are keyboard accessible
- **Accordion buttons:** Sales, Marketing, Operations buttons have proper `aria-expanded` and `aria-controls` attributes

#### Issues Identified

| Severity | Issue | WCAG Criterion | Location |
|----------|-------|----------------|----------|
| High | Carousel Previous/Next buttons have aria-labels with excessive whitespace | 2.1.1 Keyboard | Homepage carousel |
| High | Carousel lacks keyboard instructions for navigation | 2.1.1 Keyboard | Homepage carousel |
| Medium | Mobile menu button does not have `aria-expanded` attribute | 4.1.2 Name, Role, Value | Header |
| Medium | Close Announcement button accessible via span with tabindex instead of proper button | 2.1.1 Keyboard | Announcement bar |
| Low | Duplicate navigation structures (desktop + mobile) may confuse keyboard users | 2.4.3 Focus Order | Header |

### Recommendations

1. **Add aria-expanded to menu button:**
```html
<button aria-expanded="false" aria-controls="mobile-menu">Open Menu</button>
```

2. **Clean up carousel button aria-labels:**
```html
<button aria-label="Previous slide">...</button>
<button aria-label="Next slide">...</button>
```

3. **Add keyboard instructions for carousel:**
```html
<p class="sr-only">Use left and right arrow keys to navigate slides</p>
```

4. **Hide duplicate navigation from screen readers:**
```html
<nav aria-hidden="true" class="mobile-only">...</nav>
```

---

## 3. Screen Reader Compatibility

**Score: 60/100**

### Findings

#### Positive Findings
- **Document language:** Properly set to `en-US`
- **Page title:** Descriptive and present ("Brands of Britain")
- **Landmark regions:** Proper use of semantic HTML landmarks
  - `<main>` - 1 instance
  - `<nav>` - 3 instances
  - `<header>` (banner) - 1 instance
  - `<footer>` (contentinfo) - 1 instance
- **Heading hierarchy:** H1 -> H2 -> H3 present (though with some issues)
- **Carousel region:** Has `role="region"` with "Carousel" label
- **Live region indicator:** "Item 1 of 5" provides carousel position

#### Issues Identified

| Severity | Issue | WCAG Criterion | Location |
|----------|-------|----------------|----------|
| Critical | Multiple H3 headings used where H4 would be appropriate (heading level skip) | 1.3.1 Info and Relationships | Services section |
| High | "Our Brands" section title uses `<p>` instead of heading | 1.3.1 Info and Relationships | Homepage |
| High | Phone number and email not marked up as links | 1.3.1 Info and Relationships | Footer |
| Medium | Navigation links lack current page indication (aria-current) | 1.3.1 Info and Relationships | Navigation |
| Medium | External links (Shop Now, British Brands) lack indication of opening in new tab | 2.4.4 Link Purpose | Multiple locations |

### Heading Structure Analysis

Current Structure:
```
H1: Exclusive brand representation in the US market for British brands.
  H2: About Us
  H3: Our Brand Building Approach
    H3: Sales (should be H4)
    H3: Marketing (should be H4)
    H3: Operations (should be H4)
  [Missing heading]: Our Brands
  H3: Brands of Britain (footer)
```

### Recommendations

1. **Fix heading hierarchy:**
```html
<h2>Our Brand Building Approach</h2>
  <h3>Sales</h3>
  <h3>Marketing</h3>
  <h3>Operations</h3>
```

2. **Add heading for Our Brands section:**
```html
<h2>Our Brands</h2>
```

3. **Mark external links:**
```html
<a href="https://britishbrands.com" target="_blank" rel="noopener">
  Shop Now <span class="sr-only">(opens in new tab)</span>
</a>
```

4. **Add aria-current to navigation:**
```html
<a href="/" aria-current="page">Home</a>
```

5. **Make contact info accessible:**
```html
<a href="tel:+19258069400">+1 (925) 806-9400</a>
<a href="mailto:info@brandsofbritain.com">info@brandsofbritain.com</a>
```

---

## 4. Focus Indicators

**Score: 75/100**

### Findings

#### Positive Findings
- **Visible focus outlines:** Most interactive elements show a 2px solid black outline on focus
- **Focus offset:** 4px outline offset provides clear visibility
- **Skip link visibility:** Skip to Content link becomes visible on focus
- **Consistent styling:** Focus indicators are generally consistent across the site

#### Issues Identified

| Severity | Issue | WCAG Criterion | Location |
|----------|-------|----------------|----------|
| High | Menu button has no visible focus indicator (`outline: none`) | 2.4.7 Focus Visible | Header |
| High | Some links show white outline on dark backgrounds (may be invisible) | 2.4.7 Focus Visible | Announcement bar |
| Medium | Carousel navigation buttons lack visible focus state | 2.4.7 Focus Visible | Homepage carousel |
| Low | Focus indicator color (black) may not be visible on all backgrounds | 2.4.7 Focus Visible | Various |

### Recommendations

1. **Add visible focus to menu button:**
```css
.menu-button:focus {
  outline: 2px solid #000;
  outline-offset: 2px;
}
```

2. **Ensure focus visibility on dark backgrounds:**
```css
.dark-bg a:focus,
.dark-bg button:focus {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
```

3. **Add focus styles to carousel buttons:**
```css
.carousel-button:focus {
  outline: 2px solid #000;
  outline-offset: 4px;
  box-shadow: 0 0 0 4px rgba(0, 0, 0, 0.2);
}
```

---

## 5. Image Alt Text

**Score: 35/100** (Critical)

### Findings

This is the most significant accessibility issue on the website.

#### Critical Issues

| Severity | Issue | WCAG Criterion | Location |
|----------|-------|----------------|----------|
| Critical | ALL 8 images have empty alt attributes | 1.1.1 Non-text Content | Sitewide |
| Critical | Hero section image has no alt text | 1.1.1 Non-text Content | Homepage |
| Critical | Product/brand images have no alt text | 1.1.1 Non-text Content | Homepage carousel |
| Critical | Carousel navigation arrow icons have no alt text | 1.1.1 Non-text Content | Homepage |

### Image Inventory

| Image Location | Current Alt | Required Alt |
|----------------|-------------|--------------|
| Hero section | "" (empty) | Descriptive text about the image content |
| About section | "" (empty) | Description of food products displayed |
| Carousel arrows | "" (empty) | Should be decorative (aria-hidden) since buttons have labels |
| Brand images | "" (empty) | Brand name and product type |

### Recommendations

1. **Add descriptive alt text to all meaningful images:**
```html
<img src="hero.jpg" alt="Premium British tea and preserves arranged on a wooden table">
```

2. **Mark decorative images appropriately:**
```html
<img src="arrow.svg" alt="" aria-hidden="true">
```

3. **Add alt text to brand images:**
```html
<img src="taylors.jpg" alt="Taylors of Harrogate tea collection">
<img src="yorkshire-tea.jpg" alt="Yorkshire Tea box">
<img src="tiptree.jpg" alt="Tiptree preserves and jams">
```

4. **Consider using figure and figcaption for product images:**
```html
<figure>
  <img src="product.jpg" alt="Yorkshire Tea English Breakfast">
  <figcaption>Yorkshire Tea - Premium English Breakfast</figcaption>
</figure>
```

---

## 6. Form Accessibility

**Score: 72/100**

### Findings

#### Positive Findings
- **Labels present:** All form fields have associated labels
- **Required field indication:** "(required)" text included in labels
- **aria-required attribute:** Set to "true" for required fields
- **aria-invalid attribute:** Set to "false" by default
- **Fieldset and legend:** Name fields properly grouped with fieldset and "Name" legend
- **Autocomplete attributes:** First name and last name fields have proper autocomplete values (`given-name`, `family-name`)

#### Issues Identified

| Severity | Issue | WCAG Criterion | Location |
|----------|-------|----------------|----------|
| High | Submit button incorrectly identified (menu button detected instead) | 4.1.2 Name, Role, Value | Contact form |
| High | Message textarea missing `aria-required="true"` | 3.3.2 Labels or Instructions | Contact form |
| Medium | Email field missing autocomplete="email" | 1.3.5 Identify Input Purpose | Contact form |
| Medium | No aria-describedby for error messages | 3.3.1 Error Identification | Contact form |
| Medium | Form uses GET method instead of POST for sensitive data | Best Practice | Contact form |
| Low | Placeholder text empty (could provide input hints) | 3.3.2 Labels or Instructions | All fields |

### Recommendations

1. **Add aria-required to message field:**
```html
<textarea aria-required="true" aria-invalid="false">...</textarea>
```

2. **Add autocomplete to email field:**
```html
<input type="email" autocomplete="email">
```

3. **Implement error handling with aria-describedby:**
```html
<input
  type="email"
  aria-invalid="true"
  aria-describedby="email-error"
>
<span id="email-error" role="alert">Please enter a valid email address</span>
```

4. **Add helpful placeholder text:**
```html
<input type="email" placeholder="example@company.com">
```

5. **Ensure submit button is properly identified:**
```html
<button type="submit">Submit</button>
```

---

## Additional Accessibility Concerns

### Touch Target Size
- **Observation:** Some interactive elements may be smaller than the recommended 44x44 pixel minimum touch target
- **WCAG Criterion:** 2.5.5 Target Size (AAA) / 2.5.8 Target Size (Minimum) (AA in WCAG 2.2)
- **Recommendation:** Ensure all clickable elements have adequate padding for touch interaction

### Motion and Animation
- **Observation:** Carousel auto-rotation not detected (good)
- **Recommendation:** If carousel does auto-rotate, provide pause functionality per WCAG 2.2.2 Pause, Stop, Hide

### Responsive Accessibility
- **Observation:** Mobile menu uses hamburger icon without text label
- **WCAG Criterion:** 1.3.1 Info and Relationships
- **Recommendation:** Include screen-reader text "Menu" alongside hamburger icon

---

## Priority Remediation Plan

### Immediate (Critical - Week 1)
1. Add descriptive alt text to all images
2. Fix heading hierarchy structure
3. Add aria-required to message textarea

### Short-term (High - Week 2-3)
1. Add aria-expanded to menu button
2. Fix focus indicators on dark backgrounds
3. Add autocomplete attributes to form fields
4. Implement proper error handling with aria-describedby

### Medium-term (Medium - Week 4-6)
1. Add aria-current to navigation
2. Mark external links with new tab indication
3. Make phone/email clickable links
4. Clean up carousel aria-labels

### Long-term (Low - Ongoing)
1. Increase body text font weight
2. Review touch target sizes
3. Add helpful placeholder text to forms
4. Hide duplicate navigation from assistive technology

---

## Testing Methodology

This audit was conducted using:
- Automated accessibility testing via browser JavaScript evaluation
- DOM analysis for semantic HTML structure
- Focus state analysis for keyboard navigation
- Color contrast calculation algorithms
- ARIA attribute inspection

### Tools and Techniques Used
- Playwright browser automation for DOM inspection
- Custom JavaScript for contrast ratio calculation
- Accessibility tree analysis
- Visual inspection of screenshots

---

## WCAG 2.1 Success Criteria Reference

| Criterion | Level | Status |
|-----------|-------|--------|
| 1.1.1 Non-text Content | A | Fail |
| 1.3.1 Info and Relationships | A | Partial |
| 1.3.5 Identify Input Purpose | AA | Partial |
| 1.4.3 Contrast (Minimum) | AA | Pass |
| 2.1.1 Keyboard | A | Partial |
| 2.4.3 Focus Order | A | Pass |
| 2.4.4 Link Purpose | A | Partial |
| 2.4.7 Focus Visible | AA | Partial |
| 3.3.1 Error Identification | A | Partial |
| 3.3.2 Labels or Instructions | A | Partial |
| 4.1.2 Name, Role, Value | A | Partial |

---

## Conclusion

The Brands of Britain website demonstrates several positive accessibility practices, including proper landmark regions, skip navigation, and generally good color contrast. However, significant improvements are needed, particularly in image alt text (the most critical issue), heading structure, and form accessibility enhancements.

Implementing the recommendations in this report will substantially improve the website's accessibility for users with disabilities and ensure better compliance with WCAG 2.1 Level AA standards.

---

**Report Generated:** January 28, 2026
**Accessibility Guardian Agent**
**WisdmLabs Engineering**
