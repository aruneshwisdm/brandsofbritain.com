# Redesign Proposal: Brands of Britain

**URL:** https://www.brandsofbritain.com/
**Date:** January 28, 2026
**Status:** Ready for Build

---

## Executive Summary

This proposal outlines a complete website redesign for Brands of Britain, transforming their current Squarespace site (62/100) into a modern Next.js application targeting 85/100.

### Key Changes

| Aspect | Current | Proposed |
|--------|---------|----------|
| Platform | Squarespace | Next.js + Vercel |
| Navigation | Generic | Audience-first (Brands/Retailers) |
| Design | Template black/white | Heritage premium (burgundy/navy/gold) |
| Performance | LCP ~2.5s | LCP <2.0s |
| Accessibility | 68/100 | 90+/100 |

---

## Site Architecture

### Current Structure (12 pages)
```
/                    Homepage
/about               About
/services            Services
/our-brands          Brand Listing
/work-with-us        Contact
/careers             Careers (excluded from redesign)
/yorkshire-tea       Brand Detail
/taylors-of-harrogate Brand Detail
/tiptree             Brand Detail
/burtons-biscuit-co  Brand Detail
/citrus-house        Brand Detail
/tunnocks            Brand Detail
```

### Proposed Structure (11 pages)
```
/                    Homepage (redesigned)
/for-brands          NEW - UK Brand Landing
/for-retailers       NEW - US Retailer Landing
/our-brands          Brand Portfolio (redesigned)
/about               About (redesigned)
/contact             Contact (redesigned from work-with-us)
/yorkshire-tea       Brand Detail (template)
/taylors-of-harrogate Brand Detail (template)
/tiptree             Brand Detail (template)
/burtons-biscuit-co  Brand Detail (template)
/tunnocks            Brand Detail (template)
/citrus-house        Brand Detail (template)
```

**Note:** Careers page excluded from redesign scope.

---

## Page Specifications

### 1. Homepage (/)

**Purpose:** Primary entry point with audience-first navigation

**Sections:**
1. **Hero** - Split CTA for Brands/Retailers, trust badge "24 Years"
2. **Trust Strip** - Brand logo carousel
3. **Value Props** - 3-card grid (Sales, Logistics, Partnerships)
4. **Featured Brands** - 6-brand showcase
5. **Testimonial** - Featured quote on navy background
6. **Final CTA** - Split cards for audiences

**Key Changes:**
- Fix broken hero imagery
- Add distinct paths for two audiences
- Add social proof elements
- Implement hover states on all interactive elements

---

### 2. For Brands (/for-brands) - NEW

**Purpose:** Dedicated landing page for UK brand owners

**Sections:**
1. **Hero** - "Bring Your Brand to America" with navy overlay
2. **The Challenge** - Why US market entry is complex
3. **Our Approach** - 5-step visual process
4. **What's Included** - 6-item icon grid
5. **Success Stories** - Case study previews
6. **Contact Form** - Qualified lead capture

**Key Features:**
- Answers brand owner questions prominently
- Visual process diagram
- Form with product category selector

---

### 3. For Retailers (/for-retailers) - NEW

**Purpose:** Dedicated landing page for US retail buyers

**Sections:**
1. **Hero** - "Premium British Products" with burgundy overlay
2. **Why British** - Market opportunity stats
3. **Product Categories** - Visual category grid
4. **How It Works** - 3-step ordering process
5. **Why Us** - Benefits checklist
6. **Catalog Request Form** - Lead capture

**Key Features:**
- Answers retailer questions prominently
- Category-organized product browsing
- Simple catalog request flow

---

### 4. Our Brands (/our-brands)

**Purpose:** Showcase brand portfolio with filtering

**Sections:**
1. **Hero** - Simple headline
2. **Brand Grid** - Filterable by category
3. **CTA Banner** - Path to partnership

**Key Changes:**
- Fix broken brand card images
- Add category filtering
- Rich hover states with brand info
- Clear CTAs for both audiences

---

### 5. Brand Detail Pages (6 pages)

**Purpose:** Showcase individual brand stories and products

**Template Sections:**
1. **Hero** - Brand logo + hero image
2. **Brand Story** - Heritage narrative
3. **Products** - Product carousel
4. **CTA Section** - Stock/Partner options

**Brands:**
- Yorkshire Tea
- Taylors of Harrogate
- Tiptree
- Burton's Biscuit Co
- Tunnock's
- Citrus House

---

### 6. About (/about)

**Purpose:** Company story and credibility

