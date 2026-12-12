# Trading-Challenges-Rader
Discover free Trading Challenges.

A lightweight, static website for a strict directory of formal trading competitions from verified prop firms and exchanges.

## Eligibility policy

A listing is accepted only when **all** of these are confirmed:

- Organiser is a verified prop firm or exchange.
- Formal competition with an official announcement and published rules.
- Free to enter and participate.
- No entry fee, deposit, paid evaluation, account purchase, subscription, platform fee or other mandatory payment.
- Demo or simulated trading only.
- No requirement to trade a funded or personal live account.
- Official source and registration URLs are available.
- Eligibility and key terms are disclosed.

The site intentionally uses a **fail-closed** data rule: missing or false eligibility fields mean the listing will not appear. Do not weaken this rule to increase listing volume.

## Deploy to GitHub Pages

1. Create a new GitHub repository, for example `trading-challenges-radar`.
2. Upload the contents of this folder to the repository root (not the ZIP file itself).
3. In GitHub, open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. GitHub Pages will publish the site. Add a custom domain later if desired.

No build step, package manager, database or server is required for this starter version.

## Add a competition

Edit `data/competitions.json`. It must be a JSON array. Each item should use this schema:

```json
[
  {
    "id": "unique-event-id",
    "title": "Official competition title",
    "organiser": "Verified organiser name",
    "organiserType": "Prop firm",
    "market": "Forex",
    "description": "A concise factual summary written in your own words.",
    "prize": "Prize as stated in official rules",
    "eligibility": "Published eligibility restrictions",
    "registrationStatus": "Open",
    "deadline": "2027-02-28",
    "startDate": "2027-02-01",
    "endDate": "2027-02-28",
    "lastVerified": "2027-01-15",
    "sourceUrl": "https://official-organiser.example/competition-announcement",
    "registrationUrl": "https://official-organiser.example/register",
    "verifiedOrganiser": true,
    "officialAnnouncement": true,
    "formalCompetition": true,
    "freeEntry": true,
    "noDeposit": true,
    "noPurchase": true,
    "noSubscription": true,
    "demoOnly": true,
    "noFundedLiveAccount": true,
    "rulesPublished": true
  }
]
```

### Valid values

- `organiserType`: `Prop firm` or `Exchange`
- `market`: `Forex`, `Crypto`, `Stocks`, `Futures`, or `Multi-asset`
- `registrationStatus`: `Open` or `Upcoming`
- Dates: `YYYY-MM-DD`

Every boolean eligibility field must be explicitly `true`. A missing field causes the listing to be excluded. The frontend also excludes competitions whose deadline has passed.

**Important:** The example above is a schema illustration, not a real competition. Never publish it as an actual event. Verify the organiser and event independently using official sources before adding a real listing. Recheck dates, rules, registration links and any changes to entry conditions regularly.

## Current data status

The included `data/competitions.json` is deliberately empty. No real competition has been preloaded or falsely represented as verified. The site therefore opens with an honest empty state until you add verified listings.

## Submission email

The submission button currently uses `submissions@tradingchallengesradar.com`. Replace this with an email address you control in `index.html` before launch. The footer contact address should also be replaced.

## Domain and branding

The name and domain in the page copy are placeholders for branding. Check domain availability and trademark conflicts before adopting them. Update the page title, metadata, email addresses and branding if you choose a different domain.

## Important limitations of this starter

- This is a static directory. It does not automatically discover, verify or update competitions.
- Search and filters work on the listings stored in the JSON file.
- The submission link opens the visitor's email client; it does not create an online submission database.
- Verification is an editorial process. The site does not independently certify financial safety, guarantee prizes, or endorse organisers.
- Do not scrape sources or republish content in breach of their terms. Use official links and original summaries.
- Add a privacy notice if you later introduce analytics, forms, mailing lists or other data collection.
