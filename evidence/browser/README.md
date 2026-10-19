# Chromium rendering evidence (inline bundle harness)

Screenshots were captured using the exact self-contained built browser JS/CSS at fixed widths, driven by Python Playwright with `page.set_content` and `page.add_script_tag`. The execution environment blocks browser URL navigation, so localhost/file URL, actual HTTP delivery and registered service worker were **not** exercised. Separate source tests and 24 smoke actions passed for the covered routes; these screenshots are not native/PWA/device certification.

Viewports: 402×874 mobile; 1440×900 desktop. Capture data is deterministic illustrative mock sample data.
