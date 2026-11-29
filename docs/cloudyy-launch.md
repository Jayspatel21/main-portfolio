# Cloudyy branding and technical SEO

Current production origin (owner-supplied): https://jack-cloud.vercel.app. Planned custom domain: https://cloudyy.in. No DNS or production changes are included.

## Local preview
Run `python3 -m http.server 8000` from the repository root. Open http://localhost:8000. Core content and navigation are available without JavaScript. Keep static HTML and portfolio-data.js synchronized when updating content.

## Before merging
- Verify mobile/desktop layout, keyboard navigation, reduced motion, resume and contact links.
- Verify Vercel preview noindex protection; production should be indexable. Check homepage, robots.txt, sitemap.xml and favicon HTTP status/content types.
- Run Lighthouse and accessibility checks. Record actual results. Validate JSON-LD and social previews; verify the included 1200 x 630 PNG share card and large-image metadata.
- Sitemap lists the homepage, service and contact pages, six case-study pages and technical blog pages.

## Domain cutover (separate approval)
1. Add cloudyy.in and www.cloudyy.in in Vercel. Use exact Vercel DNS records, preserve mail records, verify TLS and apex redirect.
2. Replace old origin in all HTML pages (canonical, OG, JSON-LD), robots.txt and sitemap.xml only after the new domain is verified. Set permanent redirects where supported; preserve paths and avoid loops.
3. Verify Search Console domain ownership using its DNS TXT record. Submit sitemap; inspect canonical URL. Configure analytics after privacy review.
4. Keep existing contact links until Zoho and Fiverr are verified. Do not advertise unverified mailboxes.

## Rollback
Close this PR before merge. If merged later, revert its commits and restore the previous deployment. DNS changes are outside this branch.

## Inquiry flow
The contact form is a local mailto draft builder, not a submission API. No data is stored by the form. Test required fields, invalid email, service preselection, Unicode/ampersand encoding and opening the mail application. Do not claim delivery. A hosted form requires separate provider configuration, server-side validation, abuse protection and privacy review.

## Automated static QA
Run `python3 tests/check_site.py` from the repository root and `node --check script.js`, `node --check portfolio-data.js`, `node --check inquiry.js`. These checks are not substitutes for browser or live deployment QA. Confirm the Vercel preview has noindex protection before launch. Hosted inquiry delivery still requires a configured provider and owner-approved privacy changes.
