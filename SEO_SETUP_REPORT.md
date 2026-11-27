# Portfolio SEO setup report

## Audit and release status

Audit date: 27 November 2026. The public audit below records the site before this release. This report includes baseline evidence and the release procedure.

| Inspected URL | Public response during this audit |
| --- | --- |
| `http://justshivamm.in/` | 308 to HTTPS apex |
| `https://justshivamm.in/` | 307 to HTTPS www |
| `https://justshivamm.in/projects/nexus?seo=1` | 307 to the same path and query on www |
| `https://www.justshivamm.in/` | 200 from Vercel, no observed noindex header |
| `https://www.justshivamm.in/robots.txt`, `/sitemap.xml`, `/sitemap_index.xml` | 404 |
| `https://www.justshivamm.in/seo-audit-missing-20261127` | 404 |

Firecrawl returned a tool error. Direct HTTP and Playwright supplied the public audit evidence. The initial HTML and rendered page identified the title as “Shivam” and used the generic full-stack developer description. Both lacked canonical, social and structured metadata. The rendered homepage had one H1, `SHIVAM_`, and meaningful project copy was already present in the initial HTML. The live browser DOM exposed 16 image and five font preload links.

The preferred origin is **https://www.justshivamm.in** because it serves the public homepage directly. The older apex URL in the draft and résumé did not match routing.

## Implementation

- `nextjs-portfolio/src/lib/seo.ts` centralizes the preferred origin, page metadata, social card specifications and profile schema. The root layout supplies the metadata base and existing favicon. Homepage metadata and its safely serialized ProfilePage/Person JSON-LD live in `src/app/page.tsx`. Each project declares its own metadata.
- `src/app/social/[card]/route.tsx` generates terminal-style 1200 × 630 PNG cards for the homepage and all five case studies. The Open Graph and Twitter tags share those images.
- `src/app/robots.ts` serves permissive crawler rules and points to the canonical sitemap. `src/app/sitemap.ts` lists the homepage and published case studies with no invented modification dates.
- `src/app/projects/[slug]/page.tsx` and `src/lib/caseStudies.ts` define static pages for Nexus, SecureVault, Editorial, BB84 Quantum Messenger and UNIX System Utility Toolkit. They reuse the existing project catalog and architecture models, with audience, tradeoffs, limitations, repository snapshots and documented changes. Repository links point to reviewed source. Contribution descriptions cover specific changes and make no claim of sole authorship, usage, or measured outcomes.
- `src/lib/architectureData.ts` shares the existing graph data between the walkthroughs and case-study HTML. `src/components/ProjectDemo.tsx` reuses the same demo controls across the homepage and applicable case studies. Homepage cards retain their existing actions and gain crawlable links.
- Below-the-fold skill icons have explicit 18 × 18 sizing, lazy loading and decorative alt text beside visible labels. JetBrains Mono uses its variable weight file and IBM Plex Mono loads in the background at the weight used by the page. Reduced-motion preferences disable the terminal blinking effects and smooth scrolling. Project links do not prefetch five optional routes.
- `nextjs-portfolio/scripts/verify-seo.py` checks HTTP status, metadata uniqueness, sitemap XML, social PNG bytes and dimensions, homepage profile data, crawlable case-study links and actual 404 responses.

The seven other projects retain their homepage cards and walkthroughs. Dedicated pages for those projects were deferred pending a review of contribution attribution, current scope and, where relevant, which measured results belong to the reviewed implementation. Nexus’s architecture review includes local changes beyond its pinned public snapshot. The SecureVault page describes the browser encryption path and demo limitations without making a security guarantee.

## Validation

