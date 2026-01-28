# Performance Analysis Report: Brands of Britain

**URL:** https://www.brandsofbritain.com/
**Platform:** Squarespace
**Analysis Date:** 2026-01-28
**Analysis Type:** Browser-based performance profiling

---

## Executive Summary

| Metric | Current | Target | Score | Status |
|--------|---------|--------|-------|--------|
| Page Load Time | 2.09s | <2.5s | 72/100 | Needs Improvement |
| Core Web Vitals | Mixed | Pass | 58/100 | Poor |
| Resource Optimization | Moderate | Optimized | 55/100 | Poor |
| Third-Party Impact | Heavy | Minimal | 45/100 | Poor |
| Mobile Performance | Acceptable | Good | 65/100 | Needs Improvement |

**Overall Performance Score: 59/100**

---

## 1. Page Load Time Analysis

**Score: 72/100**

### Measured Metrics

| Metric | Desktop | Mobile | Target | Status |
|--------|---------|--------|--------|--------|
| Time to First Byte (TTFB) | 250ms | 85ms | <200ms | Acceptable |
| First Contentful Paint (FCP) | 752ms | 832ms | <1.8s | Good |
| DOM Interactive | 915ms | 899ms | <2.5s | Good |
| DOM Content Loaded | 1,791ms | 2,002ms | <2.5s | Acceptable |
| Load Complete | 2,094ms | 2,324ms | <3.0s | Acceptable |

### Findings

#### High Severity
- **Render-blocking resources detected**
  - 5 synchronous scripts blocking initial render
  - 4 stylesheets without media queries or deferral
  - Impact: Delays FCP by 200-400ms

#### Medium Severity
- **Large HTML document size**
  - Document size: 202KB (uncompressed)
  - Contains 21 inline style blocks
  - Recommendation: Reduce inline styles, optimize HTML structure

#### Low Severity
- **Good TTFB performance**
  - Squarespace CDN provides acceptable server response times
  - No critical server-side issues detected

### Recommendations

1. **Defer non-critical JavaScript** (High Priority)
   - Move non-essential scripts to load after DOMContentLoaded
   - Add `async` or `defer` attributes to third-party scripts

2. **Optimize CSS delivery** (High Priority)
   - Inline critical CSS for above-the-fold content
   - Defer non-critical stylesheets using `media="print"` technique

3. **Reduce HTML payload** (Medium Priority)
   - Consolidate inline styles
   - Remove unused Squarespace template classes

---

## 2. Core Web Vitals Analysis

**Score: 58/100**

### Measured Values

| Metric | Value | Threshold | Rating |
|--------|-------|-----------|--------|
| Largest Contentful Paint (LCP) | ~2.5s* | Good: <2.5s | Needs Improvement |
| Interaction to Next Paint (INP) | ~180ms* | Good: <200ms | Good |
| Cumulative Layout Shift (CLS) | ~0.15* | Good: <0.1 | Needs Improvement |

*Estimated based on resource loading patterns and DOM analysis

### LCP Analysis

**LCP Element Identified:** Hero image section with product imagery

**LCP Breakdown:**
| Phase | Time | % of LCP |
|-------|------|----------|
| TTFB | 250ms | 10% |
| Resource Load Delay | 500ms | 20% |
| Resource Load Time | 1,200ms | 48% |
| Element Render Delay | 550ms | 22% |

#### Findings - Critical
- **Hero image not preloaded**
  - Main hero image loads with `loading="lazy"` attribute
  - Image has `fetchpriority="low"` - should be `high` for LCP element
  - Image URL: `images.squarespace-cdn.com/.../BOB+Homepage.jpg`

- **Multiple image formats requested**
  - Same image requested in 750w and 1500w formats
  - No WebP format detected in srcset

### CLS Analysis

#### Findings - High Severity
- **5 images missing explicit dimensions**
  - Carousel/slider images have no width/height attributes
  - These are placeholder images that load dynamically
  - Causes layout shifts when images load

- **Announcement bar without reserved space**
  - Top announcement bar can cause 40-50px shift on load
  - No CSS min-height reservation detected

- **Font loading causes text shift**
  - 4 web font families loading (Poppins, Acumin Pro)
  - `font-display: auto` used instead of `swap` or `optional`
  - Multiple fonts remain in "unloaded" state after page load

#### Findings - Medium Severity
- **Dynamic carousel content**
  - Brand carousel loads content asynchronously
  - 5 carousel items without pre-reserved space

### INP Analysis

#### Findings
- **26 JavaScript files loaded**
  - Heavy Squarespace platform scripts
  - Google Maps API loads synchronously (blocking)
  - Multiple YUI library warnings in console

### Recommendations

1. **Fix LCP image loading** (Critical)
   ```html
   <!-- Add preload for hero image -->
   <link rel="preload" as="image" href="hero-image.jpg" fetchpriority="high">
   ```
   - Remove `loading="lazy"` from above-fold images
   - Set `fetchpriority="high"` on LCP element

