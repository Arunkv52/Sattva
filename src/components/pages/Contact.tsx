import { Link } from 'react-router'
import Footer from '../Footer'
import Navbar from '../Navbar'

const business = {
  name: 'Sattva Holistics',
  email: 'admin@sattvaholistics.com',
  phone: '+91 99940 53595',
  phoneHref: '+919994053595',
  whatsapp: 'https://wa.me/919994053595',
  address: 'No.87 A, Bharathi Colony, 3rd Street, Peelamedu, Coimbatore - 641 004, Tamil Nadu, India',
  website: 'https://sattvaholistics.com/'
}

const linkClass =
  'break-words font-medium text-[#575337] underline underline-offset-4 hover:text-[#302f21] focus-visible:outline focus-visible:outline-offset-4'

export default function ContactUs() {
  return (
    <>
      <Navbar />

      <main className='min-h-screen bg-[#f7f6f2] px-5 py-14 text-[#454438] sm:px-8 md:py-20 md:px-10'>
        <div className=''>
          <nav aria-label='Breadcrumb' className='mb-6 text-sm text-[#625d45]'>
            <Link to='/' className={linkClass}>Home</Link>
            <span aria-hidden='true' className='mx-2'>/</span>
            <span aria-current='page'>Contact Us</span>
          </nav>

          {/* Introduction */}
          <header className='border-b border-[#7a7346]/25 pb-8 md:pb-10'>
            <h1 className='font-serif text-4xl font-normal leading-tight tracking-tight text-[#3e4030] sm:text-5xl lg:text-6xl'>
              Contact <span className='italic text-[#7a7346]'>Us.</span>
            </h1>
            <p className='mt-5 max-w-[68ch] text-base leading-[1.85] md:text-lg'>
              Thank you for your interest in Sattva Holistics. Whether you're
              exploring our online and offline wellness classes or need help
              with an existing booking, registration, payment or refund,
              we're here to assist you.
            </p>
          </header>

          <div className='flex flex-col gap-10 pt-10 lg:flex-row lg:items-start lg:gap-16'>

            {/* Official business information */}
            <section className='w-full min-w-0 lg:w-2/5'>
              <h2 className='font-serif text-3xl font-normal text-[#3e4030]'>
                Official Contact Details
              </h2>

              <address className='mt-5 border-y border-[#7a7346]/25 py-6 not-italic'>
                <dl className='space-y-6 text-base leading-relaxed'>
                  <div>
                    <dt className='text-sm font-medium text-[#625d45]'>Business name</dt>
                    <dd className='mt-1 font-semibold text-[#3e4030]'>{business.name}</dd>
                  </div>
                  <div>
                    <dt className='text-sm font-medium text-[#625d45]'>Email</dt>
                    <dd className='mt-1'>
                      <a href={'mailto:' + business.email} className={linkClass}>
                        {business.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className='text-sm font-medium text-[#625d45]'>Phone / WhatsApp</dt>
                    <dd className='mt-1'>
                      <a href={'tel:' + business.phoneHref} className={linkClass}>
                        {business.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className='text-sm font-medium text-[#625d45]'>Business address</dt>
                    <dd className='mt-1'>{business.address}</dd>
                  </div>
                  <div>
                    <dt className='text-sm font-medium text-[#625d45]'>Website</dt>
                    <dd className='mt-1'>
                      <a href={business.website} className={linkClass}>
                        {business.website}
                      </a>
                    </dd>
                  </div>
                </dl>
              </address>

              <div className='mt-6 flex flex-wrap gap-3'>
                <a
                  href={'mailto:' + business.email}
                  className='inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#575337] px-5 py-3 text-sm font-medium text-white hover:bg-[#403c29] focus-visible:outline focus-visible:outline-offset-4'
                >
                  Email Us <span aria-hidden='true'>↗</span>
                </a>
                <a
                  href={business.whatsapp}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#575337] px-5 py-3 text-sm font-medium text-[#575337] hover:bg-[#575337]/5 focus-visible:outline focus-visible:outline-offset-4'
                >
                  WhatsApp <span aria-hidden='true'>↗</span>
                </a>
              </div>
            </section>

            {/* Customer support */}
            <section className='min-w-0 flex-1'>
              <h2 className='font-serif text-3xl font-normal text-[#3e4030]'>
                How We Can Help
              </h2>

              <div className='mt-5 divide-y divide-[#7a7346]/20 border-y border-[#7a7346]/20'>
                <div className='py-6'>
                  <h3 className='font-serif text-xl text-[#3e4030]'>Class &amp; Programme Enquiries</h3>
                  <p className='mt-3 text-base leading-relaxed'>
                    Contact us for class schedules, programme details,
                    availability, language, fees, online or offline participation
                    and preparation requirements.
                  </p>
                  <Link to='/classes' className={'mt-3 inline-block text-sm ' + linkClass}>
                    Explore Our Classes
                  </Link>
                </div>

                <div className='py-6'>
                  <h3 className='font-serif text-xl text-[#3e4030]'>Registration &amp; Class Access</h3>
                  <p className='mt-3 text-base leading-relaxed'>
                    If your booking confirmation, online class link or venue
                    information has not arrived, send us your registered name,
                    contact details, class name and booking reference.
                  </p>
                  <Link to='/service-delivery-policy' className={'mt-3 inline-block text-sm ' + linkClass}>
                    Service Delivery Policy
                  </Link>
                </div>

                <div className='py-6'>
                  <h3 className='font-serif text-xl text-[#3e4030]'>Payment Support</h3>
                  <p className='mt-3 text-base leading-relaxed'>
                    If your payment is pending, debited without a booking
                    confirmation or appears duplicated, contact us with the
                    transaction reference, amount and approximate payment date.
                  </p>
                  <p className='mt-3 border-l border-[#7a7346]/50 pl-4 text-sm font-medium leading-relaxed text-[#625d45]'>
                    Never share your OTP, UPI PIN, card CVV or banking password.
                  </p>
                </div>

                <div className='py-6'>
                  <h3 className='font-serif text-xl text-[#3e4030]'>Refund &amp; Cancellation</h3>
                  <p className='mt-3 text-base leading-relaxed'>
                    For cancellation or refund requests, include the class
                    name, scheduled date, registration details and payment
                    reference. We will review the request under our published policy.
                  </p>
                  <Link to='/refund-cancellation-policy' className={'mt-3 inline-block text-sm ' + linkClass}>
                    Refund &amp; Cancellation Policy
                  </Link>
                </div>

                <div className='py-6'>
                  <h3 className='font-serif text-xl text-[#3e4030]'>Privacy &amp; Customer Grievances</h3>
                  <p className='mt-3 text-base leading-relaxed'>
                    For questions about your personal information, complaints
                    or other service concerns, please contact us using our
                    official email address or phone number.
                  </p>
                  <Link to='/privacy-policy' className={'mt-3 inline-block text-sm ' + linkClass}>
                    Privacy Policy
                  </Link>
                </div>
              </div>
            </section>
          </div>

          <div className='mt-10 border-t border-[#7a7346]/25 pt-7 text-sm leading-relaxed text-[#625d45] md:text-base'>
            <p>
              We aim to respond as promptly as possible. Resolution times may
              vary based on the nature of your request and whether verification
              from a payment provider or bank is required.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
