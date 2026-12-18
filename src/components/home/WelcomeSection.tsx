import { useState } from 'react'
import { Link } from 'react-router'

import OnlineImg from '../../assets/home/online-cls.jpg'
import TherapyImg from '../../assets/home/healing-theraphy-cls.jpg'
import StudioImg from '../../assets/home/yoga-studio.jpg'

const spaces = [
  {
    title: 'Online Classes',
    description: 'Explore classes from wherever you feel comfortable.',
    image: OnlineImg,
    alt: 'A group taking part in a guided wellness practice'
  },
  {
    title: 'Healing Therapy Classes',
    description: 'Learn about our guided holistic and spiritual practices.',
    image: TherapyImg,
    alt: 'A setting for holistic wellness and healing practices'
  },
  {
    title: 'Yoga & Therapy Studio',
    description: 'Discover a space for mindful movement and in-person practice.',
    image: StudioImg,
    alt: 'A studio space for mindful movement and wellness classes'
  }
]

export default function WelcomeSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeSpace = spaces[activeIndex]

  return (
    <section className='bg-[#f7f6f2] px-5 py-14 sm:px-8 md:py-20 md:px-10'>
      <div className='border-t border-[#7a7346]/25 pt-10 md:pt-14'>
        <h2 className='font-serif text-4xl font-normal leading-tight tracking-tight text-[#3e4030] sm:text-5xl lg:text-6xl'>
          Choose your <span className='italic text-[#7a7346]'>way to learn.</span>
        </h2>

        <div className='mt-8 grid min-w-0 gap-8 lg:mt-11 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-14'>

          {/* Selected class photograph */}
          <figure className='min-w-0'>
            <div className='overflow-hidden'>
              <img
                src={activeSpace.image}
                alt={activeSpace.alt}
                loading='lazy'
                decoding='async'
                className='aspect-[4/3] w-full object-cover sm:aspect-[16/10] lg:aspect-[4/3]'
              />
            </div>
            <figcaption className='mt-3 text-sm text-[#625d45]' aria-live='polite'>
              {activeSpace.title}
            </figcaption>
          </figure>

          {/* Click or hover to explore */}
          <div className='min-w-0'>
            <h3 className='font-serif text-2xl leading-tight text-[#3e4030] sm:text-3xl'>
              A practice that fits your life.
            </h3>
            <p className='mt-4 max-w-[50ch] text-base leading-relaxed text-[#5e5b47]'>
              Find a welcoming way to begin, slow down and reconnect. Explore
              the learning formats below.
            </p>

            <div className='mt-7 border-t border-[#7a7346]/30' role='group' aria-label='Choose a learning format'>
              {spaces.map((item, index) => {
                const isActive = activeIndex === index

                return (
                  <button
                    key={item.title}
                    type='button'
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={
                      'group flex w-full cursor-pointer items-center justify-between gap-4 border-b border-[#7a7346]/30 px-1 py-5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ' +
                      (isActive ? 'text-[#3e4030]' : 'text-[#625d45]')
                    }
                  >
                    <span className='min-w-0'>
                      <span className={'block font-serif text-xl leading-snug md:text-2xl ' + (isActive ? 'underline decoration-[#7a7346]/50 underline-offset-4' : '')}>
                        {item.title}
                      </span>
                      <span className='mt-2 block text-sm leading-relaxed text-[#5e5b47]'>
                        {item.description}
                      </span>
                    </span>
                    <span
                      aria-hidden='true'
                      className={'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#7a7346]/40 transition-colors ' + (isActive ? 'bg-[#575337] text-white' : 'text-[#575337]')}
                    >
                      {isActive ? '↗' : '→'}
                    </span>
                  </button>
                )
              })}
            </div>

            <Link
              to='/classes'
              className='mt-7 inline-flex items-center gap-3  pb-1 text-sm font-medium text-[#575337] focus-visible:outline focus-visible:outline-offset-4'
            >
              Explore All Classes <span aria-hidden='true'>↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
