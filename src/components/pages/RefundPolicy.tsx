
import Footer from "../Footer";
import Navbar from "../Navbar";

const RefundPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#2f352f]">
      <Navbar />

      {/* Main */}
      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        {/* Page Introduction */}
        <section className="mb-12 mt-10 border-b border-[#e6e2d9] pb-10 sm:mb-14">
          <span className="inline-flex rounded-full bg-[#e8eee8] px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#3f5b45]">
            Legal Information
          </span>

          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-[#29362c] sm:text-4xl lg:text-5xl">
            Refund & Cancellation Policy
          </h1>

          <p className="mt-5 max-w-3xl text-sm leading-7 text-[#696b63] sm:text-base sm:leading-8">
            Thank you for registering for a class, course, workshop, or other
            service offered by Sattva Holistics.
          </p>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-[#696b63] sm:text-base sm:leading-8">
            This Refund & Cancellation Policy explains the circumstances under
            which a participant may cancel a registration or request a refund.
          </p>

          <div className="mt-6 text-sm text-[#77756d]">
            <strong className="font-medium text-[#55584f]">
              Last Updated:
            </strong>{" "}
            28 September 2026
          </div>
        </section>

        {/* Content */}
        <div className="space-y-12 sm:space-y-14">
          {/* 1 */}
          <section>
            <SectionTitle number="01" title="Registration Cancellation by Participant" />

            <p>
              Participants may request cancellation of their registration by
              contacting Sattva Holistics through the official contact details
              provided on the website.
            </p>

            <p>
              Cancellation eligibility depends on the timing of the request and
              the specific class or course.
            </p>

            <p>
              Unless a different refund condition is specifically mentioned on
              the relevant class registration page, the following policy
              applies:
            </p>

            <BulletList
              items={[
                "Cancellation more than 7 days before the scheduled class: Eligible for a refund, subject to applicable payment gateway or transaction charges.",
                "Cancellation within 7 days before the scheduled class: Refund may not be available.",
                "Cancellation after the class has started: No refund will normally be provided.",
                'Failure to attend a class without prior cancellation ("no-show") is generally non-refundable.',
              ]}
            />
          </section>

          {/* 2 */}
          <section>
            <SectionTitle number="02" title="Special Class-Specific Refund Terms" />

            <p>
              Some classes, courses, workshops, or programs may have different
              cancellation or refund conditions.
            </p>

            <p>
              Where different conditions apply, those conditions will be
              clearly displayed on the relevant registration or payment page
              and will take precedence over the general cancellation terms for
              that particular program.
            </p>
          </section>

          {/* 3 */}
          <section>
            <SectionTitle number="03" title="Cancellation by Sattva Holistics" />

            <p>
              Sattva Holistics reserves the right to cancel or reschedule a
              class due to circumstances including, but not limited to:
            </p>

            <BulletList
              items={[
                "Instructor unavailability",
                "Technical issues",
                "Insufficient registrations",
                "Operational reasons",
                "Force majeure events",
                "Other circumstances beyond reasonable control",
              ]}
            />

            <p>
              If Sattva Holistics cancels a paid class and does not provide a
              suitable alternative session, registered participants may be
              offered a refund of the applicable class fee.
            </p>
          </section>

          {/* 4 */}
          <section>
            <SectionTitle number="04" title="Rescheduled Classes" />

            <p>
              If a class is rescheduled, registered participants may be offered
              the opportunity to attend the rescheduled session.
            </p>

            <p>
              Where a participant is unable to attend the rescheduled session,
              the refund or alternative arrangement will be handled according
              to the terms communicated for that particular class.
            </p>
          </section>

          {/* 5 */}
          <section>
            <SectionTitle number="05" title="Technical Problems" />

            <p>Participants are responsible for having:</p>

            <BulletList
              items={[
                "A suitable device",
                "Stable internet connectivity",
                "A compatible browser or application",
                "Working audio/video equipment where required",
              ]}
            />

            <p>
              A refund will generally not be provided solely because a
              participant was unable to attend due to their own internet
              connection, device, power failure, software issue, or other
              personal technical problem.
            </p>

            <p>
              However, genuine technical issues affecting the Sattva Holistics
              class itself will be reviewed on a case-by-case basis.
            </p>
          </section>

          {/* 6 */}
          <section>
            <SectionTitle number="06" title="Payment Failure or Duplicate Payment" />

            <p>
              If an amount is deducted from your bank account but the payment is
              shown as unsuccessful, please contact us with the transaction
              details.
            </p>

            <p>
              If a duplicate payment has been successfully received for the
              same registration, Sattva Holistics will review the transaction
              and, where confirmed, arrange an appropriate refund.
            </p>
          </section>

          {/* 7 */}
          <section>
            <SectionTitle number="07" title="Refund Process" />

            <p>
              Approved refunds will generally be initiated to the original
              payment method used for the transaction.
            </p>

            <p>
              The time taken for the refund to appear in the participant&apos;s
              bank account or card statement may depend on the payment gateway,
              bank, card issuer, or other financial institution.
            </p>

            <p>
              Sattva Holistics cannot guarantee the exact time taken by a bank
              or payment provider to credit the refunded amount.
            </p>
          </section>

          {/* 8 */}
          <section>
            <SectionTitle number="08" title="How to Request a Cancellation or Refund" />

            <p>
              To request a cancellation or refund, contact us using the
              official contact details below.
            </p>

            <p>Please provide:</p>

            <BulletList
              items={[
                "Full name",
                "Registered email address",
                "Phone number",
                "Class/course name",
                "Payment date",
                "Transaction/order ID",
                "Reason for the request",
              ]}
            />

            <p>
              Requests without sufficient transaction information may require
              additional verification.
            </p>
          </section>

          {/* 9 */}
          <section>
            <SectionTitle number="09" title="Non-Transferability" />

            <p>
              Unless specifically approved by Sattva Holistics, a paid
              registration is intended for the registered participant and
              should not be transferred or resold to another person.
            </p>
          </section>

          {/* 10 */}
          <section>
            <SectionTitle number="10" title="No-Show Policy" />

            <p>
              If a participant does not attend a scheduled class without
              contacting Sattva Holistics within the applicable cancellation
              period, the registration will generally be considered used and
              will not be eligible for a refund.
            </p>
          </section>
        </div>

        {/* Important Notice */}
        <section className="mt-16 rounded-2xl border border-[#dfe5dc] bg-[#eef3ed] p-6 sm:mt-20 sm:p-8 lg:p-10">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#58705d]">
            Important
          </span>

          <p className="mt-4 text-sm leading-7 text-[#565d56] sm:text-base sm:leading-8">
            Specific refund conditions displayed on a particular course/class
            registration page may override the general terms stated in this
            policy.
          </p>
        </section>

        {/* Contact */}
        <section className="mt-8 rounded-2xl border border-[#dfe5dc] bg-[#eef3ed] p-6 sm:p-8 lg:p-10">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#58705d]">
            Contact Us
          </span>

          <h2 className="mt-3 text-2xl font-semibold text-[#29362c] sm:text-3xl">
            Cancellation & Refund Requests
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#656b63] sm:text-base">
            For cancellation and refund requests, please contact Sattva
            Holistics using the official contact details below.
          </p>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <ContactItem
              label="Organization"
              value="Sattva Holistics"
            />

            <ContactItem
              label="Email"
              value="shalininagaraj1985@gmail.com"
              href="mailto:shalininagaraj1985@gmail.com"
            />

            <ContactItem
              label="Phone / WhatsApp"
              value="+91 99940 53595"
              href="tel:+919994053595"
            />

            <ContactItem
              label="Address"
              value="102/17 Main Road, Coimbatore, Tamil Nadu"
            />
          </div>

          <p className="mt-7 text-xs leading-6 text-[#777d76] sm:text-sm">
            Please retain your payment confirmation or transaction reference
            until the class or refund process has been completed.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
};

interface SectionTitleProps {
  number: string;
  title: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({
  number,
  title,
}) => {
  return (
    <div className="mb-5 flex items-start gap-4">
      <span className="mt-1 flex h-8 min-w-8 items-center justify-center rounded-full bg-[#e8eee8] px-2 text-[10px] font-bold tracking-wider text-[#58705d]">
        {number}
      </span>

      <h2 className="text-xl font-semibold tracking-tight text-[#303a32] sm:text-2xl">
        {title}
      </h2>
    </div>
  );
};

interface BulletListProps {
  items: string[];
}

const BulletList: React.FC<BulletListProps> = ({ items }) => {
  return (
    <ul className="my-5 space-y-3 pl-1">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex gap-3 text-sm leading-7 text-[#60645d] sm:text-base"
        >
          <span className="mt-2.75 h-1.5 w-1.5 shrink-0 rounded-full bg-[#718675]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
};

interface ContactItemProps {
  label: string;
  value: string;
  href?: string;
}

const ContactItem: React.FC<ContactItemProps> = ({
  label,
  value,
  href,
}) => {
  return (
    <div className="rounded-xl border border-[#dce4da] bg-white/60 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#788078]">
        {label}
      </p>

      {href ? (
        <a
          href={href}
          className="mt-2 block wrap-break-word text-sm font-medium text-[#3f5b45] underline-offset-4 hover:underline sm:text-base"
        >
          {value}
        </a>
      ) : (
        <p className="mt-2 text-sm font-medium text-[#454b45] sm:text-base">
          {value}
        </p>
      )}
    </div>
  );
};

export default RefundPolicy;

