import { Link } from 'react-router'

const consultationUrl = 'https://calendar.app.google/Qx6jKM7bxUobEgBf8'

export default function Whychooseus() {
  return (
    <section className='bg-[#f7f6f2] px-5 py-14 sm:px-8 md:py-20 md:px-10'>
      <div className='flex flex-col gap-8 border-y border-[#7a7346]/25 py-10 md:py-14 lg:flex-row lg:items-center lg:justify-between lg:gap-16'>
        <div className='min-w-0 max-w-3xl'>
          <h2 className='font-serif text-4xl font-normal leading-tight tracking-tight text-[#3e4030] sm:text-5xl lg:text-6xl'>
            Find your own
            <span className='block italic text-[#7a7346]'>way to wellbeing.</span>
          </h2>

          <p className='mt-5 max-w-xl text-base leading-[1.8] text-[#5e5b47] md:text-lg'>
            Explore the practices that interest you, or book a conversation
            to learn about available classes, formats and participation
            options. You are welcome to begin wherever you are.
          </p>
        </div>

        <div className='flex shrink-0 flex-wrap items-center gap-4 lg:max-w-[280px] lg:flex-col lg:items-start'>
          <Link
            to='/classes'
            className='inline-flex min-h-12 items-center justify-center gap-4 rounded-full bg-[#575337] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#403c29] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4'
          >
            Explore Our Classes
            <span aria-hidden='true'>↗</span>
          </Link>

          <a
            href={consultationUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex min-h-12 items-center justify-center gap-4 rounded-full border border-[#575337] px-7 py-3.5 text-sm font-medium text-[#575337] hover:bg-[#575337]/5 focus-visible:outline focus-visible:outline-offset-4'
          >
            Book a Consultation
            <span aria-hidden='true'>↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
