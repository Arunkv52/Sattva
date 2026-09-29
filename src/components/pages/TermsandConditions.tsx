import Footer from "../Footer";
import Navbar from "../Navbar";


const TermsConditions: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#2f352f]">
     <Navbar />

      {/* Main */}
      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        {/* Page Introduction */}
        <section className="mb-12 border-b border-[#e6e2d9] pb-10 sm:mb-14 mt-10">
          <span className="inline-flex rounded-full bg-[#e8eee8] px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#3f5b45]">
            Legal Information
          </span>

          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-[#29362c] sm:text-4xl lg:text-5xl">
            Terms & Conditions
          </h1>

          <p className="mt-5 max-w-3xl text-sm leading-7 text-[#696b63] sm:text-base sm:leading-8">
            These Terms & Conditions govern your use of the Sattva Holistics
            website and your registration for our online classes, courses,
            workshops and related services.
          </p>

          <div className="mt-6 text-sm text-[#77756d] sm:hidden">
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
            <SectionTitle number="01" title="About Sattva Holistics" />

            <p>
              Sattva Holistics provides holistic wellness education, online
              classes, workshops, courses and related learning experiences.
            </p>

            <p>
              Our programs are intended for educational, personal-development
              and wellness purposes. They are not intended to replace
              professional medical, psychological, psychiatric or other
              licensed healthcare advice or treatment.
            </p>
          </section>

          {/* 2 */}
          <section>
            <SectionTitle number="02" title="Eligibility" />

            <p>
              Participants must provide accurate information when registering
              for a class, course or workshop.
            </p>

            <p>
              Participants are responsible for ensuring that they have access
              to a suitable device, stable internet connection, email address
              and any required software or applications needed to attend an
              online class.
            </p>
          </section>

          {/* 3 */}
          <section>
            <SectionTitle number="03" title="Registration" />

            <p>
              Registration is considered complete when the required
              registration information has been submitted and the applicable
              payment has been successfully received.
            </p>

            <p>
              A registration confirmation may be sent to the email address or
              contact number provided during registration.
            </p>

            <p>
              Seats may be limited for certain classes or workshops.
              Registration may close once the available capacity has been
              reached.
            </p>
          </section>

          {/* 4 */}
          <section>
            <SectionTitle number="04" title="Payment" />

            <p>
              Payments for classes, courses, workshops or other paid services
              may be processed through third-party payment gateways such as
              Razorpay.
            </p>

            <p>
              Participants are responsible for providing accurate payment and
              registration information.
            </p>

            <p>
              Prices displayed on the website are subject to change. However,
              once a payment has been successfully completed, the applicable
              fee for that confirmed registration will be governed by the
              terms displayed at the time of registration.
            </p>
          </section>

          {/* 5 */}
          <section>
            <SectionTitle number="05" title="Payment Confirmation" />

            <p>
              After successful payment, participants may receive confirmation
              through email, WhatsApp, SMS or another communication method
              provided during registration.
            </p>

            <p>
              If payment has been deducted from your account but registration
              confirmation has not been received, please contact Sattva
              Holistics with your payment transaction details.
            </p>

            <p>
              Please do not make repeated payments before contacting us
              regarding a potentially failed or pending transaction.
            </p>
          </section>

          {/* 6 */}
          <section>
            <SectionTitle number="06" title="Online Class Access" />

            <p>
              Online classes may be conducted using third-party platforms such
              as Google Meet or other online meeting platforms.
            </p>

            <p>
              Class access links and related instructions may be provided
              through the registered email address, WhatsApp or another
              communication channel.
            </p>

            <p>
              Participants are responsible for joining the class using the
              provided link and maintaining suitable internet connectivity.
            </p>

            <p>
              Sattva Holistics is not responsible for interruptions caused by
              a participant&apos;s internet connection, device, browser,
              software, electricity supply or third-party platform.
            </p>
          </section>

          {/* 7 */}
          <section>
            <SectionTitle number="07" title="Class Schedule and Changes" />

            <p>
              Sattva Holistics reserves the right to change the class
              schedule, timing, instructor, meeting platform or other
              class-related details when reasonably necessary.
            </p>

            <p>
              If a significant change occurs, reasonable efforts will be made
              to notify registered participants using the contact information
              provided during registration.
            </p>

            <p>
              If a class is cancelled by Sattva Holistics, participants may be
              offered a rescheduled session or refund in accordance with the
              applicable Refund & Cancellation Policy.
            </p>
          </section>

          {/* 8 */}
          <section>
            <SectionTitle number="08" title="Participant Conduct" />

            <p>
              Participants are expected to behave respectfully during online
              classes and interactions.
            </p>

            <p>Participants must not:</p>

            <BulletList
              items={[
                "Harass, threaten or abuse instructors or other participants.",
                "Intentionally disrupt an online class.",
                "Share inappropriate, offensive or illegal content.",
                "Attempt to gain unauthorized access to the class or website.",
                "Share another participant's personal information without permission.",
                "Use class content for unauthorized commercial purposes.",
              ]}
            />

            <p>
              Sattva Holistics may remove a participant from a session in cases
              of serious or disruptive misconduct.
            </p>
          </section>

          {/* 9 */}
          <section>
            <SectionTitle
              number="09"
              title="Course Materials & Intellectual Property"
            />

            <p>
              All course materials, presentations, documents, videos, audio
              recordings, graphics, written content, logos, branding and other
              materials provided by Sattva Holistics are protected by
              applicable intellectual property laws.
            </p>

            <p>
              Participants must not, without prior written permission:
            </p>

            <BulletList
              items={[
                "Copy or reproduce course materials.",
                "Sell or commercially distribute course materials.",
                "Upload course materials to public websites or social media.",
                "Share paid course content with non-registered persons.",
                "Record or redistribute classes.",
              ]}
            />

            <p>
              Registration provides the participant with a limited, personal
              and non-transferable right to access the applicable educational
              content.
            </p>
          </section>

          {/* 10 */}
          <section>
            <SectionTitle number="10" title="Recording of Classes" />

            <p>
              If a class is recorded, participants may be informed in advance
              where reasonably practicable.
            </p>

            <p>
              Participants must not independently record, reproduce, publish
              or distribute a class or any portion of it without prior written
              permission from Sattva Holistics.
            </p>
          </section>

          {/* 11 */}
          <section>
            <SectionTitle number="11" title="Wellness Disclaimer" />

            <p>
              Sattva Holistics programs are provided for educational and
              holistic wellness purposes.
            </p>

            <p>
              Information provided during classes should not be considered
              medical diagnosis, medical treatment, emergency care or a
              substitute for advice from a qualified healthcare professional.
            </p>

            <p>
              Participants should consult an appropriate qualified professional
              regarding medical, psychological or other health-related
              concerns.
            </p>

            <p>
              Sattva Holistics does not guarantee any particular physical,
              emotional, financial, spiritual or other personal outcome from
              participation in a class or course.
            </p>
          </section>

          {/* 12 */}
          <section>
            <SectionTitle number="12" title="Third-Party Services" />

            <p>
              Our website or classes may use third-party services including
              payment gateways, video-conferencing platforms, hosting
              providers, analytics services and communication services.
            </p>

            <p>
              Use of such services may be subject to the respective third
              party&apos;s terms and privacy policies.
            </p>

            <p>
              Sattva Holistics is not responsible for outages or failures
              caused by third-party services beyond our reasonable control.
            </p>
          </section>

          {/* 13 */}
          <section>
            <SectionTitle number="13" title="Website Information" />

            <p>
              We make reasonable efforts to keep information on the website
              accurate and up to date. However, occasional errors, omissions
              or changes may occur.
            </p>

            <p>
              Sattva Holistics reserves the right to update, modify or
              discontinue website content, classes, courses or services where
              reasonably necessary.
            </p>
          </section>

          {/* 14 */}
          <section>
            <SectionTitle number="14" title="Limitation of Liability" />

            <p>
              To the extent permitted by applicable law, Sattva Holistics
              shall not be responsible for indirect, incidental, consequential
              or unforeseeable losses arising from the use of the website or
              participation in an online class.
            </p>

            <p>
              Nothing in these Terms & Conditions is intended to exclude any
              liability that cannot legally be excluded under applicable law.
            </p>
          </section>

          {/* 15 */}
          <section>
            <SectionTitle number="15" title="Privacy" />

            <p>
              Personal information submitted through the website or during
              registration will be handled in accordance with our Privacy
              Policy.
            </p>

            <p>
              Please review our Privacy Policy to understand how information
              is collected, used, stored and protected.
            </p>
          </section>

          {/* 16 */}
          <section>
            <SectionTitle number="16" title="Changes to These Terms" />

            <p>
              Sattva Holistics may update these Terms & Conditions from time
              to time.
            </p>

            <p>
              Updated terms will be published on this page with a revised
              &quot;Last Updated&quot; date.
            </p>
          </section>

          {/* 17 */}
          <section>
            <SectionTitle number="17" title="Governing Law" />

            <p>
              These Terms & Conditions shall be governed by and interpreted in
              accordance with the laws of India.
            </p>

            <p>
              Any disputes shall be subject to the jurisdiction of the
              appropriate courts having jurisdiction over Sattva Holistics,
              subject to applicable law.
            </p>
          </section>
        </div>

        {/* Contact */}
        <section className="mt-16 rounded-2xl border border-[#dfe5dc] bg-[#eef3ed] p-6 sm:mt-20 sm:p-8 lg:p-10">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#58705d]">
            Contact Us
          </span>

          <h2 className="mt-3 text-2xl font-semibold text-[#29362c] sm:text-3xl">
            Questions about these Terms?
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#656b63] sm:text-base">
            If you have any questions regarding these Terms & Conditions,
            registrations, classes or payments, please contact us.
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

const SectionTitle: React.FC<SectionTitleProps> = ({ number, title }) => {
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
        <li key={index} className="flex gap-3 text-sm leading-7 text-[#60645d] sm:text-base">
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

export default TermsConditions;