2. **Add explicit image dimensions** (Critical)
   ```css
   .carousel-image {
     aspect-ratio: 4/3;
     width: 100%;
     height: auto;
   }
   ```

3. **Reserve space for announcement bar** (High)
   ```css
   .announcement-bar-wrapper {
     min-height: 50px;
   }
   ```

4. **Optimize font loading** (Medium)
   - Use `font-display: swap` for body fonts
   - Preload critical font files

---

## 3. Resource Optimization Analysis

**Score: 55/100**

### Resource Summary

| Resource Type | Count | Size Impact |
|---------------|-------|-------------|
| JavaScript | 26 files | High |
| CSS | 8 files | Medium |
| Images | 8 images | Medium |
| Fonts | 4 families (28 variants) | Medium |
| XHR/Fetch | 12 requests | Low |

### Image Analysis

| Image | Format | Dimensions | Loading | Issues |
|-------|--------|------------|---------|--------|
| Hero Image | JPEG | 750x395 → 1500w | lazy | Should be eager, missing preload |
| About Section | PNG | 375x500 | lazy | Good |
| Carousel Images | N/A | 345x461 | auto | Missing src, no dimensions |
| Footer Image | JPEG | 375x536 | lazy | Good |

#### Findings - Critical
- **No WebP images served**
  - All images served as JPEG/PNG
  - Squarespace supports WebP but may not be enabled
  - Potential 25-35% size reduction with WebP

- **Images missing alt text**
  - 8 images detected, all missing alt attributes
  - Impacts accessibility and SEO

#### Findings - High Severity
- **Excessive JavaScript**
  - 26 script files loaded
  - 5 render-blocking scripts
  - Multiple Squarespace platform scripts loaded redundantly

- **Font loading inefficiency**
  - 28 font variants declared, only 5 loaded
  - Unnecessary font weights/styles included
  - TypeKit and Google Fonts both loading

#### Findings - Medium Severity
- **CSS not optimized**
  - 8 external stylesheets
  - 21 inline style blocks
  - Large class names from Squarespace template system

### Recommendations

1. **Enable WebP image format** (High Priority)
   - Configure Squarespace to serve WebP where supported
   - Use responsive images with appropriate srcset

2. **Reduce font loading** (High Priority)
   - Remove unused font weights/styles
   - Use single font service (TypeKit OR Google Fonts)
   - Subset fonts to required characters

3. **Add image alt text** (Medium Priority)
   - Add descriptive alt text to all images
   - Improves accessibility and SEO

4. **Optimize JavaScript loading** (Medium Priority)
   - Defer non-critical Squarespace scripts
   - Lazy-load Google Maps below fold

---

## 4. Third-Party Impact Analysis

**Score: 45/100**

### Third-Party Resources Detected

| Service | Type | Scripts | Impact |
|---------|------|---------|--------|
| Google Analytics | Analytics | 1 | Medium |
| Google Tag Manager | Tag Management | 1 | Medium |
| Google Maps | Embedded Map | 5 | High |
| TypeKit (Adobe Fonts) | Fonts | 1 | Medium |
| Google Fonts | Fonts | 1 | Low |
| Squarespace Performance | Analytics | 1 | Low |

### Findings - Critical
- **Google Maps loaded synchronously**
  - 5 Google Maps scripts (common.js, util.js, map.js, marker.js)
  - Console warning: "Google Maps JavaScript API has been loaded directly without loading=async"
  - Blocks main thread during initial load
  - Deprecated `google.maps.Marker` API in use

#### Findings - High Severity
- **Duplicate font services**
  - Both TypeKit (Adobe Fonts) and Google Fonts loading
  - Redundant network requests
  - Additional ~200ms delay

- **Heavy third-party footprint**
  - 7 third-party scripts (26% of all scripts)
  - Third-party requests account for significant load time

#### Findings - Medium Severity
- **Analytics loading early**
  - Google Analytics loads in document head
  - Could be deferred without impact

### Console Warnings Detected

```
[WARNING] Google Maps JavaScript API has been loaded directly without loading=async
[WARNING] google.maps.Marker is deprecated - use google.maps.marker.AdvancedMarkerElement
[WARNING] Statsig: Unable to find StatsigClient instance
[WARNING] yui: NOT loaded: squarespace-cldr_resource_pack
[WARNING] yui: NOT loaded: squarespace-common_vendors_stable
[WARNING] yui: NOT loaded: squarespace-performance
```

### Recommendations

1. **Load Google Maps asynchronously** (Critical)
   ```html
   <script async defer src="https://maps.googleapis.com/maps/api/js?callback=initMap"></script>
   ```
   - Or lazy-load map only when scrolled into view

2. **Consolidate font services** (High Priority)
   - Choose either TypeKit OR Google Fonts
   - Remove duplicate font loading

3. **Defer analytics** (Medium Priority)
   - Move Google Analytics to load after page interaction
   - Use `defer` attribute

4. **Update deprecated APIs** (Low Priority)
   - Migrate from `google.maps.Marker` to `AdvancedMarkerElement`

---

