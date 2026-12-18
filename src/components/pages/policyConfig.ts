/**
 * IMPORTANT: Confirm every blank field and proposed service/refund timeline
 * with the business owner before setting approvedForPublication to true.
 * Do not publish inaccurate business details or data-handling statements.
 */
export const policyConfig = {
  brandName: 'Sattva Holistics',
  legalBusinessName: '', // Registered legal name as shown on merchant KYC
  businessAddress: '', // Complete business address including PIN code
  email: 'admin@sattvaholistics.com',
  phone: '+91 99940 53595',
  phoneHref: '+919994053595',
  supportHours: '', // Actual customer-support working days and hours
  grievanceOfficer: '',
  grievanceEmail: '',
  grievancePhone: '',
  effectiveDate: '', // Actual approved publication date, e.g. 19 December 2026

  paymentProvider: '', // Confirm provider after merchant activation
  dataServiceProviders: '', // Actual hosting, forms, email, booking/video and analytics providers
  cookiesAndAnalytics: '', // Actual cookie/analytics practices and available choices
  dataRetention: '', // Actual retention periods or criteria for each relevant data type

  // Proposed business terms from the earlier policy draft. Confirm first.
  cancellationNoticeHours: 48,
  refundInitiationDays: '5–7 business days',
  bookingConfirmationTime: 'within one business day of verified payment and before the scheduled session',
  onlineAccessTime: 'before the scheduled session begins',

  approvedForPublication: false
}

export const policyPaths = {
  privacy: '/privacy-policy',
  terms: '/terms-and-conditions',
  refund: '/refund-cancellation-policy',
  delivery: '/service-delivery-policy',
  disclaimer: '/disclaimer',
  contact: '/contact'
} as const

export const policyLinks = [
  { title: 'Privacy Policy', path: policyPaths.privacy },
  { title: 'Terms & Conditions', path: policyPaths.terms },
  { title: 'Refund & Cancellation', path: policyPaths.refund },
  { title: 'Service Delivery Policy', path: policyPaths.delivery },
  { title: 'Health & Wellness Disclaimer', path: policyPaths.disclaimer }
] as const

export const policiesReady =
  policyConfig.approvedForPublication &&
  [
    policyConfig.legalBusinessName,
    policyConfig.businessAddress,
    policyConfig.supportHours,
    policyConfig.grievanceOfficer,
    policyConfig.grievanceEmail,
    policyConfig.grievancePhone,
    policyConfig.effectiveDate,
    policyConfig.paymentProvider,
    policyConfig.dataServiceProviders,
    policyConfig.cookiesAndAnalytics,
    policyConfig.dataRetention
  ].every(value => value.trim().length > 0)