**Sections:**
1. **Hero** - "24 Years of Excellence" on navy
2. **Story** - Founding narrative
3. **Timeline** - Key milestones
4. **Values** - 3-card grid
5. **CTA Banner** - Partnership invitation

**Key Changes:**
- Add company timeline
- Emphasize family-owned story
- Visual milestone markers

---

### 7. Contact (/contact)

**Purpose:** Unified contact point with inquiry routing

**Sections:**
1. **Hero** - Simple invitation
2. **Contact Split** - Form + Info side-by-side

**Form Improvements:**
- Inquiry type selector ("I am a...")
- Conditional routing
- Company field required
- Clear success messaging
- Response time expectation

---

## Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary (Burgundy) | #722F37 | CTAs, headers, brand elements |
| Secondary (Navy) | #1E3A5F | Hero overlays, accents |
| Accent (Gold) | #CFB53B | Highlights, badges |
| Background | #FAFAF8 | Page backgrounds |
| Surface | #FFFFFF | Cards, sections |
| Text Primary | #2D2D2D | Body text |
| Text Secondary | #5A5A5A | Subtext |
| Border | #E5E5E3 | Dividers, borders |

### Typography

| Element | Size | Weight |
|---------|------|--------|
| Hero | clamp(2.5rem, 5vw, 4rem) | 700 |
| H1 | clamp(2rem, 4vw, 3rem) | 700 |
| H2 | clamp(1.5rem, 3vw, 2.25rem) | 600 |
| H3 | clamp(1.25rem, 2.5vw, 1.75rem) | 600 |
| Body | 1rem | 400 |
| Caption | 0.875rem | 500 |

**Font:** Plus Jakarta Sans (self-hosted)

### Components

| Component | Style |
|-----------|-------|
| Primary Button | Burgundy bg, white text, 8px radius |
| Secondary Button | Transparent, burgundy border, hover fill |
| Card | White bg, subtle border, 12px radius, hover shadow |
| Input | White bg, border focus to burgundy, 8px radius |

---

## Technical Implementation

### Stack
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Hosting:** Vercel
- **Images:** next/image with WebP optimization
- **Forms:** React Hook Form + Zod validation
- **Analytics:** Deferred GA4

### Performance Targets

| Metric | Target |
|--------|--------|
| LCP | <2.0s |
| FID | <100ms |
| CLS | <0.1 |
| Lighthouse Performance | >90 |
| Lighthouse Accessibility | >90 |

### Accessibility Requirements

- WCAG 2.1 AA compliance
- All images with descriptive alt text
- Proper heading hierarchy (H1 → H2 → H3)
- Keyboard navigable
- Visible focus indicators
- Form error handling with aria-describedby
- Skip to content link

---

## Content Requirements

### Images Needed

| Image | Description | Size |
|-------|-------------|------|
| hero-products-*.jpg | Product collage images | 1200x800 |
| brands-hero.jpg | For Brands page hero | 1920x1080 |
| retailers-hero.jpg | For Retailers page hero | 1920x1080 |
| category-*.jpg | Category images (4) | 600x400 |
| [brand]-hero.jpg | Brand hero images (6) | 1200x800 |
| [brand]-story.jpg | Brand story images (6) | 800x600 |
| about-story.jpg | About page story | 800x600 |

### Copy Needed

| Section | Length | Placeholder OK? |
|---------|--------|-----------------|
| Homepage hero | 2 sentences | Yes |
| Value prop cards | 3 x 50 words | Yes |
| For Brands process | 5 x 25 words | Yes |
| For Retailers benefits | 6 bullet points | Yes |
| Brand stories | 6 x 100 words | Yes |
| About narrative | 200 words | Yes |
| Testimonial quote | 50 words | Yes |

---

## Build Priority

### Phase 1: Core Pages
1. Homepage
2. For Brands
3. For Retailers
4. Contact

### Phase 2: Portfolio
5. Our Brands
6. Brand Detail Template
7. Individual Brand Pages (6)

### Phase 3: Supporting
8. About

---

## Success Criteria

### Score Improvement

| Category | Current | Target |
|----------|---------|--------|
| Design Quality | 58 | 85 |
| UX Flow | 53 | 80 |
| Performance | 59 | 80 |
| Accessibility | 68 | 90 |
| Responsive | 72 | 90 |
| **Overall** | **62** | **85** |

### Competitive Advantage
- From 3.4/5 to 4.5/5 design quality
- 1.6-point advantage over direct competitors

---

## Deliverables

1. Deployed preview site on Vercel
2. Source code (Next.js project)
3. Before/after screenshot comparison
4. Performance audit report

---

*Proposal prepared by WisdmLabs Engineering*
*January 28, 2026*
