# Secret Bible — Financial Projections

*Prepared July 2026 · All figures USD*

---

## 1. Current Actuals (March–July 2026, ~4 months post-launch)

| Metric | Actual | Source |
|--------|--------|--------|
| Registered users | 53 | Production database |
| Paying Pro subscribers | 2 (Premium tier, $7.99/mo) | Production database |
| Free → Pro conversion | 3.8% | In line with 4% model assumption |
| AI study messages | 435 across 82 conversations | Production database |
| Push-notification opt-in | 24 devices (45% of users) | Production database |
| Active ambassadors | 2 | Production database |
| Current MRR | ~$16 | 2 × $7.99 |
| Platform split | 95% mobile / 5% web | Analytics |
| Paid marketing spend to date | $0 | All growth organic |

## 2. Pricing & Revenue Streams

### Subscription tiers (regional pricing, live today)

| Tier | Monthly | Annual (2 months free) | Markets |
|------|---------|------------------------|---------|
| Pro Premium | $7.99 | $79.99 | US, Canada, EU, UK, Australia |
| Pro Emerging | $1.99 | $19.99 | Africa, South Asia, Latin America |

### Planned additional streams

| Stream | Pricing | Assumption |
|--------|---------|------------|
| AI credit packs | $1.99–$19.99 | 10–20% of Pro users, $5–$12/mo avg |
| Church/group licenses | $29–$499/mo (10–500 seats) | 1–2 churches per 10K users |
| In-app donations | Voluntary | 1% of users, ~$5/mo |
| Ads (emerging free tier only) | $1–$3 eCPM | $0.12/free user/mo (moderate) |

## 3. Unit Economics

### Cost per user (AI, GPT-4o-mini)

| User type | Monthly AI cost |
|-----------|-----------------|
| Free user (avg) | $0.004 |
| Heavy Pro user (at daily caps) | $0.33 |

### Net profit per Pro subscriber (mobile, after 30% app-store fee + AI cost)

| Tier | Price | App store (30%) | AI cost | Net (no ambassadors) | Net (with 15%/5% ambassador commissions) |
|------|-------|-----------------|---------|----------------------|------------------------------------------|
| Premium | $7.99 | −$2.40 | −$0.33 | **$5.26 (66%)** | $3.66 (46%) |
| Emerging | $1.99 | −$0.60 | −$0.33 | **$1.06 (53%)** | $0.66 (33%) |

Web subscriptions (Stripe, 2.9% + $0.30) carry materially higher margins but represent only ~5% of volume.

### Key model assumptions

| Assumption | Value | Basis |
|------------|-------|-------|
| Free → Pro conversion | 4% | Conservative for religious apps (industry 3–7%); actuals to date: 3.8% |
| Premium/Emerging split | 50/50 | Global Christian population distribution |
| Annual plan adoption | 30% of Pro | Industry norm |
| Monthly churn target | <8% | Industry avg 5–10% |

## 4. Projections — Scenario A: Current Model (baseline)

Current pricing ($7.99/$1.99), full ambassador program (15%/5%), baseline credit packs.

| Users | Pro users | Subscriptions (net) | Credit packs | Donations | Church | **Net profit/mo** | **Annual** |
|-------|-----------|--------------------|--------------|-----------|--------|-------------------|------------|
| 10K | 400 | $864 | $200 | $500 | $100 | **$1,664** | $20K |
| 50K | 2,000 | $4,320 | $1,000 | $2,500 | $500 | **$8,320** | **$100K** |
| 100K | 4,000 | $8,640 | $2,000 | $5,000 | $1,000 | **$16,640** | **$200K** |
| 500K | 20,000 | $43,200 | $10,000 | $25,000 | $5,000 | **$83,200** | **$998K** |
| 1M | 40,000 | $86,400 | $20,000 | $50,000 | $10,000 | **$166,400** | **$2.0M** |

## 5. Projections — Scenario B: Optimized Model (target)

Premium $9.99 / Emerging $2.99, no ambassador commissions, ads in emerging free tier, aggressive credit packs (20% of Pro @ $12/mo), moderate church licensing.

| Users | Subs (net) | Ads | Credit packs | Donations | Church | **Net profit/mo** | **Annual** |
|-------|-----------|-----|--------------|-----------|--------|-------------------|------------|
| 10K | $1,684 | $576 | $960 | $500 | $300 | **$3,982** | $48K |
| 50K | $8,420 | $2,880 | $4,800 | $2,500 | $1,500 | **$19,908** | **$239K** |
| 100K | $16,840 | $5,760 | $9,600 | $5,000 | $3,000 | **$39,816** | **$478K** |
| 500K | $84,200 | $28,800 | $48,000 | $25,000 | $17,500 | **$201,580** | **$2.42M** |
| 1M | $168,400 | $57,600 | $96,000 | $50,000 | $40,000 | **$408,160** | **$4.90M** |

## 6. Three-Year Growth Plan

Assumes funded user acquisition (ambassador program, church partnerships, ASO, emerging-market campaigns) and migration to the Optimized Model pricing in Year 1.

| | Year 1 (2026–27) | Year 2 (2027–28) | Year 3 (2028–29) |
|---|------------------|------------------|------------------|
| Registered users (EOY) | 25,000 | 100,000 | 400,000 |
| Pro subscribers (4%) | 1,000 | 4,000 | 16,000 |
| Net revenue (annualized, EOY run-rate) | ~$119K | ~$478K | ~$1.9M |
| Fixed costs (infra, tools, support) | ~$12K | ~$36K | ~$90K |
| Marketing/acquisition | ~$60K | ~$150K | ~$400K |

Growth-rate context: user base grew from 0 to 53 in 4 months with zero marketing spend; funded acquisition targets churches and diaspora communities where a single church license onboards 10–500 users at once.

## 7. Cost Structure

| Category | Current | At 100K users |
|----------|---------|---------------|
| Hosting/deployment (Replit) | $25–100/mo | $300–500/mo |
| Database (Neon serverless) | $0–25/mo | $100–200/mo |
| AI costs (free users) | <$1/mo | ~$384/mo (embedded in projections) |
| Email (Resend) | $0–20/mo | $50–100/mo |
| Push notifications (Firebase FCM) | $0 | $0 |
| **Total fixed** | **~$100/mo** | **~$1,000/mo** |

The cost base is almost entirely variable and scales sub-linearly with users — free users cost ~$0.01/month each (AI caps enforced server-side).

## 8. Sensitivity

| Conversion rate | Annual net @ 100K users (Optimized) |
|-----------------|--------------------------------------|
| 3% | ~$390K |
| 4% (base) | ~$478K |
| 5% | ~$560K |
| 7% | ~$730K |

Full 10-scenario model (including church-focused and maximum-revenue variants) available on request.
