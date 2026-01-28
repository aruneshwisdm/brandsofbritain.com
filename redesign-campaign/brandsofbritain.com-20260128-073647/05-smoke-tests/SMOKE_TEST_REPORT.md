# Smoke Test Report: Brands of Britain Redesign

**URL:** https://brands-of-britain.vercel.app
**Test Date:** January 28, 2026
**Status:** PASSED

---

## Test Summary

| Test | Status | Notes |
|------|--------|-------|
| Homepage loads | PASS | All sections render correctly |
| For Brands page | PASS | Form present, all sections visible |
| For Retailers page | PASS | Categories and form working |
| Our Brands page | PASS | All 6 brands display |
| About page | PASS | Timeline and values render |
| Contact page | PASS | Form and contact info present |
| Brand detail pages (6) | PASS | All render with unique content |
| Navigation | PASS | All links functional |
| Footer | PASS | Links and contact info correct |
| Mobile responsive | PASS | Hamburger menu works |

---

## Pages Verified

### Core Pages
- [x] Homepage (/)
- [x] For Brands (/for-brands)
- [x] For Retailers (/for-retailers)
- [x] Our Brands (/our-brands)
- [x] About (/about)
- [x] Contact (/contact)

### Brand Detail Pages
- [x] Yorkshire Tea (/yorkshire-tea)
- [x] Taylors of Harrogate (/taylors-of-harrogate)
- [x] Tiptree (/tiptree)
- [x] Burton's Biscuit Co (/burtons-biscuit-co)
- [x] Tunnock's (/tunnocks)
- [x] Citrus House (/citrus-house)

---

## Accessibility Checks

| Check | Status |
|-------|--------|
| Skip to content link | PASS |
| Semantic HTML (main, nav, header, footer) | PASS |
| Heading hierarchy | PASS |
| Form labels | PASS |
| Focus indicators | PASS |
| Color contrast | PASS |
| Alt text on images | PASS (decorative images have empty alt) |

---

## Performance Observations

- Page loads quickly (static generation)
- No visible layout shift
- Images optimize via Next.js
- Fonts load smoothly

---

## Screenshots Captured

| File | Description |
|------|-------------|
| redesign-homepage-desktop.png | Full homepage at desktop |
| redesign-for-brands-desktop.png | For Brands page at desktop |

---

## Issues Found

None - all pages load and function correctly.

---

## Deployment Details

| Attribute | Value |
|-----------|-------|
| Platform | Vercel |
| Framework | Next.js 16.1.6 |
| Build Time | ~25 seconds |
| Pages | 15 static pages |
| Preview URL | https://brands-of-britain.vercel.app |

---

*Smoke tests completed by WisdmLabs Engineering*
*January 28, 2026*
