# Website Audit Report: Brands of Britain

**URL:** https://www.brandsofbritain.com/
**Audit Date:** January 28, 2026
**Platform:** Squarespace
**Pages Audited:** 12

---

## Executive Summary

| Category | Score | Status |
|----------|-------|--------|
| **Design Quality** | 58/100 | Needs Improvement |
| **UX Flow** | 53/100 | Poor |
| **Performance** | 59/100 | Needs Improvement |
| **Accessibility** | 68/100 | Needs Improvement |
| **Responsive Design** | 72/100 | Acceptable |
| **Overall** | **62/100** | **Grade D** |

### Verdict

Brands of Britain's website has significant design and UX issues that undermine its premium brand positioning. While the site has solid foundations (good contrast, responsive layout, proper landmarks), critical problems with image loading, lack of audience-specific navigation, and missing social proof create friction for B2B prospects.

**Key Opportunity:** Direct competitors score only 2.85/5 on design quality. A redesign targeting 4.5/5 would create substantial competitive differentiation in an industry with consistently underwhelming digital presence.

---

## Pages Audited

| Page | URL | Type |
|------|-----|------|
| Home | / | Homepage |
| About | /about | Company Info |
| Services | /services | Services |
| Our Brands | /our-brands | Brand Listing |
| Work With Us | /work-with-us | Contact |
| Careers | /careers | Jobs |
| Taylors of Harrogate | /taylors-of-harrogate | Brand Detail |
| Yorkshire Tea | /yorkshire-tea | Brand Detail |
| Tiptree | /tiptree | Brand Detail |
| Burton's Biscuit Co | /burtons-biscuit-co | Brand Detail |
| Citrus House | /citrus-house | Brand Detail |
| Tunnock's | /tunnocks | Brand Detail |

---

## Critical Issues (Must Fix)

### 1. Homepage Hero Images Not Loading
**Category:** Design | **Impact:** First Impression

The desktop homepage displays massive empty white space where hero product imagery should appear. This severely damages the first impression and undermines the premium positioning claim.

**Evidence:** Desktop screenshot shows blank hero area
**Fix:** Investigate image loading, remove lazy loading from above-fold images

### 2. No Audience-Specific Navigation
**Category:** UX | **Impact:** Conversion

Both B2B audiences (UK brands seeking US market entry AND US retailers seeking products) share the same generic navigation path with no differentiation. This creates confusion and friction.

**Evidence:** Navigation offers Home, About, Services, Our Brands, Work With Us - no "For Brands" or "For Retailers" paths
**Fix:** Create dedicated entry points and journeys for each audience

### 3. Services Page Has No CTA
**Category:** UX | **Impact:** Conversion Funnel

Users who navigate to the Services page reach a dead end with no clear call-to-action. The page describes Sales, Marketing, and Operations services but offers no way to inquire or proceed.

**Evidence:** Services page screenshot shows no CTA button
**Fix:** Add "Discuss Your Brand" or "Request Consultation" CTA

### 4. All Images Missing Alt Text
**Category:** Accessibility | **Impact:** WCAG Compliance

ALL 8 images across the site have empty alt attributes, violating WCAG 1.1.1 Non-text Content. This makes the site inaccessible to screen reader users.

**Evidence:** Accessibility audit found alt="" on all images
**Fix:** Add descriptive alt text to all meaningful images

### 5. LCP Image Performance Issue
**Category:** Performance | **Impact:** Core Web Vitals

The hero image (LCP element) loads with `loading="lazy"` and `fetchpriority="low"`, significantly delaying the Largest Contentful Paint metric.

**Evidence:** Performance analysis found incorrect image attributes
**Fix:** Set fetchpriority="high" and remove lazy loading from above-fold images

### 6. Brand Cards Showing Empty Content
**Category:** Design | **Impact:** Core Value Proposition

The brand showcase cards on the Our Brands page appear to have missing or failing images, showing only labels on empty backgrounds.

**Evidence:** Our Brands screenshot shows incomplete brand cards
**Fix:** Ensure brand images load correctly, add fallback styling

---

## High Priority Issues

| # | Issue | Category | Score Impact |
|---|-------|----------|--------------|
| 1 | No hover states or micro-interactions | Design | -8 |
| 2 | Monochromatic palette lacks brand identity | Design | -6 |
| 3 | Inconsistent section spacing (40px-150px) | Design | -7 |
| 4 | No case studies or success stories | UX | -10 |
| 5 | Generic "Read More" CTAs | UX | -5 |
| 6 | Contact form lacks inquiry type selector | UX | -6 |
| 7 | Google Maps loaded synchronously | Performance | -8 |
| 8 | Heading hierarchy issues | Accessibility | -5 |
| 9 | Excessive line lengths at desktop (121 chars) | Responsive | -4 |
| 10 | Hamburger menu at 768px tablet | Responsive | -4 |

---

## Score Breakdown

### Design Quality: 58/100

