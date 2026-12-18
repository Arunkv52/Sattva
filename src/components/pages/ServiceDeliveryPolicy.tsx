import PolicyLayout, { PolicyLink, PolicySection } from './PolicyLayout'
import { policyConfig, policyPaths } from './policyConfig'

export default function ServiceDeliveryPolicy() {
  return (
    <PolicyLayout
      title='Service Delivery Policy'
      description='Sattva Holistics provides learning experiences through online classes and in-person sessions. This policy describes booking confirmation, class access, delivery timelines and support.'
    >
      <PolicySection title='1. Booking Confirmation'>
        <p>
          When payment is required, booking confirmation is sent to the
          registered email address or mobile number{' '}
          {policyConfig.bookingConfirmationTime}. Confirmation includes or
          identifies the class, date, time and applicable delivery format.
          If a confirmed booking cannot be fulfilled, we will contact you
          and arrange an appropriate alternative or refund.
        </p>
      </PolicySection>

      <PolicySection title='2. Online Class Delivery'>
        <p>
          Online classes take place through the digital meeting or learning
          platform identified for the class. Registered participants receive
          their access information and participation instructions{' '}
          {policyConfig.onlineAccessTime}.
        </p>
        <p>
          Participants should use a suitable device and internet connection.
          If access details are missing or the session cannot be accessed,
          contact our support team promptly so we can assist.
        </p>
      </PolicySection>

      <PolicySection title='3. In-Person Class Delivery'>
        <p>
          In-person classes are delivered at the venue communicated during
          booking. The date, start time, venue details and any preparation
          or participation requirements will be shared before the session.
        </p>
        <p>
          Please attend at the time specified in your booking confirmation.
          If the venue changes, we will notify affected participants.
        </p>
      </PolicySection>

      <PolicySection title='4. Delivery Schedule and Included Materials'>
        <p>
          Services are delivered on the scheduled dates and times shown
          during registration. Session duration, number of sessions, access
          period and any included learning materials or certificates, where
          offered, will be described before purchase. Materials are provided
          by the method and timeframe stated in the class listing or confirmation.
        </p>
      </PolicySection>

      <PolicySection title='5. Delays, Changes or Service Interruptions'>
        <p>
          If a session is delayed, cancelled or cannot be delivered as agreed,
          affected participants will be informed and offered a suitable
          alternative or an eligible refund under our{' '}
          <PolicyLink to={policyPaths.refund}>Refund &amp; Cancellation Policy</PolicyLink>.
          We will not require a participant to accept a changed booking
          instead of a refund when a refund is due.
        </p>
      </PolicySection>

      <PolicySection title='6. Shipping and Physical Delivery'>
        <p>
          Our primary offerings are online and in-person classes, so physical
          shipping is not applicable to ordinary class bookings. If a specific
          offering includes a physical product or printed material, its
          delivery charges, method and estimated timeframe must be disclosed
          separately before payment.
        </p>
      </PolicySection>

      <PolicySection title='7. Delivery Support'>
        <p>
          For missing confirmations, class links, venue information or
          delivery-related concerns, contact our support team using the
          details below. Include your class name and booking reference.
        </p>
      </PolicySection>
    </PolicyLayout>
  )
}
