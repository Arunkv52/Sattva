import PolicyLayout, { PolicyList, PolicySection } from './PolicyLayout'
import { policyConfig } from './policyConfig'

export default function PrivacyPolicy () {
  return (
    <PolicyLayout
      title='Privacy Policy'
      description='At Sattva Holistics, we respect your privacy. This policy explains what personal information we handle when you use our website, make an enquiry, register for a class or book our services, and how you can contact us about your information.'
    >
      <PolicySection title='1. Information We Collect'>
        <p>Depending on the service you use, we may collect:</p>
        <PolicyList
          items={[
            'Your name, email address and mobile number when you contact us or register.',
            'Class selection, booking details and attendance information.',
            'Payment status, transaction references and refund records.',
            'Information you choose to provide through enquiry forms or communications.',
            'Technical or website usage information, where such features are enabled.'
          ]}
        />
        <p>
          Please avoid sending unnecessary medical or financial information,
          card security codes, passwords, OTPs or UPI PINs through our enquiry
          forms, email or messages.
        </p>
      </PolicySection>

      <PolicySection title='2. How We Use Your Information'>
        <PolicyList
          items={[
            'Respond to enquiries and provide customer support.',
            'Manage class registrations, bookings, schedules and attendance.',
            'Confirm payments, issue receipts and process eligible refunds.',
            'Provide class links, venue instructions and important service updates.',
            'Maintain website security and improve the service where applicable.',
            'Comply with applicable legal obligations and resolve disputes.'
          ]}
        />
        <p>
          Optional promotional messages should only be sent where an appropriate
          legal basis or permission exists. You can request to stop receiving
          such messages by contacting us.
        </p>
      </PolicySection>

      <PolicySection title='3. Payment Information and Security'>
        <p>
          Online payments, when enabled, are processed by our designated
          third-party payment provider
          {policyConfig.paymentProvider
            ? ' (' + policyConfig.paymentProvider + ')'
            : ''}
          . Sattva Holistics does not directly collect or store full payment
          card details, CVV codes or UPI PINs through its own booking forms. The
          payment provider handles payment credentials under its own applicable
          security and privacy terms.
        </p>
        <p>
          We may retain the transaction reference, amount and payment status
          needed to reconcile bookings, receipts and refunds.
        </p>
      </PolicySection>

      <PolicySection title='4. Information Sharing'>
        <p>
          We share personal information only to the extent necessary to deliver
          services, process transactions, manage communications, protect rights
          or meet legal obligations. We do not sell personal information.
        </p>
        {policyConfig.dataServiceProviders && (
          <p>
            <strong>Service providers:</strong>{' '}
            {policyConfig.dataServiceProviders}
          </p>
        )}
        <p>
          Third-party services may handle information under their own privacy
          terms. Information may also be disclosed when required by a valid
          legal process or competent authority.
        </p>
      </PolicySection>

      <PolicySection title='5. Cookies and Website Analytics'>
        <p>
          Cookies and similar technologies may be used for essential website
          functions, preferences or analytics, depending on the features enabled
          on our website. Non-essential technologies will be managed in
          accordance with applicable requirements.
        </p>
        {policyConfig.cookiesAndAnalytics && (
          <p>{policyConfig.cookiesAndAnalytics}</p>
        )}
        <p>
          You can manage cookies through your browser and any consent controls
          provided by the website.
        </p>
      </PolicySection>

      <PolicySection title='6. Data Security and Retention'>
        <p>
          We take reasonable steps to protect personal information from
          unauthorised access, misuse and loss. No internet-based system can
          guarantee absolute security.
        </p>
        <p>
          Information is retained only as needed for the relevant purposes,
          service administration, accounting, dispute resolution and legal
          obligations.
        </p>
        {policyConfig.dataRetention && <p>{policyConfig.dataRetention}</p>}
      </PolicySection>

      <PolicySection title='7. Your Privacy Choices'>
        <p>
          Subject to applicable law, you may request access to, correction or
          deletion of your personal information, withdraw consent where
          processing is based on consent, and raise a complaint regarding the
          handling of your information.
        </p>
        <p>
          To make a request, contact us at{' '}
          <a
            className='underline underline-offset-4'
            href={'mailto:' + policyConfig.email}
          >
            {policyConfig.email}
          </a>
          . We may need to verify your identity before acting on a request. Some
          records may have to be retained where required by law.
        </p>
      </PolicySection>

      <PolicySection title='8. Children and Guardian Consent'>
        <p>
          A parent or legal guardian must arrange any permitted booking for a
          participant under 18. We do not knowingly collect children's personal
          information without the parental or guardian permission and safeguards
          required by applicable law.
        </p>
      </PolicySection>

      <PolicySection title='9. Changes to This Policy'>
        <p>
          We may update this policy as our services, technology or legal
          requirements change. The current version and its effective date will
          be published on this page.
        </p>
      </PolicySection>
    </PolicyLayout>
  )
}
