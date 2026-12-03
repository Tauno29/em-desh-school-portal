# Netlify content restoration
- [x] Add public read-only homepage/gallery services and Netlify proxy rules.
- [x] Verify both services in preview: uploaded background downloads and displays; gallery correctly excludes the homepage-only image.
- [x] Publish Cloud services — live at https://emdesh-english-medium-private-school.lovable.app; both services answer there.
- [x] Deliver the fix to GitHub — commit db71ceac on main; all 120 files match this site exactly.
- [x] Netlify copy dropped: the owner now runs the Vercel copy instead, so no Netlify redeploy is needed.
- [x] Owner decision: stick with the Lovable site; the leftover `vercel` branch on GitHub is kept as-is, not deleted.
- [x] Publish and confirm the live site serves the current code (Fees page fix, staff link pointing at the current address).
- [x] Vercel copy verified in a real browser: pages load, video and background show, staff link opens the working staff area, and applications send from the Vercel address.

# Sitemap
- [x] Add and verify a static sitemap for the four public pages.
- [x] Push the sitemap to the current website repository without changing other files.
- [x] Correct sitemap URLs to the custom domain, push to GitHub, and verify the deployed XML.
- [x] Confirm Google's four "URL not allowed" errors refer to the old Lovable URLs; the live sitemap now contains only same-domain URLs.
