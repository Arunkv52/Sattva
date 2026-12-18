import VisionImg from '../../assets/about/vision.jpg'
import ReflectionImg from '../../assets/about/girl.jpg'
import PeacefulImg from '../../assets/about/peaceful.jpg'

const values = [
  {
    title: 'Mindful Awareness',
    description:
      'We encourage a deeper connection with yourself through awareness, mindful movement and time for personal reflection.',
    image: VisionImg
  },
  {
    title: 'Personal Growth',
    description:
      'Every journey is unique. Our approach makes space for learning, self-discovery and meaningful personal intentions.',
    image: ReflectionImg
  },
  {
    title: 'Everyday Balance',
    description:
      'We believe wellbeing is a daily practice, woven into moments of stillness, restorative routines and conscious living.',
    image: PeacefulImg
  }
]

/** Optional About-page section: replaces the original repeated course cards. */
export default function HouseCards() {
  return (
    <section className='bg-[#f7f6f2] px-5 py-14 sm:px-8 md:py-20 md:px-10'>
      <div className='border-t border-[#7a7346]/25 pt-10 md:pt-14'>
        <div className='mb-9 flex flex-col gap-5 lg:mb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-12'>
          <h2 className='font-serif text-4xl font-normal leading-tight tracking-tight text-[#3e4030] sm:text-5xl lg:text-6xl'>
            Our <span className='italic text-[#7a7346]'>Approach.</span>
          </h2>

          <p className='max-w-xl text-base leading-[1.8] text-[#5e5b47] md:text-lg'>
            A thoughtful approach to wellness that values individual needs,
            meaningful learning and the freedom to grow at your own pace.
          </p>
        </div>

        <div className='grid grid-cols-1 gap-x-6 gap-y-9 md:grid-cols-3 lg:gap-x-8'>
          {values.map(item => (
            <article key={item.title} className='min-w-0 border-b border-[#7a7346]/25 pb-6'>
              <div className='overflow-hidden'>
                <img
                  src={item.image}
                  alt=''
                  loading='lazy'
                  decoding='async'
                  className='aspect-[4/3] w-full object-cover'
                />
              </div>

              <h3 className='mt-5 font-serif text-2xl leading-snug text-[#3e4030]'>
                {item.title}
              </h3>

              <p className='mt-3 text-base leading-[1.8] text-[#5e5b47]'>
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
