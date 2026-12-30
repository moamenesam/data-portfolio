import dashboardImg from './assets/dashboard.png'

export type ChartSpec =
  | { kind: 'bars'; values: number[]; labels: string[]; unit?: string; highlight?: number[] }
  | { kind: 'meter'; part: number; total: number; left: string; right: string }
  | { kind: 'curve'; values: number[]; labels: string[] }
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'stats'; items: { value: string; label: string }[] }

export type Project = {
  slug: string
  n: string
  title: string
  kicker: string
  question: string
  cardFinding: string
  metric: string
  metricLabel: string
  tags: string[]
  meta: { label: string; value: string }[]
  did: string[]
  findings: string[]
  recs: string[]
  limits: string[]
  links: { label: string; url: string }[]
  note?: { title: string; body: string }
  viz: ChartSpec
  chart: { title: string; caption: string; spec: ChartSpec }
}

export const site = {
  name: 'Moamen Essam',
  role: 'Data analyst',
  place: 'Minia, Egypt',
  email: 'moameneisam1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/moamen-essam',
  github: 'https://github.com/moamenesam',
  headline: 'Numbers I can defend, not dashboards that look busy.',
  lead:
    'I work on real datasets: bank campaigns, card portfolios, retail transactions, in SQL Server, Power BI and Python. Every project below starts with a business question and ends with a number someone can act on, including the limits of that number.',
  stats: [
    { value: '525,461', label: 'transaction lines analysed' },
    { value: '96,478', label: 'delivered orders measured' },
    { value: '45,211', label: 'campaign contacts ranked' },
    { value: '8', label: 'projects, each with its limits' },
  ],
  about: [
    'I study at the Faculty of Computers and Artificial Intelligence at Lotus University in Egypt, specialising in Artificial Intelligence and Data Science. I came to data from front-end development, which is where I learned that a chart nobody trusts is worse than a table nobody reads.',
    'Most of what is on this site started as a question someone actually asked: why the campaign burns its budget in May, whether two months late already means the account is gone, who the 675 customers who stopped buying were. I write the query, check the number twice, then write down what it does not prove.',
    'Before this I trained through DEPI, ITI and Codveda, and delivered freelance projects end to end. I am looking for a data analyst internship and can start immediately.',
  ],
  skills: [
    { group: 'Analysis and BI', items: ['SQL Server (T-SQL)', 'Power BI', 'Power Query', 'DAX', 'Excel', 'KPI reporting'] },
    { group: 'Python and data', items: ['Python', 'SQLite', 'Streamlit', 'Jupyter'] },
    { group: 'Modelling', items: ['Schema design and 3NF', "ERD (Chen, crow's foot)", 'Data cleaning and audits', 'Data dictionaries'] },
    { group: 'Also', items: ['Arabic (native)', 'English (intermediate)', 'React and front-end, from earlier work'] },
  ],
}

