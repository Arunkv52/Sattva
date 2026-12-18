import PolicyLayout, { PolicyList, PolicySection } from './PolicyLayout'
import { policyConfig } from './policyConfig'

export default function RefundCancellationPolicy() {
  const { cancellationNoticeHours, refundInitiationDays } = policyConfig

  return (
    <PolicyLayout
      title='Refund & Cancellation Policy'
      description='Sattva Holistics aims to provide a transparent booking experience for online and offline classes. This policy explains cancellation requests, service changes, refund eligibility and the refund process.'
    >
      <PolicySection title='1. Cancellation by Participants'>
        <h3 className='font-semibold text-[#3e4030]'>
          At least {cancellationNoticeHours} hours before the class
        </h3>
        <p>
          A cancellation received at least {cancellationNoticeHours} hours
          before the scheduled class begins is eligible for a full refund
          of the amount paid for the cancelled class.
        </p>
        <h3 className='font-semibold text-[#3e4030]'>
          Less than {cancellationNoticeHours} hours before the class
        </h3>
        <p>
          For an undelivered class that has not started, a participant may
          request a full refund or a free transfer to an available alternative
          class. The transfer is optional and will require the participant's agreement.
          No automatic late-cancellation fee is charged under this policy.
        </p>
        <h3 className='font-semibold text-[#3e4030]'>
          After the session begins or for missed sessions
        </h3>
        <p>
          A completed service is not normally refundable solely because of a
          change of mind. Requests relating to partially delivered services,
          missed sessions or exceptional circumstances will be reviewed
          according to the facts, the agreed booking conditions and applicable
          consumer rights. Refunds required by law will be honoured.
        </p>
      </PolicySection>

      <PolicySection title='2. Cancellation or Rescheduling by Sattva Holistics'>
        <p>
          If we cancel a confirmed class or cannot provide it as agreed, you
          may choose a full refund for the cancelled service or an available
          rescheduled session at no extra cost. A rescheduled booking will
          not be imposed without your agreement.
        </p>
      </PolicySection>

      <PolicySection title='3. Failed, Duplicate or Incorrect Payments'>
        <p>
          If your account is debited but you do not receive a confirmed booking,
          please share your transaction reference with our support team. We
          will check the payment status with the provider. Verified duplicate
          charges, incorrect charges and payments received for unfulfilled
          bookings will be corrected or refunded as applicable.
        </p>
        <p>
          Failed-payment reversals may also be handled directly by the payment
          provider or bank under their applicable timelines.
        </p>
      </PolicySection>

      <PolicySection title='4. Refund Processing Timeline'>
        <p>
          Approved refunds will be initiated within <strong>{refundInitiationDays}</strong>{' '}
          of approval, or sooner where applicable law requires. We will share
          available refund confirmation or reference details.
        </p>
        <p>
          Refunds are normally returned to the original payment method. The
          time taken for the amount to appear in your account after initiation
          depends on the payment provider, payment method and bank.
        </p>
      </PolicySection>

      <PolicySection title='5. How to Request a Cancellation or Refund'>
        <p>
          Send your request to{' '}
          <a href={'mailto:' + policyConfig.email} className='underline underline-offset-4'>{policyConfig.email}</a>{' '}
          or contact our support number below. Please include:
        </p>
        <PolicyList items={[
          'Your registered name and contact details.',
          'Class name, date and booking reference, if available.',
          'Payment transaction reference and amount paid.',
          'Reason for the cancellation or refund request.'
        ]} />
        <p>
          Never send your card PIN, CVV, UPI PIN or OTP. The time of receipt of
          the cancellation request will be used to assess the applicable
          cancellation window.
        </p>
      </PolicySection>

      <PolicySection title='6. Consumer Rights'>
        <p>
          This policy does not restrict any refund, remedy or other right
          available under applicable consumer protection laws, including where
          a service is not delivered or does not match its agreed description.
        </p>
      </PolicySection>
    </PolicyLayout>
  )
}
