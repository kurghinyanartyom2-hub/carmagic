# Security Summary

**Reviewed Files**: 34
**Issues Resolved**: 8

### Issues Resolved
| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Vulnerable Spreadsheet Dependency | `package.json` & `src/services/excelService.ts` | 27, 1 | Used `xlsx@0.18.5`, which carries unpatched Prototype Pollution and ReDoS advisories. | High | Fixed | Replaced `xlsx` with `read-excel-file/browser` and `write-excel-file/browser`, plus a bounded RFC-4180 CSV parser ignoring `__proto__`/`constructor`/`prototype` headers. |
| Spreadsheet Formula Injection & Upload DoS | `src/services/excelService.ts` | 15, 50, 249 | Exported values starting with `=`, `+`, `-`, `@`, `\t`, or `\r` could execute spreadsheet formulas; imports lacked file size and row caps. | Medium | Fixed | Added `neutralizeSpreadsheetFormula()` on all exported cells, forced plain-text cell typing, blocked unsafe formula prefixes on critical fields during import, and enforced 5 MB / 5,000-row upload limits. |
| Arbitrary Embed Origin & Unsafe External Links | `src/pages/ContactPage.tsx` & `src/data/catalog.ts` | 26, 146, 183 | Embedded `<iframe src>` accepted any `https://` origin, and dynamic `facebookUrl` / `email` links rendered without URL/email protocol validation. | Medium | Fixed | Added `sanitizeMapEmbedUrl()` (allowlisting Google Maps and OpenStreetMap HTTPS embed URLs), added `sandbox="allow-scripts allow-same-origin allow-popups"` to the map iframe, and enforced `sanitizeHttpUrl()` and `sanitizeMailtoEmail()` on dynamic links. |
| SVG Data URI & HTTP Image Acceptance | `src/services/imageUtils.ts` & `src/components/PartImage.tsx` | 86, 20 | Image validation accepted `data:image/*` (including executable `data:image/svg+xml`) and unencrypted `http://` URLs. | Medium | Fixed | Restricted `isValidImageInput()` to raster `data:image/(png\|jpeg\|jpg\|webp);base64,` strings, verified local `/src/assets/` or `/assets/` raster files, and `https://` URLs; enforced `isValidImageInput()` in `PartImage` and Firestore write payloads. |
| Unvalidated Raw Image Uploads | `src/services/storageService.ts` & `storage.rules` | 75, 25 | Client image uploads didn't pre-validate MIME types/file sizes before `FileReader`, and Storage rules lacked `^...$` anchors and safe filename regexes. | Medium | Fixed | Added `validateImageFile()` rejecting `.svg` and >15 MB files pre-read; anchored `storage.rules` `contentType` to `^image/(jpeg\|jpg\|png\|webp)$` and enforced safe filenames with raster extensions. |
| Malformed URL Crash (Client DoS) | `src/App.tsx` & `src/components/SeoHead.tsx` | 47, 78 | Direct `decodeURIComponent()` calls on `/parts/*` route parameters threw uncaught `URIError` exceptions on malformed percent sequences. | Medium | Fixed | Added `safeDecodeUriComponent()` wrapping `decodeURIComponent()` in a safe `try/catch` block returning an empty string fallback so invalid URLs degrade gracefully. |
| Missing HTTP Security Headers | `server.ts` & `vercel.json` | 12, 5 | Express left `X-Powered-By` enabled and neither Express nor Vercel emitted browser security headers. | Medium | Fixed | Disabled `x-powered-by` and configured `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin-allow-popups`, `Strict-Transport-Security`, and `Content-Security-Policy` (`object-src 'none'; base-uri 'self'; form-action 'self';`), while keeping preview iframe embedding and Google popup auth intact. |
| Rule & Error Boundary Hardening | `firestore.rules` & `src/components/ErrorBoundary.tsx` | 43, 19 | Firestore rules lacked strict image/map-embed/phone regex guards and `ErrorBoundary` displayed raw internal error payloads in the UI. | Medium | Fixed | Strengthened `firestore.rules` with `isSafeImageUrl()`, `isSafeOptionalHttpUrl()`, map embed origin allowlists, inquiry phone/partId regexes, and numeric range bounds; updated `ErrorBoundary` to display a clean user message while keeping diagnostic console logs. |

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| Admin Authentication & Access Control | `src/auth/AdminAuthContext.tsx` & `firestore.rules` | Strictly restricts admin login and all Firestore/Storage write or inquiry-read operations to verified Google Auth tokens matching `magiccar782@gmail.com` (`email_verified == true`). Self-registration in `/admins/{uid}` is blocked. |
| Customer PII Isolation | `firestore.rules` | Public visitors can only create new `/vinInquiries` records with `status == 'new'`, empty `adminNotes`, and server timestamps; `get`, `list`, `update`, and `delete` are denied to everyone except the verified administrator. |
| Zero-Price & Schema Integrity | `firestore.rules` & `firebase-blueprint.json` | Strict `hasAll` and `hasOnly` field checks reject unexpected pricing or privilege fields on catalog entities, and query listeners use explicit `limit(...)` bounds. |
| Secrets & Environment Hygiene | `.env.example` & `src/firebase.ts` | No private backend secrets, service account keys, or admin credentials exist in client code or Express routes; public Firebase config keys are scoped to client SDK usage protected by Security Rules. |

## PoC Verification

### 1. Vulnerable Spreadsheet Dependency & Formula Injection
#### Summary
| Field | Value |
|---|---|
| Issue Type | Vulnerable Third-Party Dependency & Spreadsheet Formula Injection |
| Impact | High |
| Affected File | `src/services/excelService.ts` |
| Test Scenario | Admin uploads a crafted 12 MB `.xlsx` file or exports a part containing `=HYPERLINK("https://evil.example","Click")` in `manufacturer`. |

