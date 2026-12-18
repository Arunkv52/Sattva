# Sattva Holistics — Policy pages

The five pages are React + TypeScript + Tailwind components. They use your
existing React Router dependency. There is no additional package to install.

## Add the pages

Copy the seven source files (.tsx and .ts) into `src/pages/policies/`.
If your project already stores pages elsewhere, keep all seven files together.

Import the five page components in the existing router:

```tsx
import PrivacyPolicy from './pages/policies/PrivacyPolicy'
import TermsAndConditions from './pages/policies/TermsAndConditions'
import RefundCancellationPolicy from './pages/policies/RefundCancellationPolicy'
import ServiceDeliveryPolicy from './pages/policies/ServiceDeliveryPolicy'
import Disclaimer from './pages/policies/Disclaimer'
```

Add these inside your existing `<Routes>` or equivalent nested layout route.
Do not create a second Router.

```tsx
<Route path='/privacy-policy' element={<PrivacyPolicy />} />
<Route path='/terms-and-conditions' element={<TermsAndConditions />} />
<Route path='/refund-cancellation-policy' element={<RefundCancellationPolicy />} />
<Route path='/service-delivery-policy' element={<ServiceDeliveryPolicy />} />
<Route path='/disclaimer' element={<Disclaimer />} />
```

The layout includes all five policy links and customer support details. Keep
your current Navbar and Footer. If your contact route differs, update
`policyPaths.contact` in policyConfig.ts.

## Required before publication / provider review

**These are drafts for owner and legal review, not certified compliance.**

1. Fill in the registered legal business name, full business address, support
   hours, grievance officer and contact details, and actual policy effective date.
2. Confirm the published email and phone are correct and answered.
3. Confirm your actual payment service provider and hosted payment flow. Do not
   use a provider name before it is selected/confirmed.
4. Document actual hosting, enquiry/booking/email/video/analytics providers,
   cookies, data retention and any other data handling. Confirm that the privacy
   statements, including no sale of data and no direct collection of payment
   credentials, match your site. Add appropriate privacy permissions.
5. Approve or revise the proposed full refund/late cancellation terms,
   48-hour cancellation window, 5–7-business-day refund initiation period,
   and online/offline confirmation and delivery timelines. The earlier draft
   described late cancellations as generally non-refundable; this version
   avoids automatic late-cancellation fees and proposes a full refund for
   undelivered sessions cancelled before the start. Do not adopt a restrictive
   penalty without reviewing applicable consumer rules and booking terms.
6. Confirm processes for handling complaints and protecting children's data
   where relevant. Ensure every promised policy process is actually in operation.
7. After the business owner and, where needed, qualified legal adviser approve
   the complete policies, set approvedForPublication to true. The draft notice
   disappears only if the required configuration fields are populated.
8. Display actual prices in INR, class duration, delivery mode, schedule and
   included services before checkout. Link all relevant policies at checkout;
   use an affirmative, non-preselected consent action where required.
9. Make your live website and all policy paths publicly accessible over HTTPS.
   Test a direct URL and browser refresh. A private 192.168.x.x development
   address cannot be reviewed externally. If Vercel returns 404 for a direct
   React SPA route, configure its SPA fallback/rewrite as appropriate for your
   actual deployment; avoid intercepting API endpoints.
10. Complete merchant KYC, confirm the permitted business category with the
    provider and test booking confirmation, captured-payment verification and
    refunds. Do not claim approval until the provider has approved the merchant.

## Check locally

```bash
npm run dev
npm run build
```

The files passed static checks. A complete app, router configuration and
dependency manifest were not supplied; full React compilation and visual checks
must be run in your project.

## Official guidance reviewed

- Razorpay: https://razorpay.com/terms/
- Razorpay: https://razorpay.com/blog/payment-gateway-compliance/
- Cashfree: https://www.cashfree.com/contact-us/
- Government of India Consumer Protection (E-Commerce) Rules:
  https://consumeraffairs.nic.in/sites/default/files/E%20commerce%20rules.pdf
- Ministry of Electronics and Information Technology DPDP Rules commencement:
  https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf

Payment provider review depends on the real business, documents, website,
permitted category and actual practices. Policy pages alone cannot guarantee approval.
