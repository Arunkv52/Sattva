
import Footer from "../Footer";
import Navbar from "../Navbar";

const PrivacyPolicy: React.FC = () => {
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
            Privacy Policy
          </h1>

          <p className="mt-5 max-w-3xl text-sm leading-7 text-[#696b63] sm:text-base sm:leading-8">
            Sattva Holistics (&quot;Sattva Holistics&quot;, &quot;we&quot;,
            &quot;us&quot;, or &quot;our&quot;) respects your privacy and is
            committed to protecting the personal information you provide when
            using our website, registering for online classes, purchasing
            courses, or communicating with us.
          </p>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-[#696b63] sm:text-base sm:leading-8">
            This Privacy Policy explains what information we may collect, how
            we use it, and the choices available to you.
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
            <SectionTitle number="01" title="Information We Collect" />

            <p>
              Depending on how you use our website and services, we may collect
              information such as:
            </p>

            <SubTitle title="Personal Information" />

            <BulletList
              items={[
                "Full name",
                "Email address",
                "Phone number",
                "WhatsApp number",
                "City or general location",
                "Registration details",
                "Course/class selected",
              ]}
            />

            <SubTitle title="Payment Information" />

            <p>
              Payments may be processed through third-party payment gateways
              such as Razorpay.
            </p>

            <p>
              We generally do not directly store your complete debit card,
              credit card, UPI, or banking credentials on our website.
            </p>

            <p>
              Payment information may be processed by the relevant payment
              service provider according to its own privacy policy and security
              practices.
            </p>

            <SubTitle title="Technical Information" />

            <p>
              When you access our website, certain technical information may be
              collected automatically, including:
            </p>

            <BulletList
              items={[
                "IP address",
                "Browser type",
                "Device type",
                "Operating system",
                "Website pages visited",
                "Approximate usage information",
                "Date and time of access",
              ]}
            />
          </section>

          {/* 2 */}
          <section>
            <SectionTitle number="02" title="How We Use Your Information" />

            <p>We may use the information collected to:</p>

            <BulletList
              items={[
                "Process class and course registrations.",
                "Confirm payments.",
                "Provide class access information.",
                "Send Google Meet or other online class links.",
                "Communicate schedule changes.",
                "Respond to questions and support requests.",
                "Process eligible refunds or cancellations.",
                "Maintain registration and transaction records.",
                "Improve our website and services.",
                "Prevent fraud, misuse, or unauthorized activity.",
                "Meet applicable legal and regulatory requirements.",
              ]}
            />
          </section>

          {/* 3 */}
          <section>
            <SectionTitle number="03" title="Communications" />

            <p>
              By registering for a class or submitting your contact
              information, you may receive service-related communications such
              as:
            </p>

            <BulletList
              items={[
                "Registration confirmation",
                "Payment confirmation",
                "Class reminders",
                "Meeting links",
                "Schedule changes",
                "Cancellation or refund updates",
              ]}
            />

            <p>
              Where legally permitted and where applicable consent has been
              obtained, we may also send promotional or informational
              communications.
            </p>

            <p>
              You may request to stop receiving promotional communications by
              contacting us or using an available unsubscribe option.
            </p>
          </section>

          {/* 4 */}
          <section>
            <SectionTitle
              number="04"
              title="Google Meet and Other Class Platforms"
            />

            <p>
              Online classes may be conducted through Google Meet or another
              third-party platform.
            </p>

            <p>
              When you participate in an online class, the third-party platform
              may process certain information according to its own privacy
              policy and terms.
            </p>

            <p>
              Participants should review the relevant third-party platform&apos;s
              privacy practices where necessary.
            </p>
          </section>

          {/* 5 */}
          <section>
            <SectionTitle number="05" title="Cookies" />

            <p>
              Our website may use cookies and similar technologies to:
            </p>

            <BulletList
              items={[
                "Keep the website functioning properly.",
                "Understand website usage.",
                "Improve website performance.",
                "Remember certain preferences.",
                "Support security and fraud prevention.",
              ]}
            />

            <p>
              You can control cookies through your browser settings. Disabling
              certain cookies may affect some website functionality.
            </p>
          </section>

          {/* 6 */}
          <section>
            <SectionTitle number="06" title="Third-Party Services" />

            <p>
              We may use trusted third-party service providers for services such
              as:
            </p>

            <BulletList
              items={[
                "Payment processing",
                "Website hosting",
                "Email communication",
                "WhatsApp or communication services",
                "Online classes",
                "Analytics",
                "Security",
                "Website functionality",
              ]}
            />

            <p>
              These providers may process information necessary to provide
              their services.
            </p>

            <p>
              Examples may include Razorpay, Google services, hosting
              providers, analytics providers, and communication platforms.
            </p>
          </section>

          {/* 7 */}
          <section>
            <SectionTitle number="07" title="Information Sharing" />

            <p>
              We do not sell or rent your personal information for monetary
              gain.
            </p>

            <p>
              We may share necessary information with trusted service providers
              where required to provide our services, process payments, operate
              the website, communicate with participants, or meet legal
              obligations.
            </p>

            <p>
              We may also disclose information where required by applicable
              law, regulation, legal process, or a lawful government request.
            </p>
          </section>

          {/* 8 */}
          <section>
            <SectionTitle number="08" title="Data Security" />

            <p>
              We take reasonable measures to protect personal information
              against unauthorized access, alteration, disclosure, or
              destruction.
            </p>

            <p>
              However, no internet transmission or electronic storage system
              can be guaranteed to be completely secure.
            </p>

            <p>
              Participants should avoid sending sensitive financial
              credentials, passwords, OTPs, or other confidential
              authentication information through email, WhatsApp, or website
              contact forms.
            </p>

            <div className="mt-6 rounded-xl border border-[#e3dcca] bg-[#f7f2e8] p-5">
              <p className="text-sm font-medium leading-7 text-[#5d574c] sm:text-base">
                Sattva Holistics will never ask you to share your payment
                password, UPI PIN, card PIN, or OTP.
              </p>
            </div>
          </section>

          {/* 9 */}
          <section>
            <SectionTitle number="09" title="Data Retention" />

            <p>
              We may retain personal information for as long as reasonably
              necessary to:
            </p>

            <BulletList
              items={[
                "Provide our services.",
                "Maintain registration and payment records.",
                "Resolve disputes.",
                "Prevent fraud.",
                "Comply with legal, accounting, or regulatory obligations.",
              ]}
            />

            <p>
              When information is no longer required, we may delete,
              anonymize, or securely dispose of it where reasonably
              practicable.
            </p>
          </section>

          {/* 10 */}
          <section>
            <SectionTitle number="10" title="Children's Privacy" />

            <p>
              Our services are not intentionally designed to collect personal
              information from children without appropriate consent.
            </p>

            <p>
              If you believe that a child has provided personal information to
              us without appropriate authorization, please contact us so that
              we can review the matter and take reasonable steps where
              necessary.
            </p>
          </section>

          {/* 11 */}
          <section>
            <SectionTitle number="11" title="Your Rights" />

            <p>
              Depending on applicable law, you may have rights regarding your
              personal information, including the ability to:
            </p>

            <BulletList
              items={[
                "Request access to information we hold about you.",
                "Request correction of inaccurate information.",
                "Request deletion of information where legally applicable.",
                "Withdraw consent where processing is based on consent.",
                "Request information about how your data is processed.",
              ]}
            />

            <p>
              To exercise an applicable privacy request, contact us using the
              details below.
            </p>

            <p>
              We may need to verify your identity before processing certain
              requests.
            </p>
          </section>

          {/* 12 */}
          <section>
            <SectionTitle number="12" title="Third-Party Links" />

            <p>
              Our website may contain links to third-party websites or
              services.
            </p>

            <p>
              We are not responsible for the privacy practices, security,
              content, or policies of third-party websites.
            </p>

            <p>
              We recommend reviewing the privacy policy of any third-party
              website before providing personal information.
            </p>
          </section>

          {/* 13 */}
          <section>
            <SectionTitle number="13" title="Changes to This Privacy Policy" />

            <p>
              We may update this Privacy Policy from time to time to reflect
              changes in our services, technology, legal requirements, or
              business practices.
            </p>

            <p>
              The updated version will be published on this page with a revised
              &quot;Last Updated&quot; date.
            </p>
          </section>
        </div>

        {/* Contact */}
        <section className="mt-16 rounded-2xl border border-[#dfe5dc] bg-[#eef3ed] p-6 sm:mt-20 sm:p-8 lg:p-10">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#58705d]">
            Contact Us
          </span>

          <h2 className="mt-3 text-2xl font-semibold text-[#29362c] sm:text-3xl">
            Privacy Questions & Requests
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#656b63] sm:text-base">
            If you have questions, requests, or concerns regarding this Privacy
            Policy or your personal information, please contact us.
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

          <div className="mt-5 rounded-xl border border-[#dce4da] bg-white/60 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#788078]">
              Website
            </p>

            <p className="mt-2 break-all text-sm font-medium text-[#454b45] sm:text-base">
              Sattva Holistics Website
            </p>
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

interface SubTitleProps {
  title: string;
}

const SubTitle: React.FC<SubTitleProps> = ({ title }) => {
  return (
    <h3 className="mb-2 mt-7 text-base font-semibold text-[#3f5b45] sm:text-lg">
      {title}
    </h3>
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

export default PrivacyPolicy;

