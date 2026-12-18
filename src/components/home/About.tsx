import { Link } from 'react-router'

export default function About() {
  return (
    <section className='bg-[#f7f6f2] px-5 py-14 sm:px-8 md:py-20 md:px-10'>
      <div className='flex flex-col gap-8 border-y border-[#7a7346]/25 py-12 md:py-16 lg:flex-row lg:items-center lg:gap-20'>
        <div className='min-w-0 lg:flex-1'>
          <h2 className='font-serif text-[clamp(2.65rem,5.5vw,5.8rem)] font-normal leading-[1.07] tracking-[-0.04em] text-[#3e4030]'>
            Heal naturally.
            <span className='block italic text-[#7a7346]'>
              Live mindfully.
            </span>
          </h2>
        </div>

        <div className='max-w-xl space-y-5 text-base leading-[1.8] text-[#5e5b47] md:text-lg lg:flex-1'>
          <p>
            At Sattva Holistics, wellbeing is a personal journey. We bring
            together mindful movement, restorative practices and spiritual
            exploration in a compassionate learning environment.
          </p>
          <p>
            Our approach makes space for reflection, relaxation and personal
            growth, encouraging you to reconnect with yourself at your own pace.
          </p>
          <Link
            to='/about-us'
            className='inline-flex items-center gap-3 border-b border-current pb-1 text-sm font-medium text-[#575337] focus-visible:outline focus-visible:outline-offset-4'
          >
            Discover Our Approach <span aria-hidden='true'>↗</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