| Subcategory | Score |
|-------------|-------|
| Typography | 52 |
| Color Palette | 65 |
| Layout & Spacing | 48 |
| Visual Hierarchy | 55 |
| Imagery | 72 |
| Brand Presentation | 60 |
| Modern Patterns | 54 |

**Top Issues:**
- Homepage hero appears broken with massive empty space
- No hover states on any interactive elements
- Spacing varies dramatically with no system
- Plain text logo with no British heritage visual identity

### UX Flow: 53/100

| Subcategory | Score |
|-------------|-------|
| Navigation Clarity | 62 |
| User Journey Mapping | 48 |
| CTA Effectiveness | 45 |
| Information Architecture | 58 |
| Form UX | 52 |
| Content Scannability | 55 |

**Top Issues:**
- No audience-specific paths (brands vs retailers)
- Services page dead end (no CTA)
- Generic contact form misses qualifying info
- No social proof (testimonials, case studies)
- Dense paragraph text without visual breaks

### Performance: 59/100

| Subcategory | Score |
|-------------|-------|
| Page Load Time | 72 |
| Core Web Vitals | 58 |
| Resource Optimization | 55 |
| Third-Party Impact | 45 |
| Mobile Performance | 65 |

**Top Issues:**
- LCP image incorrectly lazy loaded
- Google Maps blocking main thread
- Duplicate font services (TypeKit + Google Fonts)
- 5 render-blocking scripts
- No WebP images served

### Accessibility: 68/100

| Subcategory | Score |
|-------------|-------|
| Color Contrast | 85 |
| Keyboard Navigation | 70 |
| Screen Reader | 60 |
| Focus Indicators | 75 |
| Image Alt Text | 35 |
| Form Accessibility | 72 |

**Top Issues:**
- ALL images have empty alt text (critical)
- Heading hierarchy incorrect (H3 where H4 needed)
- Phone/email not marked as links
- External links lack new tab indication

### Responsive Design: 72/100

| Subcategory | Score |
|-------------|-------|
| Mobile Layout | 72 |
| Tablet Layout | 68 |
| Desktop Layout | 75 |
| Breakpoint Transitions | 65 |
| Touch Targets | 70 |
| Content Reflow | 85 |

**Top Issues:**
- Hero images fail across breakpoints
- Line lengths exceed 120 chars at desktop
- Hamburger menu showing at 768px tablet
- Touch targets below 44px requirement

---

## Positive Findings

Despite the issues, several elements work well:

1. **Excellent color contrast** - 21:1 ratio for primary text far exceeds WCAG requirements
2. **Skip to Content link** - Present and functional for keyboard users
3. **Proper landmark regions** - Semantic HTML with main, nav, header, footer
4. **Good product photography** - High-quality images where they load
5. **No horizontal scroll** - Content reflows properly at all breakpoints
6. **Clear B2B positioning** - "20+ years experience" messaging is present
7. **Partner brand presentation** - Individual brand pages showcase partner identity well

---

## Competitive Position

| Competitor | Design Score | Gap vs BoB |
|------------|-------------|------------|
| BWI Imports | 3.1/5 | +0.3 |
| LBB Imports | 2.6/5 | +0.8 |
| British Food Depot | 3.6/5 | -0.2 |
| **Brands of Britain** | **3.4/5** | - |
| **Industry Average** | 3.05/5 | +0.35 |

**Opportunity:** Direct B2B competitors have significantly dated websites. A modern redesign targeting 4.5/5 would create a 1.6-point advantage over direct competitors.

---

## Improvement Targets

| Category | Current | Target | Improvement |
|----------|---------|--------|-------------|
| Design Quality | 58 | 85 | +27 |
| UX Flow | 53 | 80 | +27 |
| Performance | 59 | 80 | +21 |
| Accessibility | 68 | 90 | +22 |
| Responsive | 72 | 90 | +18 |
| **Overall** | **62** | **85** | **+23** |

---

## Recommended Next Steps

### Immediate (Critical)
1. Fix hero image loading issue
2. Add alt text to all images
3. Add primary CTA to homepage and Services page
4. Fix LCP image performance

### Short-term (High Priority)
1. Create audience-specific navigation paths
2. Add case studies/success stories
3. Improve contact form with inquiry type
4. Add hover states to all interactive elements
5. Load Google Maps asynchronously

### Medium-term
1. Develop brand color palette with British heritage
2. Implement consistent spacing system
3. Create product catalog for brand pages
4. Add testimonials and social proof
5. Optimize typography and line lengths

---

## Files Generated

| File | Description |
|------|-------------|
| `audit-data.json` | Machine-readable audit data |
| `DESIGN_ANALYSIS.md` | Detailed design quality analysis |
| `UX_ANALYSIS.md` | User experience flow analysis |
| `PERFORMANCE_REPORT.md` | Performance metrics and recommendations |
| `ACCESSIBILITY_REPORT.md` | WCAG compliance assessment |
| `RESPONSIVE_REPORT.md` | Responsive design validation |
| `screenshots/` | Page screenshots at multiple viewports |

---

*Audit completed by WisdmLabs Engineering Audit Suite*
*January 28, 2026*
