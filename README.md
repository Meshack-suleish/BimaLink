# BimaLink

**Community health insurance funding for vulnerable groups in Tanzania.**

BimaLink is a prototype app built for an innovation competition. It demonstrates a platform where community members can donate funds that go directly to health insurance providers on behalf of verified, uninsured individuals from eligible groups.

## How it works

1. **Beneficiaries** create an account using their NIDA number
2. The app verifies their identity and insurance status via the NIDA API (simulated in prototype)
3. Eligible, uninsured applicants join a funding queue
4. **Donors** contribute any amount via mobile money (M-Pesa, Tigo Pesa, Airtel Money)
5. Funds are disbursed directly to insurance providers (NHIF, Jubilee, AAR)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect the GitHub repo to [vercel.com](https://vercel.com) for automatic deployments.

## Tech stack

- **Next.js 15** (App Router)
- **Tailwind CSS v4**
- **TypeScript**
- **Lucide React** (icons)
- Google Fonts: Sora + DM Sans

## Note

This is a **prototype** — all API calls (NIDA verification, insurance status checks, payment processing) are simulated with realistic loading states and mock data.
