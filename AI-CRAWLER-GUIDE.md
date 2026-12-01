# AI crawler and browser rendering setup

The standalone merchant prototype lives at the site root. Its product pages are `/products/{slug}/` and category pages are `/categories/{category}/`. Its public pages use server components so product names and descriptive facts are present in the first HTML response, with one stable URL per item. No login or client-side fetch is needed to read the listings.

## OpenAI crawler controls

The deployed root `/robots.txt` permits `OAI-SearchBot`, which OpenAI documents as its crawler for surfacing websites in ChatGPT Search. The robots rule uses the `OAI-SearchBot` product token; it does not need to reproduce the entire browser-style user-agent string, which can change between crawler versions. OpenAI may append a `robots.txt` marker to the user-agent when fetching that file, so server logs can show a longer string for the policy request.

`GPTBot` is disallowed separately because OpenAI documents it as a training-content crawler. `ChatGPT-User` is a user-triggered fetch agent, not the automatic crawler controlling Search inclusion. Allowing OAI-SearchBot only makes the site eligible; OpenAI says placement is not guaranteed. Its documentation says robots changes can take around 24 hours to adjust.

The hosting provider, CDN, WAF and bot mitigation rules must also allow OAI-SearchBot requests from OpenAI's [published SearchBot IP ranges](https://openai.com/searchbot.json). Keep this list current if you configure network-level allowlists. `robots.txt` is a request policy, not a firewall override. Check access logs for status codes and blocked product/assets requests after deployment.

## Googlebot and Chrome rendering

Google documents that Googlebot queues pages for rendering and uses a headless Chromium-based Web Rendering Service to execute JavaScript. That is a rendering stage, not a separate “Chrome crawler” that needs its own robots user-agent rule. Because the prototype is server rendered, the core content does not depend on this stage. A local Chrome/Chromium check can confirm browser presentation, but it cannot certify Googlebot indexing or AI citations.

## Product data and markup

Product pages render descriptive content in HTML. JSON-LD `Product` is included without invented price, stock, offer, review, rating, brand or identifier claims. Google’s merchant listing documentation says merchant listing markup is for pages where shoppers can purchase the product, and Google can verify product data. Since this site is explicitly a non-transactional prototype, do not add `Offer` markup until a real seller, price, stock and purchase path exist. Google also says structured data does not guarantee a rich result.

## Deployment steps

1. Set `NEXT_PUBLIC_SITE_URL` to the assigned canonical origin before building/deploying. The starter defaults to `https://merchant-demo.pages.dev`; change it if Pages assigns a different project hostname.
2. Verify `/robots.txt`, `/sitemap.xml`, `/`, `/about`, `/contact`, and every product URL return successful responses without authentication, interstitials or bot challenges.
3. Confirm the sitemap contains the deployed host and product paths. Do not submit a local preview URL; confirm the assigned Pages hostname first.
4. Inspect raw response HTML for product name, details, links and JSON-LD; then inspect the rendered page in Chrome at desktop and mobile widths.
5. Review hosting/CDN logs for actual OAI-SearchBot and Googlebot requests and successful responses. Do not infer that a request occurred merely because robots.txt allows it.
6. Test the live domain in Search Console and the available AI search products. Record date, exact prompt, cited URL and response. No crawler setting guarantees indexing or citation.

## Primary documentation

- [OpenAI: Overview of OpenAI Crawlers](https://developers.openai.com/api/docs/bots)
- [OpenAI: Published SearchBot IP ranges](https://openai.com/searchbot.json)
- [OpenAI Help: Make your website available in ChatGPT Search](https://help.openai.com/en/articles/9237897-conducting-your-searches-on-search)
- [Google: JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Google: Product structured data overview](https://developers.google.com/search/docs/appearance/structured-data/product)
- [Google: Merchant listing structured data](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing)
- [Google: Robots meta and X-Robots-Tag](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)

