# Form---Fill

Standalone static Next.js demo for a fictional packaging catalogue. All entries are sample data; the site is not a real shop and accepts no orders.

## Run locally

```sh
npm install
npm run dev
```

Open `http://localhost:3000`.

## Static build

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the exact canonical public origin. The build generates a plain `robots.txt` with the matching sitemap address before exporting. Then run:

```sh
npm run build
```

Next.js writes static HTML and assets into `out/`. This project uses `output: "export"` and trailing slash URLs. The product and category routes are statically generated from catalogue data.

## Cloudflare Pages deployment

Create a separate GitHub repository for this project and connect it in Cloudflare Pages. Select **Next.js (Static HTML Export)** with build command `npm run build` and output directory `out`. Add `NEXT_PUBLIC_SITE_URL=https://merchant-demo.pages.dev` as a build environment variable (change it to your actual deployment hostname, including if deploying on Vercel). Git pushes to the configured production branch trigger deploys. Confirm the assigned hostname before submitting sitemap/indexing requests.

## Search discoverability

- Product pages: `/products/{slug}/`
- Category pages: `/categories/{category}/`
- Crawler policy: `/robots.txt`
- Sitemap: `/sitemap.xml`
- Crawler/deployment details: [AI-CRAWLER-GUIDE.md](./AI-CRAWLER-GUIDE.md)

The prototype allows OpenAI OAI-SearchBot and Googlebot, and disallows GPTBot. Crawler access does not guarantee indexing, search placement or AI citations. Product JSON-LD intentionally has no Offer because this is not a real sale. Do not add LocalBusiness structured data until replacing the fictional identity with a real, authorized merchant and accurate public contact/location details.
