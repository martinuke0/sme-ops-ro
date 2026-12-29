# SME Ops RO

Lightweight operations tool for Romanian small businesses: simple invoicing, client tracking, task lists, and WhatsApp-friendly workflows.

## Why this works (demand >> supply of usable tools)

Only ~44% of Romanian SMEs have basic digital intensity (EU average 71%). AI adoption is ~5% (EU ~20%). Most still run on Excel, email, and WhatsApp. They have IT talent in the country but the tools are either too expensive, too complex, or not adapted to local habits (e-Factura, ANAF, cash flow). Productivity is 2-3x lower than potential because of manual processes.

Geographical: everywhere, but start with service businesses in secondary cities (accountants, small construction, HoReCa, trades companies, local shops) where digital tools are rare and owners are practical.

## Profit model

- Freemium: free for 1 user / limited invoices.
- Paid plans: 50-150 RON/month for invoicing + clients + basic reports.
- Higher tier for multi-user or e-Factura integration later.
- Very low CAC via Facebook groups, accountant partnerships, local chambers.

Target: 200-500 paying SMEs for solid monthly revenue. High retention once it replaces Excel.

## Action plan — practical steps

1. **Week 1-2: Talk to owners**
   - Visit 10 local SMEs. Watch how they invoice and track clients.
   - Identify the 2-3 most painful manual steps.

2. **Week 3-4: Manual service or thin MVP**
   - Offer to set up simple Google Sheets + WhatsApp templates for 5 clients (paid).
   - Or launch the basic app.

3. **Month 2: Product**
   - Deploy this app.
   - Focus on invoicing + client list + notes.
   - Make it dead simple — mobile-friendly, Romanian language.

4. **Scale**
   - Partner with accountants (they recommend tools).
   - Content on Facebook groups for entrepreneurs.
   - Add one killer feature based on feedback (e.g. recurring invoices or e-Factura export).

Do not build a full ERP. Solve the daily pain first.

## Tech

- Next.js App Router + Tailwind
- Supabase for data and auth
- Vercel deploy
- Clean architecture, easy to extend

## Run

```bash
npm install
npm run dev
```

---

Practical. Useful. Profitable.
