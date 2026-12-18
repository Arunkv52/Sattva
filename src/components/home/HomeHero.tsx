import { Link } from 'react-router'
import StudioImg from '../../assets/home/yoga-studio.jpg'

const consultationUrl = 'https://calendar.app.google/Qx6jKM7bxUobEgBf8'

type HomeHeroProps = {
  imageSrc?: string
  imageAlt?: string
}

export default function HomeHero({
  imageSrc = StudioImg,
  imageAlt = 'A welcoming space for mindful movement and holistic classes'
}: HomeHeroProps) {
  return (
    <section className='bg-[#f7f6f2] px-5 pb-12 pt-10 sm:px-8 md:pb-16 md:pt-16 lg:px-16'>
      <div className='mx-auto flex max-w-[1440px] flex-col items-center gap-10 lg:flex-row lg:gap-16'>
        <div className='min-w-0 w-full lg:flex-[0.9]'>
          <h1 className='font-serif text-[clamp(2.8rem,5.6vw,6rem)] font-normal leading-[1.03] tracking-[-0.04em] text-[#3e4030]'>
            Restore balance.
            <span className='block italic text-[#7a7346]'>
              Reconnect within.
            </span>
          </h1>

          <p className='mt-6 max-w-[48ch] text-base leading-[1.8] text-[#5e5b47] md:text-lg'>
            Explore holistic wellness, mindful movement and spiritual practices
            in a welcoming space for personal growth. Join Sattva Holistics
            online or in person.
          </p>

          <div className='mt-8 flex flex-wrap items-center gap-4'>
            <Link
              to='/classes'
              className='inline-flex min-h-12 items-center justify-center gap-4 rounded-full bg-[#575337] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#403c29] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4'
            >
              Explore Classes
              <span aria-hidden='true'>↗</span>
            </Link>

            <a
              href={consultationUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex min-h-12 items-center justify-center rounded-full border border-[#575337] px-6 py-3.5 text-sm font-medium text-[#575337] transition-colors hover:bg-[#575337]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4'
            >
              Book a Consultation
            </a>
          </div>
        </div>

        <figure className='w-full min-w-0 lg:flex-1'>
          <div className='overflow-hidden'>
            <img
              src={imageSrc}
              alt={imageAlt}
              fetchPriority='high'
              decoding='async'
              className='aspect-[5/4] w-full object-cover sm:aspect-[16/10] lg:aspect-[6/5]'
            />
          </div>
        </figure>
      </div>
    </section>
  )
}