export const projects: Project[] = [
  {
    slug: 'bank-marketing-campaign',
    n: '01',
    title: 'Bank marketing campaign',
    kicker: 'SQL Server · 45,211 phone contacts',
    question: 'Which contacts are worth calling, and where is the campaign wasting effort?',
    cardFinding: 'A customer who said yes before says yes again at **64.7%**, 5.5× the campaign average.',
    metric: '64.7%',
    metricLabel: 'conversion, previous success',
    tags: ['T-SQL', 'SQL Server', 'UCI data'],
    meta: [
      { label: 'Dataset', value: '45,211 contacts · 17 columns · May 2008 – Nov 2010' },
      { label: 'Stack', value: 'T-SQL · SQL Server · 11 analysis queries' },
      { label: 'Scope', value: 'Conversion by segment, channel, month and attempts' },
      { label: 'Status', value: 'Analysis scripts, not a production system' },
    ],
    did: [
      'Loaded the original archive file as-is: 45,211 rows, semicolon-delimited, no values touched.',
      'Wrote eleven T-SQL queries, each labelled with the business question it answers.',
      'Loaded the data as INSERT statements so the scripts run on any local instance without bulk-load permissions.',
      'Reported every segment with at least 200 contacts; smaller groups are too noisy to act on.',
    ],
    findings: [
      'The campaign converts **11.70%** of the people it calls: 5,289 subscriptions from 45,211 contacts.',
      "The previous campaign's outcome is the strongest field in the file. Success 64.73%, other 16.68%, failure 12.61%, never contacted 9.16%.",
      'May holds **30.45%** of all contacts and converts 6.72%, the worst month in the file. March converts 51.99% on 477 contacts, October 43.77% on 738.',
      'Blue-collar is the largest job group (9,732 contacts) and the worst performer at 7.27%; retired customers convert at 22.79% and students at 28.68%.',
      'A list of previous success + cellular + no housing loan is 940 contacts at **70.43%**: 2.1% of the volume, 12.5% of the subscriptions.',
      'Repeating calls in the same campaign stops paying: first contact 14.60%, sixth or later 5.81% on 4,355 attempts.',
    ],
    recs: [
      'Call the previous-success list first. 1,511 people at 64.73% needs no model; it is a WHERE clause.',
      'Drop or re-verify the 13,020 contacts with an unknown channel: 4.07% conversion, 28.8% of the effort for 10.0% of the subscriptions.',
      'Move budget out of May into September to December.',
      'Cap attempts at two or three per customer.',
      'Filter the cold list on existing loans: a housing loan halves the conversion rate.',
    ],
    limits: [
      'Call duration predicts the outcome almost perfectly (0.19% under a minute, 48.36% over ten) but is only known after the call, so it is reported as an explanation, never as a targeting rule.',
      'One bank, one product, 2008–2010 data. The rates will not transfer to another market unchanged.',
      'No cost per call in the data, so conversion rate stands in for value, not profit.',
    ],
    links: [{ label: 'Repository', url: 'https://github.com/moamenesam/bank-marketing-campaign-analysis-sql' }],
    viz: { kind: 'bars', values: [64.73, 16.68, 12.61, 9.16], labels: ['success', 'other', 'failure', 'never'], highlight: [0] },
    chart: {
      title: 'Conversion by outcome of the previous campaign',
      caption: 'Percent of contacts that subscribed, by the outcome of the previous campaign. 45,211 contacts.',
      spec: { kind: 'bars', values: [64.73, 16.68, 12.61, 9.16], labels: ['success', 'other', 'failure', 'never contacted'], highlight: [0] },
    },
  },
  {
    slug: 'credit-card-default',
    n: '02',
    title: 'Credit card default risk',
    kicker: 'SQL Server · 30,000 accounts',
    question: 'Which accounts will default next month, and where is the money actually exposed?',
    cardFinding: 'Two months late is not a warning sign: **69.1%** of those accounts defaulted.',
    metric: '69.1%',
    metricLabel: 'default rate at two months late',
    tags: ['T-SQL', 'SQL Server', 'Risk'],
    meta: [
      { label: 'Dataset', value: '30,000 card accounts · 25 columns · Apr – Sep 2005, Taiwan' },
      { label: 'Stack', value: 'T-SQL · SQL Server · 11 analysis queries' },
      { label: 'Scope', value: 'Repayment behaviour, utilisation, balance at risk, one screening rule' },
      { label: 'Status', value: 'Analysis scripts, not a production system' },
    ],
    did: [
      'Kept every row of the original file; the only change is readable column names, documented in the README.',
      'Wrote eleven queries covering the portfolio rate, repayment status, utilisation, balance exposure and candidate rules.',
      'Measured exposure in money as well as accounts, because a rate on a small balance is not the same risk.',
      'Tested one screening rule against the whole portfolio and reported the false alarms with it.',
    ],
    findings: [
      '**22.12%** of the portfolio defaulted: 6,636 of 30,000 accounts.',
      'Repayment status is the strongest predictor in the data. Up to date 13.83%, one month late 33.95%, two months late 69.14%, three or more 71.92%.',
      'Counting late months over the six-month window is just as clear: none 11.71%, one 29.82%, two 38.76%, three or more **59.99%**.',
      'Risk sits in accounts more than in balance. The 3+ late group is 12.4% of accounts and 36.26% of defaulted balance, while the clean book holds 72% of the balance at 11.71%.',
      'One rule (at least one late month in the last six) selects 10,069 accounts (33.56%), holds 4,302 of the 6,636 defaults, and lifts the default rate of the working list from 22.12% to **42.73%**.',
    ],
    recs: [
      'Review on repayment behaviour, not demographics: education, marital status and sex move the rate by a few points, repayment status moves it from 13.83% to 71.92%.',
      'Trigger a manual review at the first late month, not the second.',
      'Watch the low-limit book: under 50,000 NT dollars defaults at 31.79% across 7,676 accounts.',
      'Treat a month with no payment at all as a red flag (39.77%), stronger than utilisation on its own.',
      'Do not cut the clean book. It is 72% of the balance at 11.71% and where the interest income sits.',
    ],
    limits: [
      'Six months of history only, so no seasonality or longer cycle is visible.',
      'The target is next-month default, not loss given default, so no recovery or provisioning figure is implied.',
      'Amounts are 2005 New Taiwan dollars, unadjusted for inflation.',
      'Descriptive analysis, in-sample: these are observed rates, not a fitted model.',
    ],
    links: [{ label: 'Repository', url: 'https://github.com/moamenesam/credit-card-default-analysis-sql' }],
    viz: { kind: 'bars', values: [11.71, 29.82, 38.76, 59.99], labels: ['0', '1', '2', '3+'], highlight: [3] },
    chart: {
      title: 'Default rate by number of late months in the last six',
      caption: 'Percent of accounts that defaulted the next month, by how many of the last six months were paid late.',
      spec: { kind: 'bars', values: [11.71, 29.82, 38.76, 59.99], labels: ['none', 'one', 'two', 'three or more'], highlight: [3] },
    },
  },
  {
    slug: 'ecommerce-customer-segmentation',
    n: '03',
    title: 'E-commerce segmentation and retention',
    kicker: 'Python + SQL · 525,461 transaction lines',
    question: 'Who are the customers worth keeping, and how quickly is the business losing the rest?',
    cardFinding: 'The top 10% of customers produce **59.8%** of revenue. The bottom half produces 8.0%.',
    metric: '59.8%',
    metricLabel: 'revenue from the top 10%',
    tags: ['Python', 'SQL', 'RFM'],
    meta: [
      { label: 'Dataset', value: '525,461 lines · 4,312 customers · Dec 2009 – Dec 2010, UK' },
      { label: 'Stack', value: 'Python · SQLite · SQL · RFM views + ten queries' },
      { label: 'Scope', value: 'Revenue concentration, RFM segments, monthly cohorts, data quality' },
      { label: 'Status', value: 'Runs end to end in about six seconds' },
    ],
    did: [
      'Python loads the compressed CSV into SQLite and runs every calculation as SQL, so the excluded rows can still be counted.',
      'Built four views: sales, RFM, RFM scores, RFM segments; quintile scores are cut from this customer base, not a standard.',
      'Wrote ten named queries and wrote each result to its own CSV, so every number on this page can be re-run.',
      'Cleaning lives in SQL, not in the loader: 10,206 cancellation lines and 103,901 lines with no customer id are excluded and reported, not silently dropped.',
    ],
    findings: [
      'One year of trading: 19,213 orders, 4,312 customers, **8,832,003.26** in revenue, average order value 459.69.',
      'Revenue is extremely concentrated: the top decile is 431 customers and 59.83% of revenue; the bottom half is 7.99%.',
      'Champions are 24.77% of customers and **66.57%** of revenue. The at-risk group is 675 customers holding 1,117,351.37 of past spend and averaging 144 days since their last order. They used to buy like loyal customers and simply stopped.',
      'A third of the base bought once: 1,419 customers (32.91%). 242 customers ordered 13 or more times and account for 6,298 of the 19,213 orders.',
      'Retention decays fast: of 955 customers who first bought in December 2009, 35.3% returned the next month and 37.7% were still active by month six.',
      'Two data holes matter: 103,901 lines (19.8%) carry no customer id and hold 1,473,888.75 of revenue, and cancellations are worth -629,855.37, 6.7% of gross sales.',
    ],
    recs: [
      'Protect the top 10%: 431 customers carry 59.83% of revenue, so an account manager on that list is worth more than any acquisition campaign.',
      'Win back the 675 at-risk customers first: proven spend, recent enough to react to an email.',
      'Stop counting one-order customers as customers. The second order is the real conversion event.',
      'Plan stock and staff around September to November: the peak month runs 1.7× the average.',
      'Fix the missing customer ids at the till; 19.8% of lines cannot be attributed.',
    ],
    limits: [
      'One year of data, so recency is measured against 9 December 2010 and an early-year customer looks inactive partly because of the window.',
      'The retailer is a wholesaler, so frequency and value run far above consumer retail and the segment thresholds reflect that.',
      'No cost, margin or marketing spend, so revenue stands in for value.',
    ],
    links: [{ label: 'Repository', url: 'https://github.com/moamenesam/ecommerce-customer-segmentation-python-sql' }],
    viz: { kind: 'bars', values: [66.57, 14.13, 12.65, 4.05, 1.35, 1.26], labels: ['champ.', 'loyal', 'at risk', 'hibern.', 'attn.', 'new'], highlight: [0] },
    chart: {
      title: 'Share of revenue by RFM segment',
      caption: 'Percent of the 8,832,003.26 total revenue held by each segment. Segment shares of customers: 24.77%, 19.55%, 15.65%, 24.37%, 7.70%, 7.95%.',
      spec: { kind: 'bars', values: [66.57, 14.13, 12.65, 4.05, 1.35, 1.26], labels: ['champions', 'loyal', 'at risk', 'hibernating', 'needs attention', 'new'], highlight: [0] },
    },
  },
  {
    slug: 'movie-ratings',
    n: '04',
    title: 'Movie ratings',
    kicker: 'SQL Server · 100,836 ratings',
    question: 'Does a high average rating mean a good film, or a film that few people bothered to rate?',
    cardFinding: 'Raw averages reward three enthusiastic ratings. Weighted by vote count, the top film scores **4.303**, not 4.43.',
    metric: '4.303',
    metricLabel: 'top weighted rating',
    tags: ['T-SQL', 'SQL Server', 'Ranking'],
    meta: [
      { label: 'Dataset', value: '100,836 ratings · 610 users · 9,724 films, 1996 – 2018' },
      { label: 'Stack', value: 'T-SQL · SQL Server · 12 analysis queries' },
      { label: 'Scope', value: 'Rating distribution, genres, decades, weighted ranking, rater concentration' },
      { label: 'Status', value: 'Analysis scripts, not a production system' },
    ],
    did: [
      'Parsed release years out of the titles and split the pipe-separated genre column into one row per film and genre.',
      'Converted the unix timestamps into rated dates so ratings could be read by year.',
      'Wrote twelve queries, including a Bayesian weighted rating with a minimum vote count.',
      'Compared the raw top list with the weighted one to see which films only survive on a small sample.',
    ],
    findings: [
      'The catalogue average is **3.502**. The modal rating is 4.0 (26.60%) and only 13.10% of ratings are five stars, so the scale leans generous and the mean discriminates badly on its own.',
      'Raw average rewards small samples. Weighting towards the catalogue mean with m = 50 keeps The Shawshank Redemption first (4.303 from 317 ratings) and moves The Godfather Part II from 4th to 14th.',
      'Popular films rate higher, and it is a selection effect: films with 200+ ratings average 4.08 and never fall below 3.45, while films with under five ratings average 3.21 and range from 0.5 to 5.0.',
      'Genre averages are close: Film-Noir leads at 3.92 on 870 ratings, Horror trails at 3.26. The 0.66-star spread is smaller than the spread inside any single genre.',
      'The heaviest decile (61 users) produced **47.72%** of all ratings and rates 3.36, against 3.60–3.82 for the lighter deciles. Any catalogue average is mostly a few dozen harsh raters.',
    ],
    recs: [
      'Never rank by raw average; use a weighted rating with a minimum vote count.',
      'Set a threshold before publishing a top-N list: at 100 ratings the list is stable, below 20 it is noise.',
      'Treat genre averages as description, not recommendation.',
      "Normalise per user before using the data for anything, or a product learns one panel's taste.",
      'Do not use the tags as content metadata: the most used tag is a personal queue label.',
    ],
    limits: [
      '610 volunteer users who chose to rate films; the ratings say as much about the panel as about the films.',
      '6,074 of 9,724 films have fewer than five ratings, so per-film statistics outside the popular head are unreliable.',
      'The Bayesian prior of m = 50 is a choice, not a fitted parameter.',
    ],
    links: [{ label: 'Repository', url: 'https://github.com/moamenesam/movie-ratings-analysis-sql' }],
    viz: { kind: 'bars', values: [1.36, 2.79, 1.78, 7.49, 5.5, 19.88, 13.03, 26.6, 8.48, 13.1], labels: ['0.5', '1', '1.5', '2', '2.5', '3', '3.5', '4', '4.5', '5'], highlight: [7] },
    chart: {
      title: 'Distribution of 100,836 ratings',
      caption: 'Percent of all ratings at each half-star value. 4.0 is the mode at 26.60%.',
      spec: { kind: 'bars', values: [1.36, 2.79, 1.78, 7.49, 5.5, 19.88, 13.03, 26.6, 8.48, 13.1], labels: ['0.5', '1', '1.5', '2', '2.5', '3', '3.5', '4', '4.5', '5'], highlight: [7] },
    },
  },
]

