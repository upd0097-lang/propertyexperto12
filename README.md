# Property Experto — Website Starter

A premium, responsive Next.js website prototype for Property Experto.

## Run locally (Windows)

1. Install Node.js LTS from https://nodejs.org/
2. Open this folder in Visual Studio Code.
3. In VS Code, choose Terminal → New Terminal.
4. Run:

   npm install

5. Then run:

   npm run dev

6. Open http://localhost:3000 in your browser.

## Included in this prototype

- Premium responsive homepage and brand styling
- Buy / Rent / Commercial tabs
- Location, property type and budget filters
- Search within the sample collection
- Save/favourite buttons (browser session only)
- Property preview / virtual-tour placeholder modal
- Contact and list-property demo forms
- Membership presentation section
- Mobile navigation

## Important: prototype, not yet a live marketplace

The displayed properties, prices and images are illustrative demo content. They are NOT verified live listings. The contact forms do not send or store enquiries. Sign-in is a visual placeholder. Membership prices are proposed examples only. No payment gateway is connected and no money is collected.

Before public launch, the next engineering steps are:
1. Create a Supabase project and add secure database tables and authentication.
2. Replace demo listings with approved real listings and owner/broker verification.
3. Connect enquiry forms to a backend and support inbox.
4. Add server-side Razorpay/Cashfree checkout and verified payment webhooks.
5. Add admin dashboard, audit logs, membership lifecycle and refunds/cancellations.
6. Add real 360° media / 3D scans for actual property tours.
7. Add legal pages, privacy/consent, grievance/support details and applicable RERA checks.

Never put payment secret keys in browser code or commit `.env` files.
