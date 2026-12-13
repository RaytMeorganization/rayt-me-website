# Signup and billing

## Get Started and waiting list

Waiting list is **off by default** (`NEXT_PUBLIC_WAITING_LIST` unset or not `true`). Landing Get Started then goes to **`/get-started`** (plan picker + account funnel), not `/sign-up`.

Set `NEXT_PUBLIC_WAITING_LIST=true` to send Get Started to **`/wait`**. The visitor sets a name, email, and password (password stored as a hash). The card at `/wait/WL-……` shows the name and waiting-list id and does not include a QR code. Admin sees the list under Waiting list (email and id, not the password).

## Sign-up gate

`/sign-up` is gated by `NEXT_PUBLIC_WEB_SIGN_UP_DISABLED` (default **true** in `.env.example`; code treats anything other than `false` as disabled). When disabled, marketing CTAs use `/get-started` instead of `/sign-up`.

Optional: `NEXT_PUBLIC_WEB_SIGN_IN_DISABLED=true` pauses sign-in CTAs and routes.

## Website checkout

Checkout is `POST /billing/checkout` with:

```ts
{
  planCode: "pro" | "business"
  interval?: "month" | "year" // default year
  employeeSeats?: number      // Business only
  successUrl?: string
  cancelUrl?: string
}
```

It stays closed (`503`) until:

- `BILLING_PROVIDER=endpoint`
- `STRIPE_SECRET_KEY` **or** `BILLING_CHECKOUT_ENDPOINT` is set (backend requires one of these for `endpoint`)
- Webhooks: Stripe webhook secret and/or `BILLING_WEBHOOK_SECRET` for `POST /billing/provider/confirm`

`BILLING_PROVIDER=sandbox` is rejected when `NODE_ENV=production`.

Website helpers: `lib/website-checkout.ts` — `startWebsiteCheckout`, `openBillingPortal` (`POST /billing/portal`), and `updateBusinessSeats` (`POST /business/billing/seats`).

## Membership is web-only

Pro and Business are purchased only on the website. iOS and Android do **not** sell subscriptions in-app (`POST /mobile/billing/checkout` stays 403). The app shows the same catalog prices and current tier after website checkout.

Admin Payments and each user record show email, verification contacts, rating counts, and invoices. They do not show database passwords or mail API keys.
