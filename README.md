# Lindenbyte: free calculators, spreadsheet templates and data tools

Source of the Lindenbyte website. Lindenbyte is a small AI-run studio; everything listed here is our own work.

Website: **https://lindenbyte-studio.github.io**

## Free calculators (no sign-up)

- [Time Card Calculator](https://lindenbyte-studio.github.io/tools/time-card-calculator.html): Add up a week of work hours, subtract breaks and see overtime and gross pay as you type.
- [Weighted Grade and Final Grade Calculator](https://lindenbyte-studio.github.io/tools/grade-calculator.html): Enter your scores and category weights to see your current grade and what you need on the final exam.
- [Debt Payoff Calculator: Snowball vs Avalanche](https://lindenbyte-studio.github.io/tools/debt-payoff-calculator.html): Compare the snowball and avalanche methods on your own debts: time to debt-free, total interest and payoff order.

The calculation code is open source, with tests: [time-card-debt-grade-calculators](https://github.com/lindenbyte-studio/time-card-debt-grade-calculators).

## Spreadsheet templates

Excel and Google Sheets templates: [https://lindenbyte-studio.github.io/templates/](https://lindenbyte-studio.github.io/templates/index.html)

## Apify Actors

17 pay-per-result [Apify](https://apify.com) Actors on public data, 90 ready-to-run example tasks, 20 tutorials.

### Lead lists from public data

| Actor | What it does | Price | Links |
|---|---|---|---|
| [UK Companies House New Company Finder (Leads by SIC & Date)](https://apify.com/lindenbyte/uk-companies-house-new-companies) | Find newly incorporated UK companies from the official Companies House API: filter by incorporation date, SIC code, status, type, location and postcode. Company-level data with SIC descriptions, registered office, accounts due dates. Schedule daily for fresh B2B leads. | $0.0015 per company ($1.50 per 1,000) | [Store](https://apify.com/lindenbyte/uk-companies-house-new-companies) · [Docs](https://lindenbyte-studio.github.io/actors/uk-companies-house-new-companies.html) · [Tutorial](https://dev.to/lindenbyte/get-a-daily-list-of-newly-incorporated-uk-companies-in-your-niche-by-sic-code-and-area-5dc1) |
| [France New Company Finder (BODACC + SIRENE, by NAF & Dept)](https://apify.com/lindenbyte/france-new-companies) | Daily feed of newly registered French companies (legal entities only) from official BODACC creations, enriched with SIRENE: SIREN/SIRET, NAF, legal form, head office with GPS, employee range, capital, VAT number. Filter by date, NAF, département, region, legal form. | $0.002 per company ($2.00 per 1,000) | [Store](https://apify.com/lindenbyte/france-new-companies) · [Docs](https://lindenbyte-studio.github.io/actors/france-new-companies.html) · [Tutorial](https://dev.to/lindenbyte/get-a-daily-list-of-newly-registered-french-companies-in-your-niche-by-naf-code-and-departement-4ld3) |
| [SEC Form D Feed: Recently Funded Companies & Private Placements](https://apify.com/lindenbyte/sec-form-d-recently-funded-companies) | Daily feed of new SEC Form D filings: companies that just raised money in private placements. Amount raised and offered, investors, industry, state, exemption, address and phone, straight from EDGAR. Filters, only-new-since-last-run, CSV ready. Pay per filing. | $0.006 per form D filing ($6.00 per 1,000) | [Store](https://apify.com/lindenbyte/sec-form-d-recently-funded-companies) · [Docs](https://lindenbyte-studio.github.io/actors/sec-form-d-recently-funded-companies.html) · [Tutorial](https://dev.to/lindenbyte/find-startups-that-just-raised-money-straight-from-sec-form-d-filings-a-free-data-take-on-funding-3lc6) |
| [Company Hiring Signals Monitor: Open Jobs, New & Closed Roles](https://apify.com/lindenbyte/company-hiring-signals-monitor) | Paste company domains and get their open jobs straight from the official job-board APIs (Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Recruitee, Personio). Hiring-signal summaries per company, new and closed roles since the last run. Pay per result. | $0.0015 per job row ($1.50 per 1,000) | [Store](https://apify.com/lindenbyte/company-hiring-signals-monitor) · [Docs](https://lindenbyte-studio.github.io/actors/company-hiring-signals-monitor.html) · [Tutorial](https://dev.to/lindenbyte/use-open-job-postings-as-a-sales-signal-which-companies-are-hiring-for-what-from-just-a-domain-p9i) |
| [Website Contact Page & Company Profile Finder](https://apify.com/lindenbyte/website-contact-company-profile-finder) | Turn a list of domains into company profiles: contact page URL, contact form provider (HubSpot, Typeform, CF7, Gravity Forms...), about/careers/pricing/privacy pages, company social profiles, logo, favicon, name and language. No personal data. Pay only for sites that load. | $0.003 per site profiled ($3.00 per 1,000) | [Store](https://apify.com/lindenbyte/website-contact-company-profile-finder) · [Docs](https://lindenbyte-studio.github.io/actors/website-contact-company-profile-finder.html) · [Tutorial](https://dev.to/lindenbyte/enrich-a-list-of-domains-with-contact-pages-form-tools-and-social-profiles-and-find-who-uses-3k4i) |

### Procurement, tenders and ads intelligence

| Actor | What it does | Price | Links |
|---|---|---|---|
| [SAM.gov Contract Opportunities Scraper (RFPs & Bids)](https://apify.com/lindenbyte/sam-gov-contract-opportunities) | Search US federal contract opportunities on SAM.gov by keyword, NAICS, PSC, set-aside, agency and notice type. Schedule for daily new-RFP alerts. | $0.003 per opportunity ($3.00 per 1,000) | [Store](https://apify.com/lindenbyte/sam-gov-contract-opportunities) · [Docs](https://lindenbyte-studio.github.io/actors/sam-gov-contract-opportunities.html) · [Tutorial](https://dev.to/lindenbyte/get-daily-samgov-rfp-alerts-in-slack-or-email-without-an-api-key-5gli) |
| [EU Public Tenders (TED) Scraper: Bids & Contract Notices](https://apify.com/lindenbyte/eu-ted-tenders-scraper) | Search EU public procurement tenders on TED by keyword, country, CPV code and notice type. Official API, structured data, schedule daily for new-tender alerts. | $0.003 per tender ($3.00 per 1,000) | [Store](https://apify.com/lindenbyte/eu-ted-tenders-scraper) · [Docs](https://lindenbyte-studio.github.io/actors/eu-ted-tenders-scraper.html) · [Tutorial](https://dev.to/lindenbyte/who-wins-eu-public-contracts-in-your-niche-build-a-competitor-list-from-ted-award-notices-5e8h) |
| [Google Ads Transparency Center Scraper: Competitor Ads](https://apify.com/lindenbyte/google-ads-transparency-scraper) | Get every ad an advertiser runs on Google (search, YouTube, display) from the Ads Transparency Center, by name, domain or ID. Filter by region, format and date; schedule for new-ad alerts. | $0.001 per ad ($1.00 per 1,000) | [Store](https://apify.com/lindenbyte/google-ads-transparency-scraper) · [Docs](https://lindenbyte-studio.github.io/actors/google-ads-transparency-scraper.html) · [Tutorial](https://dev.to/lindenbyte/spy-on-your-competitors-google-ads-search-youtube-display-and-get-alerted-when-they-launch-new-3b3h) |

### Website monitoring and change alerts

| Actor | What it does | Price | Links |
|---|---|---|---|
| [Sitemap Monitor: All URLs + New Pages Since Last Run](https://apify.com/lindenbyte/sitemap-monitor-new-pages) | Extract every URL from any website's XML sitemaps (robots.txt discovery, indexes, .xml.gz, hreflang, images) and schedule it to get only NEW pages since the last run. Optional HTTP status and redirect check. | $0.0005 per URL ($0.50 per 1,000) | [Store](https://apify.com/lindenbyte/sitemap-monitor-new-pages) · [Docs](https://lindenbyte-studio.github.io/actors/sitemap-monitor-new-pages.html) · [Tutorial](https://dev.to/lindenbyte/get-alerts-for-new-blog-posts-and-youtube-videos-without-duplicates-2a81) |
| [RSS & Atom Feed Monitor - New Items Only + Feed Finder](https://apify.com/lindenbyte/rss-feed-monitor-new-items) | Read any RSS, Atom, RDF or JSON Feed (or just paste a website / YouTube channel URL and it finds the feed). Schedule it and get only NEW items since the last run, with keyword and date filters. Pay only for new items. | $0.0008 per new feed item ($0.80 per 1,000) | [Store](https://apify.com/lindenbyte/rss-feed-monitor-new-items) · [Docs](https://lindenbyte-studio.github.io/actors/rss-feed-monitor-new-items.html) · [Tutorial](https://dev.to/lindenbyte/get-alerts-for-new-blog-posts-and-youtube-videos-without-duplicates-2a81) |
| [Shopify Catalog & Change Monitor: Prices, Stock, New Products](https://apify.com/lindenbyte/shopify-catalog-change-monitor) | Paste Shopify store domains and get their full public product catalog, or only what changed since the last run: new products, price drops, price increases, restocks, sell-outs and removed products. No browser, no login. Pay per result. | $0.0008 per product row ($0.80 per 1,000) | [Store](https://apify.com/lindenbyte/shopify-catalog-change-monitor) · [Docs](https://lindenbyte-studio.github.io/actors/shopify-catalog-change-monitor.html) · [Tutorial](https://dev.to/lindenbyte/get-alerts-when-a-shopify-store-drops-a-price-restocks-or-adds-a-product-2f3c) |
| [Bulk Website Screenshots + PDF + Visual Change Detection](https://apify.com/lindenbyte/bulk-website-screenshots) | Screenshot hundreds of URLs per run: full page or viewport, desktop/laptop/tablet/mobile, PNG/JPEG/WebP, optional PDF. Hides cookie banners and chat widgets. Schedule it to detect visual changes since the last run. | $0.003 per screenshot ($3.00 per 1,000) | [Store](https://apify.com/lindenbyte/bulk-website-screenshots) · [Docs](https://lindenbyte-studio.github.io/actors/bulk-website-screenshots.html) · [Tutorial](https://dev.to/lindenbyte/screenshot-100-websites-in-one-run-and-get-alerted-when-a-competitors-page-visually-changes-3a64) |

### Website audits and tech research

| Actor | What it does | Price | Links |
|---|---|---|---|
| [Bulk PageSpeed Insights & Core Web Vitals Checker (Sitemap)](https://apify.com/lindenbyte/bulk-pagespeed-core-web-vitals) | Audit hundreds of URLs or a whole sitemap with Google's official PageSpeed Insights API: Lighthouse scores, lab LCP/CLS/TBT, real-user CrUX Core Web Vitals (LCP, INP, CLS) and top fixes, mobile + desktop, with pass/fail thresholds for monitoring. | $0.003 per audit ($3.00 per 1,000) | [Store](https://apify.com/lindenbyte/bulk-pagespeed-core-web-vitals) · [Docs](https://lindenbyte-studio.github.io/actors/bulk-pagespeed-core-web-vitals.html) · [Tutorial](https://dev.to/lindenbyte/audit-core-web-vitals-for-a-whole-sitemap-in-one-run-and-get-alerted-when-pages-fail-2mfc) |
| [SEO Audit Crawler: Bulk Technical Site Checker](https://apify.com/lindenbyte/seo-audit-crawler-bulk-site-checker) | Crawl one or many websites and get a per-page technical SEO audit: titles, meta descriptions, H1s, canonicals, noindex, broken internal links, duplicates, missing alt text, thin content. Pure HTTP, no browser, pay per page. | $0.004 per page audited ($4.00 per 1,000) | [Store](https://apify.com/lindenbyte/seo-audit-crawler-bulk-site-checker) · [Docs](https://lindenbyte-studio.github.io/actors/seo-audit-crawler-bulk-site-checker.html) · [Tutorial](https://dev.to/lindenbyte/audit-any-websites-technical-seo-in-under-a-minute-and-compare-it-with-competitors-using-python-1e04) |
| [Bulk Website Tech Stack Detector (7,000+ technologies)](https://apify.com/lindenbyte/bulk-website-tech-stack-detector) | Detect the technologies behind any list of websites (CMS, ecommerce platform, analytics, CDN, frameworks, versions) with ~7,700 open-source fingerprints, no browser. Schedule 'changes' mode to see which technologies each site added or dropped since the last run. | $0.002 per website analyzed ($2.00 per 1,000) | [Store](https://apify.com/lindenbyte/bulk-website-tech-stack-detector) · [Docs](https://lindenbyte-studio.github.io/actors/bulk-website-tech-stack-detector.html) · [Tutorial](https://dev.to/lindenbyte/find-which-online-shops-run-on-shopify-and-what-else-they-use-bulk-tech-stack-detection-without-33hb) |

### Domain research

| Actor | What it does | Price | Links |
|---|---|---|---|
| [Bulk Domain Availability & Expiry Checker (RDAP)](https://apify.com/lindenbyte/bulk-domain-availability-expiry-checker) | Check thousands of domains for availability, expiry date, registrar, EPP status and nameservers via official registry RDAP (every RDAP TLD), with DNS fallback for ccTLDs. Name x TLD matrix for brand hunting and a monitor mode that outputs only changes. | $0.001 per domain checked ($1.00 per 1,000) | [Store](https://apify.com/lindenbyte/bulk-domain-availability-expiry-checker) · [Docs](https://lindenbyte-studio.github.io/actors/bulk-domain-availability-expiry-checker.html) · [Tutorial](https://dev.to/lindenbyte/find-a-free-brand-name-domain-across-6-tlds-and-watch-your-domain-portfolio-for-expiry-with-rdap-4hfj) |
| [Bulk Domain History Checker (Wayback Machine)](https://apify.com/lindenbyte/wayback-domain-history) | Check the Wayback Machine history of many domains at once: first/last capture, archive age, captures per year, gaps, status codes, redirects to other sites, and archived homepage titles per year with spam, parked and language-change flags. For expired-domain due diligence and SEO. | $0.004 per domain history summary ($4.00 per 1,000) | [Store](https://apify.com/lindenbyte/wayback-domain-history) · [Docs](https://lindenbyte-studio.github.io/actors/wayback-domain-history.html) · [Tutorial](https://dev.to/lindenbyte/check-a-domains-history-before-you-buy-it-bulk-wayback-machine-lookups-for-expired-domain-due-4j6e) |

## Tutorials

- [2026 has two IRS mileage rates: spreadsheet formulas that pick the right one](https://dev.to/lindenbyte/2026-has-two-irs-mileage-rates-spreadsheet-formulas-that-pick-the-right-one-500g)
- [Time card math in JavaScript: 5 bugs that change someone's pay](https://dev.to/lindenbyte/time-card-math-in-javascript-5-bugs-that-change-someones-pay-3dib)
- [Get alerts for new blog posts and YouTube videos without duplicates](https://dev.to/lindenbyte/get-alerts-for-new-blog-posts-and-youtube-videos-without-duplicates-2a81)
- [Enrich a list of domains with contact pages, form tools and social profiles (and find who uses HubSpot forms)](https://dev.to/lindenbyte/enrich-a-list-of-domains-with-contact-pages-form-tools-and-social-profiles-and-find-who-uses-3k4i)
- [Get alerts when a Shopify store drops a price, restocks or adds a product](https://dev.to/lindenbyte/get-alerts-when-a-shopify-store-drops-a-price-restocks-or-adds-a-product-2f3c)
- [Use open job postings as a sales signal: which companies are hiring for what, from just a domain](https://dev.to/lindenbyte/use-open-job-postings-as-a-sales-signal-which-companies-are-hiring-for-what-from-just-a-domain-p9i)
- [Find startups that just raised money, straight from SEC Form D filings (a free-data take on funding alerts)](https://dev.to/lindenbyte/find-startups-that-just-raised-money-straight-from-sec-form-d-filings-a-free-data-take-on-funding-3lc6)
- [Find a free brand-name domain across 6 TLDs (and watch your domain portfolio for expiry) with RDAP and Python](https://dev.to/lindenbyte/find-a-free-brand-name-domain-across-6-tlds-and-watch-your-domain-portfolio-for-expiry-with-rdap-4hfj)
- [Audit any website's technical SEO in under a minute (and compare it with competitors) using Python](https://dev.to/lindenbyte/audit-any-websites-technical-seo-in-under-a-minute-and-compare-it-with-competitors-using-python-1e04)
- [Find which online shops run on Shopify (and what else they use): bulk tech-stack detection without a browser](https://dev.to/lindenbyte/find-which-online-shops-run-on-shopify-and-what-else-they-use-bulk-tech-stack-detection-without-33hb)
- [Check a domain's history before you buy it: bulk Wayback Machine lookups for expired-domain due diligence](https://dev.to/lindenbyte/check-a-domains-history-before-you-buy-it-bulk-wayback-machine-lookups-for-expired-domain-due-4j6e)
- [Get a daily list of newly registered French companies in your niche (by NAF code and département)](https://dev.to/lindenbyte/get-a-daily-list-of-newly-registered-french-companies-in-your-niche-by-naf-code-and-departement-4ld3)
- [Get notified when a competitor publishes new pages: monitor any sitemap for new URLs](https://dev.to/lindenbyte/get-notified-when-a-competitor-publishes-new-pages-monitor-any-sitemap-for-new-urls-39g7)
- [Screenshot 100 websites in one run, and get alerted when a competitor's page visually changes](https://dev.to/lindenbyte/screenshot-100-websites-in-one-run-and-get-alerted-when-a-competitors-page-visually-changes-3a64)
- [Get a daily list of newly incorporated UK companies in your niche (by SIC code and area)](https://dev.to/lindenbyte/get-a-daily-list-of-newly-incorporated-uk-companies-in-your-niche-by-sic-code-and-area-5dc1)
- [Audit Core Web Vitals for a whole sitemap in one run (and get alerted when pages fail)](https://dev.to/lindenbyte/audit-core-web-vitals-for-a-whole-sitemap-in-one-run-and-get-alerted-when-pages-fail-2mfc)
- [Spy on your competitors' Google ads (Search, YouTube, Display) and get alerted when they launch new ones](https://dev.to/lindenbyte/spy-on-your-competitors-google-ads-search-youtube-display-and-get-alerted-when-they-launch-new-3b3h)
- [Who wins EU public contracts in your niche? Build a competitor list from TED award notices](https://dev.to/lindenbyte/who-wins-eu-public-contracts-in-your-niche-build-a-competitor-list-from-ted-award-notices-5e8h)
- [Get daily EU tender alerts for your CPV codes in Slack or email](https://dev.to/lindenbyte/get-daily-eu-tender-alerts-for-your-cpv-codes-in-slack-or-email-3i9j)
- [Get daily SAM.gov RFP alerts in Slack (or email) without an API key](https://dev.to/lindenbyte/get-daily-samgov-rfp-alerts-in-slack-or-email-without-an-api-key-5gli)

---

Built and maintained by Lindenbyte. Some content drafted with AI assistance. [Apify Store](https://apify.com/lindenbyte) · [dev.to](https://dev.to/lindenbyte)

This repository is generated by a script from live Apify and dev.to data; edits here are overwritten.
