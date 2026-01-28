# Design Brief: Brands of Britain Redesign

**Client:** Brands of Britain, LLC
**URL:** https://www.brandsofbritain.com/
**Date:** January 28, 2026
**Prepared by:** WisdmLabs Engineering

---

## Strategic Hypothesis

> **We believe** UK brand owners and US retail buyers visiting brandsofbritain.com **are trying to** evaluate a trusted US market entry partner **but are frustrated by** broken imagery, lack of audience-specific paths, missing proof points, and dead-end service pages **that fail to** inspire confidence or guide them toward partnership.

---

## The Problem

Brands of Britain is a 24-year veteran in British food & beverage distribution to the US market. Their current website fails to communicate this expertise:

| Issue | Impact |
|-------|--------|
| Broken hero imagery | Destroys first impression |
| Generic navigation | Confuses two distinct audiences |
| No case studies | Can't prove ROI |
| Services dead-end | Loses qualified traffic |
| Template feel | Undermines premium positioning |

**Current Score: 62/100 (Grade D)**

---

## The Opportunity

Direct competitors score poorly on digital presence:

| Competitor | Design Score |
|------------|-------------|
| BWI Imports | 3.1/5 |
| LBB Imports | 2.6/5 |
| **Brands of Britain (current)** | **3.4/5** |
| **Target** | **4.5/5** |

A modern redesign creates **1.6-point competitive advantage** in an industry with consistently underwhelming websites.

---

## Design Principles

### 1. Heritage-Forward Premium
Lead with British heritage visual identity while maintaining B2B professionalism.

