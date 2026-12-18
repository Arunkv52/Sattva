import { Link } from 'react-router'

const consultationUrl = 'https://calendar.app.google/Qx6jKM7bxUobEgBf8'

export default function ConsultationSection() {
  return (
    <section className='bg-[#f7f6f2] px-5 py-14 sm:px-8 md:py-20 md:px-10'>
      <div className=' border-t border-[#7a7346]/25 pt-12 md:pt-16'>
        <div className='flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16'>
          <div className='max-w-2xl'>
            <h2 className='font-serif text-4xl font-normal leading-tight tracking-tight text-[#3e4030] sm:text-5xl lg:text-6xl'>
              Begin with <span className='italic text-[#7a7346]'>a conversation.</span>
            </h2>
            <p className='mt-5 max-w-xl text-base leading-[1.8] text-[#5e5b47] md:text-lg'>
              Not sure which class is right for you? Tell us what you're looking
              for and explore the available learning options with Sattva Holistics.
            </p>
          </div>

          <a
            href={consultationUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex min-h-12 w-fit shrink-0 items-center justify-center gap-4 rounded-full bg-[#575337] px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-[#403c29] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4'
          >
            Book a Consultation <span aria-hidden='true'>↗</span>
          </a>
        </div>

        {/* A simple way to get started */}
        <ol className='mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8 md:mt-12'>
          <li className='border-t border-[#7a7346]/30 pt-5'>
            <h3 className='font-serif text-xl text-[#3e4030] md:text-2xl'>Explore the classes</h3>
            <p className='mt-2 text-sm leading-relaxed text-[#5e5b47] md:text-base'>
              Browse the spiritual and holistic practices that interest you.
            </p>
            <Link
              to='/classes'
              className='mt-3 inline-flex items-center gap-2 border-b border-current pb-0.5 text-sm text-[#575337] focus-visible:outline focus-visible:outline-offset-4'
            >
              View classes <span aria-hidden='true'>↗</span>
            </Link>
          </li>

          <li className='border-t border-[#7a7346]/30 pt-5'>
            <h3 className='font-serif text-xl text-[#3e4030] md:text-2xl'>Ask your questions</h3>
            <p className='mt-2 text-sm leading-relaxed text-[#5e5b47] md:text-base'>
              Discuss your interests, available class formats and schedules
              before deciding.
            </p>
          </li>

          <li className='border-t border-[#7a7346]/30 pt-5'>
            <h3 className='font-serif text-xl text-[#3e4030] md:text-2xl'>Choose your next step</h3>
            <p className='mt-2 text-sm leading-relaxed text-[#5e5b47] md:text-base'>
              Confirm the class details and choose the option that works for you.
            </p>
          </li>
        </ol>
      </div>
    </section>
  )
}
