# Search discovery for the merchant demo

**Prepared:** 1 December 2026  
**Current host:** Vercel, based on the build log shared in chat.  
**Domain status:** No custom domain is required for the first crawl/indexing test.

## Executive answer

Yes. A public Vercel production deployment can be crawled at its assigned `*.vercel.app` URL. Vercel assigns a project URL without a paid/custom domain, and its docs say a deployment URL is publicly accessible by default unless Deployment Protection is configured. A custom domain is useful later for a stable business identity, but it is not a prerequisite for making public pages crawlable.

Submitting the sitemap to Google Search Console is a good next step. It helps Google discover the product URLs and gives you processing diagnostics, but Google calls sitemap submission a hint and does not guarantee crawling, indexing, ranking or AI citations. ChatGPT Search has a separate crawler requirement: allow `OAI-SearchBot` in robots.txt and allow its published IP ranges through any firewall or bot controls. OpenAI does not document a Search Console-like sitemap submission step for ChatGPT Search.

The immediate task for the owner is to provide/confirm the live **production** URL from Vercel and make sure it is not behind a login. Then add that exact URL as a URL-prefix property in Search Console and submit `/sitemap.xml`. The code now uses Vercel's `VERCEL_PROJECT_PRODUCTION_URL` as its canonical host during a Vercel build, while allowing an explicit `NEXT_PUBLIC_SITE_URL` override.

## What is already in the project

- Public static export with product pages at `/products/{slug}/` and category pages at `/categories/{category}/`.
- Plain `public/robots.txt`, generated as part of the build. It allows OAI-SearchBot and Googlebot, and disallows GPTBot (training crawl). These are separate controls.
- Generated XML sitemap at `/sitemap.xml`, including the homepage, About, Contact, categories and products.
- Product names and key descriptive attributes in initial HTML, so the core product data does not rely on client-side rendering.
- Product JSON-LD without made-up price, offer, rating or review data. LocalBusiness/Offer markup is intentionally omitted because this is a fictional non-transactional prototype.
- Canonical metadata derives from the production site origin in Vercel. An explicit `NEXT_PUBLIC_SITE_URL` can override it.

The user reported that `npm run build` and `npm run lint` both completed successfully after adding `dynamic = "force-static"` to `app/sitemap.ts`. The Vercel-hostname fallback change was made after that report and has not been independently rebuilt in this workspace.

## Is a `vercel.app` URL enough?

For the initial technical demonstration, yes, if the production URL is public, returns the site without authentication, serves the pages successfully and permits crawling. Vercel assigns URLs ending in `.vercel.app`; a custom domain is optional. Preview deployment URLs can differ from the stable production project URL, so use the production URL shown in Vercel's project overview/deployment settings, not a one-off preview link.

Check Vercel **Settings → Deployment Protection**. The chosen production deployment must be publicly accessible. A login redirect, password screen, or access challenge prevents normal crawlers from reading product HTML, robots.txt and sitemap. On Vercel's current documented Standard Protection scope, production domains remain accessible on Hobby, but settings and legacy modes vary; verify by opening the production URL in a signed-out/incognito browser.

A free shared-host subdomain is adequate to test the technical path. It is weaker as a long-term merchant identity and can be changed or shared according to host naming/plan rules. If the business later becomes real, move to a domain the merchant owns and maintain redirects/canonical URLs deliberately.

## What to do next

### 1. Confirm the live production deployment

In Vercel, open the project imported from `TommyNdemo/Form---Fill`, then Project Overview → Production Deployment → Visit. Confirm it is the successful deployment for the latest `main` commit and copy the production URL. Do not use a failed deployment, a password-protected preview, or a commit-specific URL as the canonical address.

Open these URLs in a private/incognito browser window:

- `https://YOUR-HOST.vercel.app/`
- `https://YOUR-HOST.vercel.app/robots.txt`
- `https://YOUR-HOST.vercel.app/sitemap.xml`
- At least one product URL, e.g. `https://YOUR-HOST.vercel.app/products/amber-dropper-100ml/`

Expected: the homepage and product page show without signing in; robots.txt lists `OAI-SearchBot` and `Googlebot` as allowed and contains a sitemap URL on the same production host; the sitemap contains absolute production-host URLs and product pages. If the generated sitemap still says `merchant-demo.pages.dev`, set Vercel `NEXT_PUBLIC_SITE_URL` to the exact production origin and redeploy.

### 2. Submit to Google Search Console