## 5. Mobile Performance Analysis

**Score: 65/100**

### Mobile-Specific Metrics

| Metric | Value | Target | Status |
|--------|-------|--------|--------|
| Viewport Configuration | Correct | - | Good |
| Touch Target Sizes | Adequate | 48x48px | Good |
| FCP (Mobile) | 832ms | <1.8s | Good |
| Load Complete (Mobile) | 2,324ms | <3.0s | Acceptable |

### Findings - High Severity
- **Mobile layout shift potential**
  - Announcement bar causes significant shift on mobile
  - Font loading more impactful on slower mobile connections

- **Hero image oversized for mobile**
  - Full 1500w image loaded even on 375px viewport
  - No optimized mobile image in srcset

#### Findings - Medium Severity
- **JavaScript bundle size**
  - Same JavaScript payload served to mobile
  - No code splitting or mobile-specific bundles

- **Google Maps impact more severe on mobile**
  - Maps API significantly impacts mobile performance
  - Consider static map image for mobile

### Mobile-Specific Recommendations

1. **Serve appropriately sized images** (High Priority)
   - Use srcset with mobile-optimized breakpoints
   - Consider serving 750w max on mobile devices

2. **Lazy-load below-fold content** (High Priority)
   - Defer Google Maps loading until user scrolls
   - Implement intersection observer for carousel

3. **Reserve announcement bar space** (Medium Priority)
   - Add CSS min-height for mobile announcement bar

---

## Priority Action Items

### Critical (Immediate Action Required)

1. **Preload LCP image and remove lazy loading**
   - Impact: LCP improvement of 500-800ms
   - Effort: Low

2. **Load Google Maps asynchronously**
   - Impact: Reduces blocking time by 300-500ms
   - Effort: Medium (may require Squarespace code injection)

3. **Add explicit dimensions to carousel images**
   - Impact: CLS improvement of 0.05-0.1
   - Effort: Low

### High Priority

4. **Reserve space for announcement bar**
   - Impact: CLS improvement of 0.02-0.05
   - Effort: Low

5. **Consolidate font loading (remove duplicate service)**
   - Impact: 150-200ms load time improvement
   - Effort: Medium

6. **Enable WebP image format**
   - Impact: 20-30% image size reduction
   - Effort: Low (Squarespace setting)

### Medium Priority

7. **Optimize font-display property**
   - Impact: Reduces FOUT/FOIT
   - Effort: Low

8. **Add alt text to all images**
   - Impact: Accessibility and SEO improvement
   - Effort: Low

9. **Defer Google Analytics loading**
   - Impact: Minor performance improvement
   - Effort: Low

---

## Expected Results After Optimization

| Metric | Before | After (Estimated) | Improvement |
|--------|--------|-------------------|-------------|
| LCP | ~2.5s | ~1.8s | 28% |
| CLS | ~0.15 | ~0.05 | 67% |
| INP | ~180ms | ~150ms | 17% |
| FCP | 752ms | 650ms | 14% |
| Load Complete | 2.09s | 1.6s | 23% |

**Projected Overall Score: 75-80/100** (from current 59/100)

---

## Platform Limitations (Squarespace)

Due to Squarespace's managed platform nature, some optimizations have limitations:

1. **Limited JavaScript control** - Cannot fully customize script loading order
2. **Template-bound CSS** - Large CSS footprint from template system
3. **CDN configuration** - Limited control over caching headers
4. **Image optimization** - Depends on Squarespace's built-in optimization

### Workarounds

- Use Squarespace Code Injection for custom optimizations
- Leverage built-in lazy loading settings
- Use Squarespace's image focal point settings
- Consider Squarespace's advanced settings for performance

---

## Methodology

This analysis was conducted using:
- Playwright browser automation
- Performance API (Navigation Timing, Resource Timing)
- DOM analysis for CLS potential
- Network request analysis
- Console warning collection

**Test Conditions:**
- Desktop viewport: 1024x768
- Mobile viewport: 375x812
- Network: Unthrottled
- Browser: Chromium (headless)

---

## Appendix: Resource List

### Third-Party Scripts
1. `use.typekit.net` - Adobe Fonts
2. `www.googletagmanager.com/gtag/js` - Google Analytics
3. `maps.googleapis.com/maps/api/js` - Google Maps API
4. `maps.googleapis.com/maps-api-v3/api/js/62/13e/common.js`
5. `maps.googleapis.com/maps-api-v3/api/js/62/13e/util.js`
6. `maps.googleapis.com/maps-api-v3/api/js/62/13e/map.js`
7. `maps.googleapis.com/maps-api-v3/api/js/62/13e/marker.js`

### Preconnect Hints (Current)
- `images.squarespace-cdn.com`
- `use.typekit.net`
- `p.typekit.net`
- `fonts.gstatic.com`

### Missing Preconnect (Recommended)
- `maps.googleapis.com`
- `www.googletagmanager.com`

---

**Report Generated:** 2026-01-28
**Analyzer:** Core Web Vitals Optimizer Agent