- Release integration was checked on port 3102. All 23 Neo tests and the rendered HTTP verifier passed with the production branch as the base. The homepage still exposes Neo and its API.
- Existing npm lockfile and Next.js 16.1.1 retained. `npm run lint`, `tsc --noEmit`, `npm run build` and `git diff --check` passed.
- Final local production preview ran on `http://127.0.0.1:3101`. The HTTP verifier returned 200 for all six sitemap URLs. Each had one title, description, H1 and direct canonical. No production noindex directives appeared in the local responses. Next.js emits the homepage canonical as the bare origin string, which resolves to the same root URL as the sitemap’s trailing-slash form.
- Robots returned 200 with `text/plain`. Sitemap returned 200, parsed as XML and matched the five homepage case-study links plus the homepage. Unknown root, project and social paths returned 404.
- All six Open Graph/Twitter image targets returned `image/png` at 1200 × 630 on the local server when fetched by path. The homepage image was visually inspected. The canonical-host image URLs become public after deployment.
- Profile JSON-LD parsed in the emitted HTML. The canonical host, person name, role and profile links matched the portfolio. Google Rich Results Test **code mode** detected one valid ProfilePage item. Schema Markup Validator could not be reached from this environment (TLS/connection closed in both curl and the browser). Neither check establishes indexing or rich result placement on the live site.
- Playwright checked the rendered canonicals and horizontal fit for all five case studies at 390 × 844. The Nexus architecture opened via Enter, closed via Escape and restored focus. The homepage BB84 exchange and SecureVault case-study video popup both opened and closed successfully. The favicon and all three demo MP4 paths returned 200.
- Nexus, SecureVault, Editorial and BB84 app URLs returned HTTP 200 (BB84 succeeded on retry). GitHub confirmed the UNIX release asset names and all five reviewed commits. External app status does not verify sign-in or application behavior.

## Performance

Lighthouse 13.6.0 measured the local production homepage on Linux using headless Brave 155, mobile emulation and simulated throttling. In this single lab run, LCP was **0.93 s**, CLS was **0.000**, FCP was **0.93 s** and total blocking time was **384 ms**. The new homepage emitted zero image preloads and one font preload. The older deployed homepage and this checkout differ, so the preload comparison is observational. There is no valid field-data source for LCP, INP or CLS in this run. The local timing excludes Vercel delivery and real visitor conditions.

## Deployment and preview indexing

Vercel inspection resolved `www.justshivamm.in` to the ready production deployment `shivam-portfolio-h7zl3ddky.vercel.app` (`dpl_CLF16g8mNELs6nTxKLi5thBFskXB`). Its HTML identifies commit `91b2383`, which also matched the HEAD of the previously used production repo `school11220/portfolio`. The original audit checkout was `6d2a185` on `shivam2931120/portfolio`. The release branch starts from `91b2383` and retains the production repository’s Vercel configuration under `nextjs-portfolio/`.

The release integrates the SEO changes with the existing production architecture module, Neo integration and Vercel root-directory configuration. The production release uses the linked `school11220/portfolio` repository’s `main` branch.

Vercel supplies `X-Robots-Tag: noindex` on standard preview deployments. An existing deployment alias returned that header. The app uses the fixed production canonical host on any preview and leaves indexing control to Vercel. Check headers again on the new preview and production host after deployment. Keep production custom domains assigned to production.

Owner action in Vercel: change the existing HTTPS apex domain redirect from 307 to 308 (or 301), targeting `www.justshivamm.in` and preserving path and query. This is a Vercel domain redirect setting. Avoid a second application redirect. No DNS or hosting settings changed during this task. After release, run the verifier against `https://www.justshivamm.in` and recheck the HTTP and apex redirect chain, public image URLs and preview protection.

## Google Search Console

No authenticated Search Console property session or DNS write access was available for this task. No ownership status was inferred. No property, DNS, sitemap submission or indexing request was changed.

1. Add or select the Domain property `justshivamm.in` in Google Search Console.
2. Obtain the verification TXT value from Google and add it at the DNS provider, preserving unrelated DNS records.
3. Complete ownership verification.
4. Submit `https://www.justshivamm.in/sitemap.xml` once the production endpoint returns the validated sitemap.
5. Inspect `https://www.justshivamm.in/` and the five new project pages. Run **Test Live URL** and request indexing after they are ready.
6. Review **Page indexing**, **selected canonical**, and **Performance** reports over time.

References: [Next.js metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata), [Google SEO guidance](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [ProfilePage structured data](https://developers.google.com/search/docs/appearance/structured-data/profile-page), [Google redirect guidance](https://developers.google.com/search/docs/crawling-indexing/301-redirects), [Vercel response headers](https://vercel.com/docs/headers/response-headers), [Search Console verification](https://support.google.com/webmasters/answer/9008080), [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals).
