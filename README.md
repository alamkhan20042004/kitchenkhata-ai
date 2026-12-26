# KitchenKhata — AI Restaurant Command Center

A responsive restaurant inventory, cash-flow and Gemini AI advisor demo.

## Features
- Stock ingredients, opening quantities, purchases and usage; low-stock alerts.
- Sales, purchases and expenses ledger; estimated cash surplus calculated in JavaScript (not by AI).
- Gemini AI advisor using summarized restaurant data.
- Gemini natural-language transaction parsing, with mandatory review before save.
- Browser localStorage persistence, JSON backup export/import, sample records.

## Deploy (no local installation required)
1. Upload **contents** of this folder to a GitHub repository.
2. Import repository in Vercel. Framework preset: **Other**, root: `./`.
3. In Vercel Environment Variables add `GEMINI_API_KEY` with your own key from https://aistudio.google.com/apikey . Never commit the key or paste it into public frontend code.
4. Deploy and visit the generated URL. If adding/changing key after deployment, redeploy.
5. Test both Gemini buttons, stock calculations, negative/empty values, and phone view.

Default model: `gemini-2.5-flash`. Optionally set `GEMINI_MODEL` to another model available to your API account. Free-tier quotas/availability vary; billing is not required if your account has free quota.

## Important accounting note
“Estimated cash surplus” = recorded sales − recorded purchases − recorded other expenses. This is **not** accounting profit. It excludes opening inventory valuation, cost-of-goods adjustments, unpaid invoices, tax and depreciation. Demo only; not for business decisions without verification.

## Privacy and limitations
Records are stored only in the browser; no user accounts, database, sync or backups unless exported manually. Clicking an AI button sends the summarized records or entered transaction text to Google Gemini. Do not use real customer or confidential data.

## Suggested demo
1. Overview: inspect low cooking-oil alert and cash summary.
2. Stock: add an ingredient, purchase some, record usage, observe alert changes.
3. Money: record sale and expense, check totals by hand.
4. AI Advisor: request practical suggestions.
5. Smart Entry: enter “bought 10 kg chicken for Rs 6000”, review extracted fields, confirm and see changes.

## Tests
Run `npm test` if desired (requires Node 20+). For deployment, no local commands are required.

## Submission checklist
Confirm uniqueness against the teacher's current project idea sheet. Submit public URL, documentation PDF, LinkedIn post URL, recorded demo and printed hard copy as instructed.
