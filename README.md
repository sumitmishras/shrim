# SHRIM
[हिंदी में पढ़ें](README.hi.md) · [Report a bug or suggest a feature](https://github.com/sumitmishras/shrim/issues/new/choose)

A Hindi and English construction website with a cost calculator and a lead management dashboard. The sample services and project content focus on Lucknow, India.

## Follow an enquiry through the code

1. A visitor selects a service, floor area and finish tier. The [estimator](src/lib/leads/estimate.ts) calculates a range using editable rates.
2. The [lead handlers](src/collections/leadsEndpoints.ts) process enquiries. The [lead helpers](src/lib/leads) cover phone validation, scoring and source attribution.
3. A team member can use the [CRM tools](src/lib/crm) to track follow-ups in Indian Standard Time, prepare WhatsApp messages and export CSV files.

For example, at a **sample** rate of ₹2,000 per square foot, two floors of 1,000 square feet each cost ₹40 lakh before extras. A 10% margin gives ₹36–44 lakh. A per-square-foot basement extra uses the footprint once. These figures illustrate the code and are not a quote.

## Local setup

Use Node.js 24.22.1 or newer, npm and Docker Compose. Start with a fresh local database.

```sh
git clone https://github.com/sumitmishras/shrim.git
cd shrim
npm ci
cp .env.example .env
docker compose up -d db
```

In .env, keep the local database URL, set a random PAYLOAD_SECRET and choose local SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD values. Leave optional tracking and messaging credentials empty. Never commit .env.

Once Postgres is ready, run `npm run seed` and then `npm run dev`. Open [the site](http://localhost:3000) or [Payload admin](http://localhost:3000/admin).

## Checks and contributions

- Run `node --experimental-strip-types --test scripts/estimate.test.mjs scripts/crm.test.mjs` to check calculator and CRM examples without installing packages.
- Run `npm run test:logic` for lead, CRM and tracking checks after installing dependencies.
- See the [manual checklist](TESTING_CHECKLIST.md), [tracking notes](TRACKING.md) and [Telegram setup](TELEGRAM_SETUP.md). Keep fictional sample content on disposable local databases only.

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

SHRIM's original code is available under the [MIT License](LICENSE). Third-party materials retain their own licenses, including the [bundled fonts](src/fonts/LICENSE.txt).
