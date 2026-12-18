import PolicyLayout, { PolicyLink, PolicyList, PolicySection } from './PolicyLayout'
import { policyPaths } from './policyConfig'

export default function TermsAndConditions() {
  return (
    <PolicyLayout
      title='Terms & Conditions'
      description='Welcome to Sattva Holistics. These terms explain the conditions that apply when you access our website, register for an online or in-person class, or purchase a wellness or educational service from us.'
    >
      <PolicySection title='1. Our Services'>
        <p>
          Sattva Holistics offers online and offline holistic wellness classes,
          workshops and related educational experiences. Descriptions, learning
          formats, session duration, availability and any included materials
          will be communicated before you confirm a booking.
        </p>
      </PolicySection>

      <PolicySection title='2. Registration and Booking'>
        <PolicyList items={[
          'Provide accurate and current contact and registration details.',
          'Bookings are subject to availability and successful payment verification when a fee is payable.',
          'Review the class schedule, delivery mode, total price and applicable policies before confirming payment.',
          'Bookings for participants under 18 must be made with the required parent or legal guardian permission.'
        ]} />
        <p>
          A payment receipt alone does not guarantee a confirmed class seat
          if availability or payment verification is pending. We will communicate
          booking confirmation or arrange an appropriate refund if the service
          cannot be provided.
        </p>
      </PolicySection>

      <PolicySection title='3. Fees, Taxes and Payments'>
        <p>
          Fees are quoted in Indian Rupees (INR) unless expressly stated
          otherwise. The applicable price, taxes and any additional fees will
          be disclosed before you authorise payment.
        </p>
        <p>
          Online payments, when offered, are handled through a designated
          third-party payment provider. Do not share payment credentials
          with Sattva Holistics staff. If a payment is debited without a
          confirmed booking, contact our support team with the transaction reference.
        </p>
      </PolicySection>

      <PolicySection title='4. Class Schedule and Delivery'>
        <p>
          Classes are delivered at the date, time and location or online
          platform communicated during booking. If circumstances require a
          schedule change, we will notify affected participants and offer
          a suitable alternative or an eligible refund, in accordance with
          our <PolicyLink to={policyPaths.delivery}>Service Delivery Policy</PolicyLink>{' '}
          and <PolicyLink to={policyPaths.refund}>Refund &amp; Cancellation Policy</PolicyLink>.
        </p>
      </PolicySection>

      <PolicySection title='5. Participant Responsibilities'>
        <PolicyList items={[
          'Follow reasonable safety guidance and respect the instructor and other participants.',
          'Ensure your internet connection and device are suitable for online classes.',
          'Do not share personal class access links with unauthorised individuals.',
          'Participate within your personal comfort and seek appropriate medical advice where needed.'
        ]} />
        <p>
          Disruptive or unsafe conduct may result in reasonable restrictions
          on participation. Any refund consequences will be handled fairly
          and in accordance with applicable law.
        </p>
      </PolicySection>

      <PolicySection title='6. Intellectual Property and Recordings'>
        <p>
          Website content, course materials, recordings and resources owned
          or licensed by Sattva Holistics are provided for authorised personal
          learning. Do not copy, distribute, resell or record sessions without
          appropriate permission. Any authorised recording involving participants
          will be handled with the required notice and permissions.
        </p>
      </PolicySection>

      <PolicySection title='7. Health and Wellness'>
        <p>
          Our services are for general wellness, spiritual exploration and
          educational purposes. They are not medical diagnosis or treatment,
          and no specific physical, emotional or financial result is promised.
          Read our{' '}
          <PolicyLink to={policyPaths.disclaimer}>Health &amp; Wellness Disclaimer</PolicyLink>.
        </p>
      </PolicySection>

      <PolicySection title='8. Cancellations and Refunds'>
        <p>
          Your cancellation and refund rights are described in our{' '}
          <PolicyLink to={policyPaths.refund}>Refund &amp; Cancellation Policy</PolicyLink>.
          Nothing in these terms limits non-waivable consumer rights or
          statutory remedies.
        </p>
      </PolicySection>

      <PolicySection title='9. Privacy'>
        <p>
          Our <PolicyLink to={policyPaths.privacy}>Privacy Policy</PolicyLink>{' '}
          explains how we handle personal information in connection with
          enquiries, bookings and service use.
        </p>
      </PolicySection>

      <PolicySection title='10. Governing Law and Complaints'>
        <p>
          These terms are governed by applicable laws of India. Please contact
          us using the support details below so we can address concerns.
          You retain any right to seek redress from a competent court,
          consumer forum or other authority under applicable law.
        </p>
      </PolicySection>

      <PolicySection title='11. Updates to These Terms'>
        <p>
          Changes will be published on this page. Changes will not
          retrospectively remove rights that applied to a confirmed booking.
        </p>
      </PolicySection>
    </PolicyLayout>
  )
}