#### How It Was Fixed
Removed `xlsx@0.18.5` completely and switched to `read-excel-file/browser` + `write-excel-file/browser`. Added pre-parse file size/row/extension checks and wrapped every exported string cell with `neutralizeSpreadsheetFormula()` and `type: String`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | A 12 MB spreadsheet or `.xlsm` file is selected in `AdminExcelTab.tsx` | Calls `parsePartsSpreadsheet(file, products)` |
| 2 | Reaches guards at `src/services/excelService.ts:219-231` | Rejects `file.size > 5 * 1024 * 1024` or non-`.xlsx`/`.csv` extensions before parsing |
| 3 | On catalog export, `=HYPERLINK(...)` passes through `textCell()` -> `neutralizeSpreadsheetFormula()` at `src/services/excelService.ts:53` | Prefixed with `'` and written with `type: String` so Excel renders plain text instead of executing a formula |

#### Conclusion
**Fix Verified** - Neither vulnerable `xlsx` parsers nor unescaped spreadsheet formulas can execute via CarMagic imports or exports.

---

### 2. Untrusted Map Embed Origin & Dynamic Link Injection
#### Summary
| Field | Value |
|---|---|
| Issue Type | Arbitrary Iframe Origin & Unsafe Link Protocol |
| Impact | Medium |
| Affected File | `src/pages/ContactPage.tsx:24` & `src/data/catalog.ts:174` |
| Test Scenario | Store settings document contains `mapEmbedUrl: "https://evil.example/phish"` and `facebookUrl: "javascript:alert(1)"`. |

#### How It Was Fixed
Enforced strict `URL` parsing and origin allowlisting via `sanitizeMapEmbedUrl()` and protocol allowlisting via `sanitizeHttpUrl()`, backed by matching regex validation in `firestore.rules` and a `sandbox` attribute on the `<iframe>`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | `ContactPage.tsx` reads `storeSettings.mapEmbedUrl` and `storeSettings.facebookUrl` | Passes values into `sanitizeMapEmbedUrl()` and `buildFacebookHref()` |
| 2 | `sanitizeMapEmbedUrl()` (`src/data/catalog.ts:203`) checks `parsed.hostname` against Google Maps and OpenStreetMap embed hosts; `sanitizeHttpUrl()` checks `https:`/`http:` | Both untrusted inputs return `""` |
| 3 | Even on direct Firestore writes, `firestore.rules:223` & `230` (`isValidSiteSettings`) reject non-HTTP(S) links and unapproved embed origins | Rejected at both UI and database rule layers |

#### Conclusion
**Fix Verified** - Arbitrary external origins and `javascript:` URIs are blocked from rendering in `ContactPage` and from being stored in `/siteSettings/store`.

---

### 3. Executable SVG Data URI & Unvalidated Image Upload
#### Summary
| Field | Value |
|---|---|
| Issue Type | Unsafe Image URI / File Upload Validation Bypass |
| Impact | Medium |
| Affected File | `src/services/imageUtils.ts:54`, `src/services/storageService.ts:74`, `storage.rules:21` |
| Test Scenario | Uploading an `.svg` file or saving `images: ["data:image/svg+xml;base64,PHN2Zy8+"]` on a product. |

#### How It Was Fixed
Restricted client-side image checks (`validateImageFile`, `isValidImageInput`), `PartImage` rendering, `firestore.rules` (`isSafeImageUrl`), and `storage.rules` (`^image/(jpeg|jpg|png|webp)$` + safe filename extension regex) strictly to raster PNG/JPEG/WEBP images and HTTPS/local asset paths.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | An `.svg` file is uploaded via `uploadProductImageToStorage()` or pasted as a `data:image/svg+xml` URI | Reaches `validateImageFile()` (`src/services/imageUtils.ts:14`) or `isValidImageInput()` (`src/services/imageUtils.ts:86`) |
| 2 | `ALLOWED_IMAGE_MIME_TYPES` and `SAFE_DATA_IMAGE_REGEX` reject `image/svg+xml` | Upload throws validation error; URL check returns `false` |
| 3 | Direct Storage or Firestore API requests hit `storage.rules:23-26` and `firestore.rules:45-53` | Denied by security rules before storage or rendering |

#### Conclusion
**Fix Verified** - SVG scripts and insecure `http://` image URLs are rejected across uploads, database writes, and image components.

---

### 4. Malformed URL Route Crash Prevention
#### Summary
| Field | Value |
|---|---|
| Issue Type | Unhandled Exception on Malformed URL Parameter |
| Impact | Medium |
| Affected File | `src/App.tsx:46` & `src/components/SeoHead.tsx:78` |
| Test Scenario | Navigating directly to `/parts/%E0%A4%A` or `/parts/%ZZ`. |

#### How It Was Fixed
Replaced unguarded `decodeURIComponent()` calls with `safeDecodeUriComponent()` (`src/data/catalog.ts:166`), catching `URIError` and returning `""` so `ProductDetailPage` cleanly displays the localized "Part not found" state.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Browser navigates to `/parts/%ZZ` | `App.tsx` and `SeoHead.tsx` extract `%ZZ` |
| 2 | Passes `%ZZ` into `safeDecodeUriComponent()` | `decodeURIComponent` throws `URIError`, caught safely and returns `""` |
| 3 | `ProductDetailPage` renders with `partId=""` | Displays clean "Not Found" UI instead of crashing |

#### Conclusion
**Fix Verified** - Malformed percent-encoded URLs no longer crash the React application tree.
