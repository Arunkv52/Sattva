import { Link } from 'react-router'
import EventImage from '../../assets/events/events-image.jpg'

type HeroSectionProps = {
  eventsHref?: string
  calendarUrl?: string
}

const linkClass =
  'break-words font-medium text-[#575337] underline underline-offset-4 hover:text-[#302f21] focus-visible:outline focus-visible:outline-offset-4'


export default function HeroSection({
  eventsHref = '#upcoming-events',
  calendarUrl
}: HeroSectionProps) {
  return (
    <section className='bg-[#faf9f5] px-5 py-16 text-[#29261f] sm:px-8 md:py-24 md:px-10'>
      <div className='flex flex-col items-start gap-10 lg:flex-row lg:gap-20'>
        {/* Event introduction */}
        <div className='w-full lg:w-[42%] md:pt-0 pt-15'>
           <nav aria-label='Breadcrumb' className='mb-6 text-sm text-[#625d45]'>
            <Link to='/' className={linkClass}>
              Home
            </Link>
            <span aria-hidden='true' className='mx-2'>
              /
            </span>
            <span aria-current='page'>Events</span>
          </nav>
          

          <h1 className='mt-5 font-serif text-4xl leading-[1.1] tracking-tight text-[#6b6740] sm:text-5xl xl:text-6xl'>
            A space to
            <span className='block italic'>connect.</span>
          </h1>

          <p className='mt-6 max-w-lg text-base leading-7 text-[#29261f]/80 sm:text-lg sm:leading-8'>
            Discover mindful gatherings, wellness workshops and shared
            experiences designed to deepen your practice and create
            meaningful connections.
          </p>

          <p className='mt-4 max-w-lg text-base leading-7 text-[#29261f]/80'>
            Whether you are beginning your wellness journey or looking
            to explore further, Sattva Holistics welcomes you to learn,
            reflect and grow together.
          </p>

          <div className='mt-8 flex flex-wrap items-center gap-x-6 gap-y-4'>
            <a
              href='https://events.sattvaholistics.com/'
              className='inline-flex items-center gap-4 rounded-full border border-[#6b6740] px-6 py-3 text-sm font-medium text-[#6b6740] transition-colors hover:bg-[#6b6740] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b6740]'
            >
              Explore Upcoming Events
              <span aria-hidden='true'>↓</span>
            </a>

            {calendarUrl && (
              <a
                href={calendarUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='py-3 text-sm font-medium text-[#6b6740] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4'
              >
                View Full Calendar
                <span aria-hidden='true'> ↗</span>
              </a>
            )}
          </div>
        </div>

        {/* Event image */}
        <figure className='relative isolate w-full overflow-hidden lg:w-[58%]'>
          <img
            src={EventImage}
            alt=''
            className='aspect-[4/3] w-full object-cover sm:aspect-[5/4]'
          />

          <div
            aria-hidden='true'
            className='pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent'
          />

          <figcaption className='absolute inset-x-0 bottom-0 p-6 text-white sm:p-10'>
            <p className='font-serif text-3xl leading-tight sm:text-5xl'>
              House of
              <span className='block italic'>Connection</span>
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