**Color Palette:**
- Primary: Deep Burgundy (#722F37)
- Secondary: Navy (#1E3A5F)
- Accent: British Gold (#CFB53B)
- Neutral: Warm White (#FAFAF8)
- Text: Charcoal (#2D2D2D)

**Typography:**
- Headings: Plus Jakarta Sans (700, 600)
- Body: Plus Jakarta Sans (400, 500)
- Scale: 1.25 modular with fluid clamp()

### 2. Audience-First Navigation
Distinct entry points from first scroll:

```
[HERO]
   |
   +-- "For Brands" --> Brand Partnership Journey
   |
   +-- "For Retailers" --> Product Sourcing Journey
```

### 3. Proof at Every Turn
Embed credibility throughout:
- 24-year badge in header
- Brand logo strip on homepage
- Metrics: "X brands launched, Y retail partners"
- Testimonial snippets on every page

### 4. Clear Conversion Corridors
Every page ends with obvious next step:

| Page | Primary CTA |
|------|-------------|
| Home | "Explore Partnership" / "Browse Products" |
| For Brands | "Discuss Your Brand" |
| For Retailers | "Request Catalog" |
| Our Brands | "Partner With Us" |
| About | "Start Conversation" |

### 5. Technical Excellence
Modern stack enables performance targets:

| Metric | Current | Target |
|--------|---------|--------|
| LCP | ~2.5s | <2.0s |
| CLS | ~0.15 | <0.1 |
| Lighthouse | ~60 | >90 |
| Accessibility | 68 | 90+ |

---

## Target Audiences

### Primary: UK Brand Owners

**Profile:** Founder or VP at British F&B brand seeking US expansion

**Key Questions:**
1. Can they actually get my products into US retailers?
2. What's their track record with brands like mine?
3. What will the partnership involve?
4. How long does US market entry take?

**Journey:** Home → For Brands → Our Approach → Success Stories → Partner Form

**CTAs:** "Explore Our Approach" → "See Success Stories" → "Discuss Your Brand"

---

### Secondary: US Retail Buyers

**Profile:** Category manager at specialty grocery or hospitality buyer

**Key Questions:**
1. What premium British products can I source?
2. Are these products already in my competitors' stores?
3. What are minimum order requirements?
4. How quickly can you ship?

**Journey:** Home → For Retailers → Brand Portfolio → Product Catalog → Contact

**CTAs:** "Browse Our Brands" → "Request Catalog" → "Contact Wholesale"

---

## Page Structure

### Homepage
1. **Hero**: Split CTA for Brands/Retailers, hero product imagery, trust badges
2. **Trust Strip**: Brand logos carousel, "24 Years" badge
3. **Value Prop**: 3-column cards (Sales, Marketing, Logistics)
4. **Featured Brands**: 6-brand grid with hover
5. **Social Proof**: Testimonial carousel
6. **Final CTA**: "Ready to Partner?"

### For Brands (NEW)
1. **Hero**: "Bring Your Brand to America"
2. **The Challenge**: Why US market entry is hard
3. **Our Approach**: Visual process steps
4. **What's Included**: Service scope cards
5. **Success Stories**: 2-3 case study previews
6. **CTA**: "Discuss Your Brand"

### For Retailers (NEW)
1. **Hero**: "Premium British Products for Your Shelves"
2. **Why British**: Market opportunity data
3. **Our Portfolio**: Category-organized brands
4. **How It Works**: Ordering process
5. **CTA**: "Request Product Catalog"

### Our Brands
1. **Hero**: "The Best of Britain"
2. **Category Filter**: Tea, Preserves, Biscuits, Beverages
3. **Brand Grid**: Rich cards with imagery
4. **CTA**: "Looking for a specific brand?"

### Brand Detail Pages (6)
1. **Hero**: Brand hero image, logo
2. **Story**: Brand heritage paragraph
3. **Products**: Product gallery/carousel
4. **Availability**: Where to find (retailers)
5. **CTA**: "Partner with this brand" / "Request wholesale"

### About
1. **Hero**: "24 Years of British Excellence"
2. **Timeline**: Company history milestones
3. **Leadership**: Team photos/bios
4. **Values**: What drives us
5. **CTA**: "Start Conversation"

### Services (→ Our Approach)
1. **Hero**: "End-to-End US Market Entry"
2. **Process**: Visual journey from UK to US shelf
3. **Services**: Sales, Marketing, Logistics, Warehousing
4. **FAQ**: Common partnership questions
5. **CTA**: "Discuss Your Needs"

### Work With Us (→ Contact)
1. **Hero**: "Let's Talk Partnership"
2. **Form**: Inquiry type selector, conditional fields
3. **Contact Info**: Phone, email, address
4. **Map**: Office location
5. **Expectations**: Response time, next steps

---

## Content Requirements

### Must Have (Placeholder if needed)
- [ ] Brand hero images (high-res product photography)
- [ ] Company leadership photos
- [ ] At least 2 case study stories
- [ ] 3+ testimonial quotes
- [ ] Partnership process diagram
- [ ] Product category images

### Placeholder Copy Guidance
If real content unavailable, create compelling placeholder that matches:
- Tone: Professional, confident, heritage-proud
- Length: Concise B2B copy (scannable)
- Claims: Based on audit findings (24 years, exclusive importer, etc.)

---

## Technical Specification

### Stack
| Component | Choice |
|-----------|--------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Hosting | Vercel |
| Images | next/image (WebP/AVIF) |
| Fonts | Plus Jakarta Sans (self-hosted) |
| Forms | React Hook Form + Zod |
| Analytics | Deferred GA4 |

### Performance Budget
| Resource | Budget |
|----------|--------|
| JavaScript | <150KB |
| CSS | <50KB |
| Largest Image | <200KB |
| Total Page Weight | <1MB |
| TTFB | <200ms |

### Accessibility
- WCAG 2.1 AA compliance
- All images with descriptive alt text
- Proper heading hierarchy
- Keyboard navigable
- Focus indicators visible
- Form error handling with aria

---

## Success Metrics

### Score Improvement

| Category | Current | Target | Improvement |
|----------|---------|--------|-------------|
| Design Quality | 58 | 85 | +27 |
| UX Flow | 53 | 80 | +27 |
| Performance | 59 | 80 | +21 |
| Accessibility | 68 | 90 | +22 |
| Responsive | 72 | 90 | +18 |
| **Overall** | **62** | **85** | **+23** |

### Competitive Position
- From: 3.4/5 (slightly above industry average)
- To: 4.5/5 (1.6 points above next competitor)

---

## Deliverables

1. **Deployed Preview Site** on Vercel
2. **Before/After Screenshots** at 3 viewports
3. **Performance Report** with Lighthouse scores
4. **Source Code** (if requested)

---

## Timeline

| Phase | Deliverable |
|-------|-------------|
| Hypothesis | This document |
| Redesign Spec | Detailed page-by-page specification |
| Build | Next.js implementation |
| Deploy | Vercel preview URL |
| Verify | Smoke tests + comparison |
| Package | Complete campaign materials |

---

*Design Brief prepared by WisdmLabs Engineering*
*January 28, 2026*
