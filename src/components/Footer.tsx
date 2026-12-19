import { Link } from 'react-router'

import Noise from './Noise'

const quickLinks = [
  { title: 'Home', path: '/' },
  { title: 'About', path: '/about' },
  { title: 'Our Classes', path: '/classes' },
  { title: 'Events', path: '/events' },
  { title: 'Contact', path: '/contact' }
]

const policyLinks = [
  {
    title: 'Privacy Policy',
    path: '/privacy-policy'
  },
  {
    title: 'Terms & Conditions',
    path: '/terms-and-conditions'
  },
  {
    title: 'Refund & Cancellation',
    path: '/refund-cancellation-policy'
  },
  {
    title: 'Service Delivery Policy',
    path: '/service-delivery-policy'
  },
  {
    title: 'Health & Wellness Disclaimer',
    path: '/disclaimer'
  }
]

const SocialLinks = [
  {
    title: 'Facebook',
    link: 'https://www.facebook.com/p/Sattva-Holistics-61594834206579/'
  },
  {
    title: 'Instagram',
    link: 'https://www.instagram.com/sattvaholistic/'
  },
  {
    title: 'Youtube',
    link: 'https://www.youtube.com/@sattvaholistics'
  }
]

const Footer = () => {
  return (
    <footer className='relative bg-[#f2f2f2] md:py-12 py-8 md:px-8 px-5 overflow-hidden'>
      <Noise
        patternSize={160}
        patternScaleX={1.9}
        patternScaleY={1.9}
        patternRefreshInterval={2}
        patternAlpha={10}
      />

      <div className='relative z-10'>
        {/* Main Footer Section */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1.2fr_1.2fr] gap-8 lg:gap-10 md:mt-10 mt-5'>
          {/* About Sattva Holistics */}
          <div>
            <h2 className='text-[#7a7346] text-2xl md:text-3xl font-medium mb-5'>
              Sattva Holistics
            </h2>

            <p className='text-[#7a7346] text-base leading-relaxed max-w-sm'>
              At Sattva Holistics, we guide you toward inner peace, emotional
              wellbeing, and energetic balance. Our healing-centered approach
              supports personal transformation and conscious living in a
              compassionate, uplifting environment.
            </p>

            <p className='text-[#7a7346] text-sm mt-4'>
              Online & Offline Holistic Wellness Classes
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label='Footer quick links'>
            <h3 className='text-[#7a7346] text-lg font-medium mb-5'>
              Quick Links
            </h3>

            <ul className='flex flex-col gap-3'>
              {quickLinks.map(item => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className='text-[#7a7346] text-sm md:text-base hover:underline underline-offset-4 transition-all duration-300'
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal and Policy Links */}
          <nav aria-label='Legal and policy links'>
            <h3 className='text-[#7a7346] text-lg font-medium mb-5'>
              Legal & Policies
            </h3>

            <ul className='flex flex-col gap-3'>
              {policyLinks.map(item => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className='text-[#7a7346] text-sm md:text-base hover:underline underline-offset-4 transition-all duration-300'
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Information */}
          <div>
            <h3 className='text-[#7a7346] text-lg font-medium mb-5'>
              Contact Us
            </h3>

            <address className='not-italic text-[#7a7346] text-sm md:text-base'>
              <ul className='flex flex-col gap-4'>
                {/* Email */}
                <li>
                  <span className='block text-xs opacity-70 mb-1'>Email</span>

                  <a
                    href='mailto:admin@sattvaholistics.com'
                    className='hover:underline wrap-break-word'
                  >
                    admin@sattvaholistics.com
                  </a>
                </li>

                {/* Phone */}
                <li>
                  <span className='block text-xs opacity-70 mb-1'>Phone</span>

                  <a href='tel:+919994053595' className='hover:underline'>
                    +91 99940 53595
                  </a>
                </li>

                {/* Registered Business Address */}
                {/* Add the verified business address here */}
              </ul>
            </address>

            {/* Social Media */}
            <div className='mt-6'>
              <h3 className='text-[#7a7346] text-base font-medium mb-3'>
                Follow Us
              </h3>

              <ul className='flex flex-wrap gap-x-5 gap-y-3'>
                {SocialLinks.map(item => (
                  <li key={item.title}>
                    <a href={item.link}>
                      <span className='text-[#7a7346] text-sm md:text-base underline cursor-pointer'>
                        {item.title}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className='border-t border-[#7a7346]/20 mt-12 pt-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-3'>
          <p className='text-[#7a7346]/80 text-sm'>
            © {new Date().getFullYear()} Sattva Holistics. All rights reserved.
          </p>

          <p className='text-[#7a7346]/80 text-sm'>
            Nurturing Mind, Body & Soul.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
