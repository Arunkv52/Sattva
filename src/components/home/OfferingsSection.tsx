import { Link } from 'react-router'
import EnergyImg from '../../assets/home/energy-heal.jpg'
import EmotionalImg from '../../assets/home/soul-bg.jpg'
import ReikiImg from '../../assets/home/reiki-hl.jpg'

const offerings = [
  {
    title: 'Energy Balancing',
    description: 'Discover energy-based traditions and reflective practices for a mindful daily routine.',
    image: EnergyImg
  },
  {
    title: 'Emotional Release',
    description: 'Create space for reflection, self-awareness and a more compassionate relationship with yourself.',
    image: EmotionalImg
  },
  {
    title: 'Reiki Healing',
    description: 'Explore the principles of Reiki, spiritual awareness and intentional practice.',
    image: ReikiImg
  }
]

export default function OfferingsSection() {
  return (
    <section className='bg-[#f7f6f2] px-5 py-14 sm:px-8 md:py-20 md:px-10'>
      <div className='pt-10 md:pt-14'>
        <div className='mb-9 flex flex-col gap-5 lg:mb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-12'>
          <div>
            <h2 className='font-serif text-4xl font-normal leading-tight tracking-tight text-[#3e4030] sm:text-5xl lg:text-6xl'>
              Our <span className='italic text-[#7a7346]'>Offerings.</span>
            </h2>
            <p className='mt-3 font-serif text-xl italic text-[#7a7346] md:text-2xl'>
              Move. Heal. Grow.
            </p>
          </div>

          <div className='max-w-xl'>
            <p className='text-base leading-[1.8] text-[#5e5b47] md:text-lg'>
              Discover practices created to support mindful living and everyday
              wellbeing. Whether you're beginning your journey or deepening
              your practice, explore a class that resonates with you.
            </p>
            <Link
              to='/classes'
              className='mt-4 inline-flex items-center gap-3 border-b border-current pb-1 text-sm font-medium text-[#575337] transition-colors hover:text-[#353323] focus-visible:outline focus-visible:outline-offset-4'
            >
              See All Classes
              <span aria-hidden='true'>↗</span>
            </Link>
          </div>
        </div>

        <div className='grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-3 lg:gap-x-7'>
          {offerings.map(item => (
            <article key={item.title} className='min-w-0'>
              <Link
                to='/classes'
                aria-label={'Explore classes related to ' + item.title}
                className='group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4'
              >
                <div className='overflow-hidden'>
                  <img
                    src={item.image}
                    alt=''
                    loading='lazy'
                    decoding='async'
                    className='aspect-[4/5] w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105'
                  />
                </div>

                <div className='flex items-start justify-between gap-3 border-b border-[#7a7346]/25 pb-5 pt-5'>
                  <div>
                    <h3 className='font-serif text-xl leading-snug text-[#3e4030] md:text-2xl'>
                      {item.title}
                    </h3>
                    <p className='mt-2 text-sm leading-relaxed text-[#5e5b47] md:text-base'>
                      {item.description}
                    </p>
                  </div>

                  <span
                    aria-hidden='true'
                    className='mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#7a7346]/40 text-[#575337] transition-colors group-hover:bg-[#575337] group-hover:text-white'
                  >
                    ↗
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
