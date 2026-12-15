# Nate Finck AI Consulting

A static, light-mode consulting site for `https://ai.natefinck.com`. React and TypeScript render the homepage and 404 page at build time through Vite. Cloudflare Workers Static Assets serves the result directly. A small browser script handles sample selection, message editing, and copying. Each sample and the consultation have a prefilled email link in the static HTML.

## Local development

Use Node.js 24 and the committed npm lockfile.

```sh
nvm use
npm ci
npm run dev
```

`npm test` runs TypeScript checks, builds the production site, and checks the generated pages, discovery files, and deployment settings. `npm run build` writes production assets to `dist/`. After building, use `npm run preview` to serve those assets through local Wrangler and check Cloudflare routing and headers.

| Configuration | Behavior |
| --- | --- |
| `VITE_CONTACT_EMAIL` | Public inbox for the email CTA. Defaults to `ai@natefinck.com` when blank. |
| `VITE_ALLOW_AI_TRAINING` | Set to `true` to allow the named training crawlers. The default disallows GPTBot and ClaudeBot while permitting OpenAI and Anthropic search and user-directed retrieval agents. |

For local settings, copy `.env.example` to `.env.local`. Both settings are public build inputs. Put only the intended public inbox in the email variable. The site uses a normal email link, and messages go directly from the visitor's mail app. Project copy lives in `src/content.ts` and `src/pages/`. Update homepage metadata in `src/site.tsx` and retired routes in `src/routes.ts`. The build generates the canonical sitemap and Cloudflare redirect rules. The bundled Inter font is distributed with its OFL in `public/licenses/`.

Crawler directions are voluntary and platform-specific. Google Search and Bing use the general allow rule. Google-Extended covers both training and grounding for some Google products, so this project leaves it under the general rule to preserve retrieval. If Cloudflare manages robots.txt or blocks AI bots for the zone, check the effective rules for this hostname after deploying. [OpenAI crawler controls](https://developers.openai.com/api/docs/bots) · [Anthropic crawler controls](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) · [Google crawler controls](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers#google-extended)

## One-time Cloudflare and GitHub setup

1. Confirm the GitHub repository and use `main` as its production branch. In Cloudflare, confirm that `natefinck.com` is an active zone in the intended Workers account and that `ai.natefinck.com` is available for a Workers Custom Domain. Wrangler attaches only that hostname, using the `ai-me` Worker declared in `wrangler.jsonc`.
2. Create a Cloudflare API token scoped to the target account and zone. Include Workers Scripts write/edit access to create and deploy the Worker and Workers Routes write access for the custom domain. Use Cloudflare's Workers deployment token template as a starting point. [GitHub Actions deployment](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/) · [Workers permissions](https://developers.cloudflare.com/workers/authorization/workers/) · [Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
3. In GitHub, create a `production` environment. Set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as environment secrets. To use a different public inbox, set the `VITE_CONTACT_EMAIL` environment variable. Optionally set `VITE_ALLOW_AI_TRAINING` to `true`.
4. Push the site source to `main`. The workflow verifies pull requests and main-branch changes, then builds with production settings and deploys from `main`. Use **Verify and deploy → Run workflow** on `main` to publish an environment-variable change. Wrangler disables both the public `workers.dev` hostname and version preview URLs. The GitHub workflow does not publish pull request previews. [Cloudflare Version URLs](https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/)
5. After Cloudflare provisions the hostname and certificate, verify the site and its public email link on the live domain. Check the homepage, redirects from the retired routes, a missing path returning HTTP 404, and the published robots.txt and sitemap.xml. If the subdomain already has a DNS record or routing rule, resolve only that hostname before deploying.

```sh
npm run build
npm exec -- wrangler deploy --dry-run
curl -fsSI https://ai.natefinck.com/
curl -fsSI https://ai.natefinck.com/services/
curl -fsSI https://ai.natefinck.com/solutions/
curl -fsSI https://ai.natefinck.com/about/
curl -sSI https://ai.natefinck.com/this-page-does-not-exist
curl -fsS https://ai.natefinck.com/robots.txt
curl -fsS https://ai.natefinck.com/sitemap.xml
```

Cloudflare permanently redirects the retired Services, Solutions, and About URLs to their homepage sections. The homepage is the only canonical URL in the sitemap. The 404 response uses the generated `404.html` and has a noindex directive. [Cloudflare HTML routing](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/)

## Google Search Console and Bing Webmaster Tools

1. In Google Search Console, add `https://ai.natefinck.com/` as a **URL-prefix** property for this site. Verify with an existing verified parent-domain property if available, or use one of the offered methods. For HTML-file verification, place the exact downloaded file in `public/`, deploy, then complete verification. [Google property setup](https://support.google.com/webmasters/answer/34592) · [Google ownership verification](https://support.google.com/webmasters/answer/9008080)
2. Open **Sitemaps** and submit `https://ai.natefinck.com/sitemap.xml`. Use **URL Inspection** on the homepage to check indexing and request indexing when appropriate. [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
3. In Bing Webmaster Tools, import the verified Search Console property or add and verify the exact site URL manually. In **Sitemaps**, confirm the imported sitemap or submit `https://ai.natefinck.com/sitemap.xml`. Use **URL Inspection** to check crawlability. [Bing site verification](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b)