projects.push(
  {
    slug: 'sales-dashboard',
    n: '05',
    title: 'Sales performance dashboard',
    kicker: 'Power BI · 1,500 orders, Egypt and Saudi Arabia',
    question: 'Can a manager read the state of the business in thirty seconds?',
    cardFinding: '**66,180,650** in sales, and a funnel that loses 90% of its leads before the Won stage.',
    metric: '66.18M',
    metricLabel: 'sales across 1,500 orders',
    tags: ['Power BI', 'Power Query', 'DAX'],
    meta: [
      { label: 'Dataset', value: '1,500 orders · 15,903 units · FY2026, Egypt and Saudi Arabia' },
      { label: 'Stack', value: 'Power BI Desktop · Power Query · DAX' },
      { label: 'Scope', value: 'Revenue, country and channel split, product mix, monthly plan, order funnel' },
      { label: 'Status', value: 'Report built and used as my BI sample' },
    ],
    did: [
      'Cleaned in Power Query: removed 53 duplicate orders and 29 blank rows, and standardised inconsistent country names.',
      'Built a date table and the relationships, then wrote the DAX measures (SUMX, AVERAGEX, DISTINCTCOUNT).',
      'Laid the report out on a single page, with filters for category, order type and date, and actual sales compared with the monthly plan.',
      'Checked every headline number against the unfiltered view, because slicer states were changing the totals.',
    ],
    findings: [
      '**66,180,650** in sales from 15,903 units across 1,500 orders: 44,120 average per order, five sales reps.',
      'Egypt carries 58% (38.5M) and Saudi Arabia 42% (27.7M). Neither market can be dropped.',
      'The channels are close: distributor 34.7%, retail 34.5%, online 30.8%. No single one carries the business.',
      'Laptop is 32.9M, half of revenue; the top three products are 86% of sales.',
      'The funnel leaks hardest at the top: 697 leads → 390 qualified → 223 proposal → 118 negotiation → 72 won. 10% of leads become customers; the biggest single loss by volume is Lead → Qualified (307 leads), by share it is Proposal → Negotiation (47%).',
    ],
    recs: [
      'Watch the proposal to negotiation step: it loses 47% of what reaches it.',
      'Treat product concentration as a risk, not a win: half of revenue on one product line.',
      'Keep the country split visible in every review, because both markets are large enough to change the story.',
    ],
    limits: [
      'One fiscal year and a single sales pipeline, so the seasonal pattern is one observation, not a trend.',
      'The figures on this page are the unfiltered view (66.18M sales, 72 won). An earlier screenshot showing 64M and 70 won was a slicer-filtered view and is not the number to quote.',
    ],
    links: [],
    note: { title: 'Canonical numbers', body: 'Every figure here comes from the unfiltered report. If a screenshot disagrees, the slicers were on.' },
    viz: { kind: 'image', src: dashboardImg, alt: 'The sales dashboard as built in Power BI: totals, sales by country, product and channel, monthly actual against plan, and the order funnel' },
    chart: {
      title: 'The report as built in Power BI',
      caption: 'One page: totals, country, product and channel splits, monthly actual against plan, and the funnel from lead to won.',
      spec: { kind: 'image', src: dashboardImg, alt: 'Sales dashboard: 66M total sales, sales by country, product and channel, monthly actual against plan, and the order funnel from lead to won' },
    },
  },
  {
    slug: 'olist-delivery',
    n: '06',
    title: 'Olist delivery analysis',
    kicker: 'Power BI + SQL · 96,478 delivered orders',
    question: 'Where is the delivery promise breaking, and what does the customer see when it breaks?',
    cardFinding: '**7,820** of 96,478 delivered orders arrived after the estimated date: 8.1% of the marketplace, across nine source tables.',
    metric: '8.1%',
    metricLabel: 'late deliveries',
    tags: ['Power BI', 'SQL', 'Data cleaning'],
    meta: [
      { label: 'Dataset', value: 'Olist, Brazilian marketplace · ~100k orders, 2016 – 2018' },
      { label: 'Stack', value: 'Power BI · Power Query · SQL' },
      { label: 'Scope', value: 'Nine source tables joined; sales overview and delivery performance' },
      { label: 'Status', value: 'Model built; report pages in progress' },
    ],
    did: [
      'Audited nine source tables (orders, items, payments, reviews, customers, products, sellers, geolocation, category translation) before modelling anything.',
      'Wrote a 14-step cleaning log and a 10-sheet data dictionary so every exclusion and type change is on record.',
      'Built the Power BI model from seven clean tables: a date table, the relationships and their direction, then the DAX measures page by page.',
      'Kept a 20-row numbers check table beside the report, so every total can be traced back to a query instead of being taken on trust.',
    ],
    findings: [
      '**7,820** of 96,478 delivered orders arrived after the estimated delivery date, 8.1% of the marketplace.',
      'The model joins nine source tables; the clean layer is nine CSVs, about 66 MB.',
      'The sales overview page is built and checked (revenue trend across Jan 2017 to Aug 2018). The delivery performance page (late rate by state, delivery-days distribution, date and state slicers) is in progress.',
      'The documentation pack that goes with it: a four-page data profiling report, the 14-step cleaning log, the data dictionary, a nine-page Power BI build guide with all 30 DAX measures, a 21-slide presentation and a one-page Arabic summary.',
    ],
    recs: [
      'Read the late rate by state before blaming carriers; the spread across states is the first thing to look at.',
      'Keep the estimated date and the delivered date as separate fields in the model, or the rate cannot be recomputed.',
      'Report the excluded rows with the numbers: a cleaned dataset that cannot show what it dropped is not auditable.',
    ],
    limits: [
      '"Late" here means later than the platform\'s estimated date, which is a forecast, not a contracted service level.',
      '2016–2018 data from one Brazilian marketplace; delivery logistics have changed since.',
      'The remaining report pages are still in progress; the pages above are the ones built and checked.',
    ],
    links: [],
    note: { title: 'Scripts, not a service', body: 'The SQL and DAX are written to run against this dataset; nothing here is deployed to a production server.' },
    viz: { kind: 'meter', part: 7820, total: 96478, left: 'late deliveries', right: '96,478 delivered orders' },
    chart: {
      title: 'Late deliveries against the estimated date',
      caption: 'Delivered orders whose delivery date is later than the estimated date. 7,820 of 96,478.',
      spec: { kind: 'meter', part: 7820, total: 96478, left: 'late deliveries', right: '96,478 delivered orders' },
    },
  },
  {
    slug: 'analytix',
    n: '07',
    title: 'Analytix: a data analysis chatbot',
    kicker: 'Python + Streamlit · DAI313 course project',
    question: 'Can someone with a CSV and no SQL get an answer to "total sales by region"?',
    cardFinding: '23 FAQs, 74 phrasings, 11 operations, and no language model in the answer path.',
    metric: '15/20',
    metricLabel: 'held-out questions answered',
    tags: ['Python', 'SQLite', 'Streamlit'],
    meta: [
      { label: 'Input', value: 'Any CSV or Excel file with a header row' },
      { label: 'Stack', value: 'Python · SQLite · TF-IDF · Streamlit, deployed' },
      { label: 'Scope', value: 'Question routing, SQL generation, column profiling, charts' },
      { label: 'Status', value: 'Deployed on Streamlit Cloud' },
    ],
    did: [
      'Built it with my team for DAI313: a data-analysis assistant that takes any CSV or Excel file and answers questions about it in plain English.',
      "Upload a file, ask in plain English, get the number computed from that file's own columns.",
      'The router matches a question against 131 entries (23 FAQs, 74 phrasings, 11 operations) using TF-IDF and cosine similarity, with a threshold and a margin so an unmatched question gets "I don\'t understand" instead of a wrong total.',
      'The analysis engine turns a match into SQLite SQL: filters, group by month, quarter or year, totals, and row listings.',
      'Column profiling builds chart axis titles from the chosen column and starts the first bin at the real minimum; a negative bin label showed up in testing and was fixed.',
      'Tuned on a 43-question development set, then checked on a 20-question set the tuning never saw: 15/20 after the fixes.',
    ],
    findings: [
      'It is a DAI313 course project, built with my team: the brief was a data-analysis assistant, and our section doctor reviewed how it decides what a question is asking.',
      "It answers from the uploaded file, not from a model's memory: no LLM sits in the answer path.",
      '131 entries route questions to 11 operations, so the app can say it does not understand rather than guess.',
      'On a held-out set of 20 questions, 15 were answered correctly after the fixes; the misses were question wordings the FAQ set did not cover.',
      'It is deployed, not a notebook: the app runs on Streamlit Community Cloud and is used in a live demo, including adding a FAQ and rebuilding the index.',
    ],
    recs: [
      'Cover the phrasings, not just the operations: every miss in testing was a wording, not a missing calculation.',
      'Keep the threshold and margin in one file so they can be tuned and defended in a discussion.',
      'Say what the app cannot do, in the interface. A wrong total costs more trust than an honest "I don\'t understand".',
    ],
    limits: [
      'It only answers questions its operation set covers; a novel calculation needs a new operation in code.',
      "Demo datasets ship with it, so the screenshots use sample data, not a client's.",
    ],
    links: [{ label: 'Live app', url: 'https://analytix-chatbot.streamlit.app/' }],
    note: { title: 'Idle apps sleep', body: 'Streamlit puts idle apps to sleep. If the link opens on a wake button, one click starts the app again.' },
    viz: { kind: 'stats', items: [{ value: '23', label: 'FAQs' }, { value: '74', label: 'phrasings' }, { value: '11', label: 'operations' }, { value: '15/20', label: 'held-out test' }] },
    chart: {
      title: 'What the router covers',
      caption: 'Threshold 0.30 and margin 0.08, chosen on the development set. Below the threshold the app says it does not understand.',
      spec: { kind: 'stats', items: [{ value: '23', label: 'FAQs' }, { value: '74', label: 'question phrasings' }, { value: '11', label: 'operations' }, { value: '131', label: 'total entries' }] },
    },
  },
  {
    slug: 'mehnty-database',
    n: '08',
    title: 'Mehnty marketplace database',
    kicker: 'SQL Server · university team project',
    question: 'Can a whole marketplace lifecycle (request, offer, payment, review) live in one schema?',
    cardFinding: '11 tables in 3NF, two ERD notations, **35** discussion queries on 187 sample rows.',
    metric: '11',
    metricLabel: 'tables, normalised to 3NF',
    tags: ['SQL Server', 'Schema design', 'ERD'],
    meta: [
      { label: 'Domain', value: 'Home-maintenance marketplace · customers, technicians, admins' },
      { label: 'Stack', value: 'SQL Server · T-SQL · SSMS' },
      { label: 'Scope', value: 'ERD, 3NF schema, sample data, 35 discussion queries' },
      { label: 'Status', value: 'Scripts and documentation, not a deployed system' },
    ],
    did: [
      'Led the team on this database course project, built on Mehnty, the home-maintenance marketplace we designed and shipped as a team.',
      'Modelled the marketplace end to end: users with three roles, addresses, service categories, services, technicians, the technician-services link, requests, offers, payments, reviews and a request status history.',
      "Drew the ERD twice, in Chen notation and in crow's foot, because the discussion asked for entities and attributes as well as relationships.",
      'Wrote three scripts that run in order in SSMS: create the database, insert 187 rows of sample data, run the 35 queries.',
      'Kept the SQL plain on purpose. The point is to defend a join in a discussion, not to show off a window function.',
    ],
    findings: [
      'Eleven tables, normalised to 3NF, with the many-to-many between technicians and services resolved through its own table.',
      'Reviews are 1:1 with a request, and request status changes are kept as history rows rather than overwritten, so the lifecycle stays auditable.',
      'The package includes a 25-page English documentation PDF, the ERD in both notations, and the three runnable scripts.',
    ],
    recs: [
      'Model the status history as rows, not as a status column, if anyone will ever ask when something changed.',
      'Resolve many-to-many with a link table even when it looks like extra work; the queries get simpler.',
      'Ship the sample data as INSERT statements so the schema can be rebuilt on any machine without file paths.',
    ],
    limits: [
      'A coursework schema, sized for a discussion, not for production volume or concurrency.',
      'The sample data is synthetic.',
      'The scripts are written for SQL Server and run in SSMS; they are not deployed anywhere.',
    ],
    links: [],
    viz: { kind: 'stats', items: [{ value: '11', label: 'tables' }, { value: '2', label: 'ERD notations' }, { value: '35', label: 'queries' }, { value: '187', label: 'sample rows' }] },
    chart: {
      title: 'Schema at a glance',
      caption: 'Three scripts run in order: create the database, insert the sample rows, run the queries.',
      spec: { kind: 'stats', items: [{ value: '11', label: 'tables' }, { value: '3', label: 'scripts, in order' }, { value: '187', label: 'sample rows' }, { value: '35', label: 'queries' }] },
    },
  }
)

export const revenueCurve: ChartSpec = {
  kind: 'curve',
  values: [59.83, 73.45, 82.01, 87.89, 92.01, 100],
  labels: ['top 10%', '20%', '30%', '40%', '50%', 'all'],
}

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)
