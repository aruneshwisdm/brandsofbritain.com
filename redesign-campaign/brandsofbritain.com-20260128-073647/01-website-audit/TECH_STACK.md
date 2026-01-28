# Tech Stack Analysis: Brands of Britain

---

## Platform

| Attribute | Value |
|-----------|-------|
| **CMS** | Squarespace |
| **Template** | Custom Squarespace template |
| **Hosting** | Squarespace CDN |

---

## Frontend Technologies

### Fonts
| Service | Fonts | Status |
|---------|-------|--------|
| Adobe TypeKit | Acumin Pro | Active |
| Google Fonts | Poppins | Active |
| System Fonts | Sans-serif fallback | Backup |

**Issue:** Duplicate font services loading - recommend consolidating to one.

### JavaScript
- **Framework:** Squarespace's proprietary YUI-based system
- **Scripts:** 26 JavaScript files loaded
- **Notable Libraries:**
  - Google Analytics (gtag.js)
  - Google Tag Manager
  - Google Maps API (5 scripts)
  - Statsig (performance monitoring)
  - Squarespace Performance monitoring

### CSS
- **Stylesheets:** 8 external, 21 inline style blocks
- **Approach:** Template-based with Squarespace class system
- **Issues:** Large CSS footprint from template system

---

## Third-Party Services

| Service | Purpose | Scripts | Impact |
|---------|---------|---------|--------|
| Google Analytics | Analytics | 1 | Medium |
| Google Tag Manager | Tag management | 1 | Medium |
| Google Maps | Embedded map | 5 | **High** (blocking) |
| Adobe TypeKit | Fonts | 1 | Medium |
| Google Fonts | Fonts | 1 | Low |
| Squarespace | Platform analytics | 1 | Low |
| Statsig | Performance | 1 | Low |

---

## CDN & Assets

### Image Delivery
- **CDN:** images.squarespace-cdn.com
- **Formats:** JPEG, PNG (no WebP detected)
- **Responsive:** srcset with 750w, 1500w variants
- **Issues:**
  - Hero image has incorrect lazy loading
  - No WebP format serving

### Static Assets
- **CSS:** static1.squarespace.com
- **JS:** static1.squarespace.com
- **Caching:** Squarespace-managed

---

## Performance Characteristics

### Load Metrics
| Metric | Value | Target |
|--------|-------|--------|
| TTFB | 250ms | <200ms |
| FCP | 752ms | <1.8s |
| LCP | ~2.5s | <2.5s |
| CLS | ~0.15 | <0.1 |
| Load Complete | 2.09s | <3.0s |

### Resource Summary
| Type | Count | Notes |
|------|-------|-------|
| JavaScript | 26 files | Heavy |
| CSS | 8 files + 21 inline | Medium |
| Images | 8 | Missing alt text |
| Fonts | 4 families (28 variants) | Excessive |
| XHR/Fetch | 12 requests | Normal |

---

## Platform Limitations

Squarespace's managed platform limits certain optimizations:

1. **Limited JavaScript control** - Cannot fully customize script loading
2. **Template-bound CSS** - Large CSS footprint inherent to platform
3. **CDN configuration** - No control over caching headers
4. **Image optimization** - Depends on Squarespace's settings
5. **No server-side rendering control** - Platform-managed

### Workarounds Available
- Code Injection blocks for custom scripts/styles
- Built-in lazy loading settings
- Image focal point configuration
- Advanced performance settings in admin

---

## Recommendations for Redesign

### If Staying on Squarespace
1. Use Code Injection to optimize loading
2. Enable WebP in Squarespace settings
3. Consolidate to single font service
4. Defer Google Maps loading via custom script

### If Moving to Custom Platform (Recommended)
1. **Framework:** Next.js for performance
2. **Hosting:** Vercel for CDN and optimization
3. **CMS:** Headless (Sanity/Contentful) for content management
4. **Benefits:**
   - Full control over performance
   - Modern build tooling
   - Better Core Web Vitals
   - Custom design system

---

## Current vs. Optimal Stack

| Aspect | Current | Optimal |
|--------|---------|---------|
| Platform | Squarespace | Next.js + Vercel |
| Fonts | 2 services | 1 self-hosted |
| Images | JPEG/PNG | WebP/AVIF |
| Maps | Sync loading | Async/lazy |
| Analytics | Blocking | Deferred |
| CSS | Template bloat | Tailwind (optimized) |
| JS | 26 files | Bundled & split |