1. Sign in to [Google Search Console](https://search.google.com/search-console/).
2. Add a **URL-prefix property** with the exact URL including protocol and trailing slash, e.g. `https://your-project.vercel.app/`. A Domain property requires DNS ownership proof and is for a domain you control; use URL-prefix for the hosted Vercel URL.
3. Complete one of the available URL-prefix ownership methods. For this static project, HTML file upload is often the clearest: download Google's verification file, place it in the project's `public/` directory at the filename Google specifies, commit/push, wait for deploy, open the resulting file URL while signed out, then click Verify. The HTML tag method is also possible by adding Google's exact meta token to the homepage head. Do not guess or reuse a token; obtain it from your Search Console property.
4. In Search Console → **Sitemaps**, enter `sitemap.xml` (or the full sitemap URL) and submit. The sitemap is also declared in robots.txt.
5. Use URL Inspection for the homepage and several representative product pages. Request indexing for a small set of key pages if the tool offers it. Submitting a request does not guarantee indexing and repeatedly resubmitting does not make it faster.
6. Check the Sitemaps and Page Indexing reports for fetch/parsing problems. Google says crawling may take days to weeks; evaluate later rather than expecting immediate results.

Google's minimum technical eligibility checks are that Googlebot is not blocked, the page returns HTTP 200, and the page has indexable content. Eligibility is not a promise of indexing.

### 3. ChatGPT Search access

- Verify the live `/robots.txt` includes `User-agent: OAI-SearchBot` and `Allow: /`.
- Do not block OpenAI's published [OAI-SearchBot IP ranges](https://openai.com/searchbot.json) with a WAF, CDN or hosting rule. On standard Vercel hosting without extra bot rules, there may be no IP allowlist to configure; inspect any security products/settings actually enabled rather than adding speculative rules.
- `GPTBot` controls potential training crawl, not Search discovery. This project currently disallows GPTBot while allowing OAI-SearchBot.
- `ChatGPT-User` is a user-triggered fetcher and is not the crawler that determines Search inclusion.
- OpenAI says allowing OAI-SearchBot helps eligibility; result placement and citation are not guaranteed. Allow up to about 24 hours for robots changes to be reflected.
- There is no documented public form where a site owner submits a ChatGPT Search sitemap or requests an AI citation. Keep the XML sitemap for conventional discovery and ensure internal links lead to each product page.

### 4. Optional Bing Webmaster Tools

Add and verify the exact production URL in [Bing Webmaster Tools](https://www.bing.com/webmasters/), then submit `/sitemap.xml` and inspect any crawl issues. Bing supports sitemap submissions and URL inspection/submission. This broadens the experiment to Bing's index and systems that may draw on it, but does not prove that any particular AI product will recommend the site.

## Test protocol for the demo

Keep the demonstration claims honest: the brand and product catalogue are fictional, and the pages explicitly state they are not purchasable offers. Search engines may decide this content is not useful enough to index or cite. That limitation is part of the experiment, not a technical failure.

Record a baseline before and after launch:

| Date | Surface | Test | Evidence |
|---|---|---|---|
| Before submission | Google Search | Search exact product name and site host | Screenshot/result URL, no result or existing result |
| After crawl | Search Console | Sitemap status, discovered URLs, URL Inspection | Status and observed date |
| Repeated checks | Google Search | Specific product query and `site:HOST` diagnostic | Query, timestamp, whether product URL appears |
| Repeated checks | ChatGPT Search | Same local product queries with Search enabled | Prompt, date, citations and cited URL |
| Repeated checks | Bing/other AI web search | Same prompts where web search is available | Prompt, date, source citations |

Do not treat a one-time answer as ranking evidence. Repeat identical and paraphrased prompts, note whether web search was actually used, and record cited URLs. Separate crawl success (server logs), index status (Search Console/Bing tools), search appearance and AI citation as different outcomes.

## Research sources

- [Vercel: Working with domains](https://vercel.com/docs/domains/working-with-domains) — project deployment receives a `vercel.app` domain and can be shared publicly.
- [Vercel: Generated deployment URLs](https://vercel.com/docs/deployments/generated-urls) — deployment URLs are public by default unless protection is configured; project overview shows production deployment.
- [Vercel: Deployment Protection](https://vercel.com/docs/deployment-protection) — production and preview URL access depends on protection scope/settings.
- [Vercel: System environment variables](https://vercel.com/docs/environment-variables/system-environment-variables) — `VERCEL_PROJECT_PRODUCTION_URL` is available during builds and selects the production hostname, including the Vercel domain if no custom domain is set.
- [Google: Search technical requirements](https://developers.google.com/search/docs/essentials/technical) — public access, no crawler block, HTTP success and indexable content; no guarantee of indexing.
- [Google: Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) — submit via Search Console or list it in robots.txt; sitemap is a hint, not a guarantee.
- [Google: Search Console property types](https://support.google.com/webmasters/answer/34592?hl=en) — URL-prefix properties and verification choices versus DNS-only Domain properties.
- [Google: Verify site ownership](https://support.google.com/webmasters/answer/9008080?hl=en) — HTML file and HTML tag methods and requirements.
- [Google: Ask Google to recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) — indexing requests and sitemap submissions do not guarantee inclusion or timing.
- [OpenAI: Overview of OpenAI Crawlers](https://developers.openai.com/api/docs/bots) — OAI-SearchBot role, robots/IP guidance and GPTBot distinction.
- [OpenAI: Publisher FAQs](https://help.openai.com/en/articles/12627856-publishers-and-developers-faq) — public site eligibility and OAI-SearchBot access.
- [Bing: Sitemap submission](https://www2.bing.com/webmasters/help/sitemaps-3b5cf6ed) and [URL submission](https://www.bing.com/webmasters/help/URL-Submission-62f2860b).
