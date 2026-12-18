import { Link } from 'react-router'
import FounderImg from '../../assets/about/founder.jpg'

export default function FounderSection() {
  return (
    <section className='bg-[#f7f6f2] px-5 py-14 sm:px-8 md:py-20 md:px-10'>
      <div className='flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:gap-20'>
        <div className='min-w-0 w-full lg:flex-[1.1]'>
          <h2 className='font-serif text-4xl font-normal leading-tight tracking-tight text-[#3e4030] sm:text-5xl lg:text-6xl'>
            Meet the <span className='italic text-[#7a7346]'>Founder.</span>
          </h2>

          <div className='mt-6 border-b border-[#7a7346]/25 pb-5'>
            <h3 className='font-serif text-3xl text-[#3e4030]'>Shalini</h3>
            <p className='mt-1 text-sm text-[#625d45]'>Founder of Sattva Holistics</p>
          </div>

          <div className='mt-6 max-w-xl space-y-4 text-base leading-[1.8] text-[#5e5b47] md:text-lg'>
            <p>
              Driven by a passion for holistic wellbeing and mindful living,
              Shalini founded Sattva Holistics to create a nurturing space
              for balance, self-discovery and personal growth.
            </p>
            <p>
              Through mindful movement, awareness and restorative practices,
              she guides individuals towards a more conscious and balanced
              way of living.
            </p>
          </div>

          <blockquote className='mt-6 max-w-xl border-l border-[#7a7346]/40 pl-5 font-serif text-xl italic leading-relaxed text-[#6b6540] md:text-2xl'>
            “Your body holds wisdom. When you create space to listen,
            healing begins naturally.”
          </blockquote>

          <Link
            to='/about-us'
            className='mt-7 inline-flex items-center gap-4 rounded-full border border-[#575337] px-6 py-3.5 text-sm font-medium text-[#575337] transition-colors hover:bg-[#575337] hover:text-white focus-visible:outline focus-visible:outline-offset-4'
          >
            Know More About Shalini <span aria-hidden='true'>↗</span>
          </Link>
        </div>

        <figure className='mx-auto min-w-0 w-full max-w-[460px] lg:flex-[0.85]'>
          <div className='border border-[#7a7346]/30 p-2 md:p-3'>
            <img
              src={FounderImg}
              alt='Shalini, founder of Sattva Holistics'
              loading='lazy'
              decoding='async'
              className='aspect-[4/5] w-full object-cover object-top'
            />
          </div>
        </figure>
      </div>
    </section>
  )
}
