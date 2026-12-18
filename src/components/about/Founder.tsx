import FounderImg from '../../assets/about/founder.jpg'

export default function Founder() {
  return (
    <section className='bg-[#f7f6f2] px-5 py-14 sm:px-8 md:py-20 md:px-10'>
      <div className='flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-20'>

        {/* Founder portrait */}
        <figure className='mx-auto w-full min-w-0 max-w-[480px] lg:flex-[0.85]'>
          <div className='border border-[#7a7346]/25 p-2 md:p-3'>
            <img
              src={FounderImg}
              alt='Shalini, founder of Sattva Holistics'
              loading='lazy'
              decoding='async'
              className='aspect-[4/5] w-full object-cover object-top'
            />
          </div>
        </figure>

        {/* Founder story */}
        <div className='min-w-0 lg:flex-[1.15]'>
          <h2 className='font-serif text-4xl font-normal leading-tight tracking-tight text-[#3e4030] sm:text-5xl lg:text-6xl'>
            Meet the <span className='italic text-[#7a7346]'>Founder.</span>
          </h2>

          <div className='mt-6 border-b border-[#7a7346]/25 pb-5'>
            <h3 className='font-serif text-3xl font-normal text-[#3e4030] md:text-4xl'>
              Shalini
            </h3>
            <p className='mt-2 text-sm text-[#625d45]'>
              Founder of Sattva Holistics
            </p>
          </div>

          <div className='mt-6 max-w-[65ch] space-y-4 text-base leading-[1.85] text-[#5e5b47] md:text-lg'>
            <p>
              Shalini founded Sattva Holistics with a vision to create a
              nurturing environment where holistic wellness feels accessible
              and welcoming.
            </p>

            <p>
              Driven by a passion for mindful living, she brings together
              movement, awareness and restorative practices to support personal
              reflection and growth.
            </p>

            <p>
              Her approach recognises that each person's wellness journey is
              different. Every session is designed with care, encouraging
              self-discovery, thoughtful participation and a sustainable
              relationship with everyday wellbeing.
            </p>
          </div>

          <blockquote className='mt-7 max-w-xl border-l border-[#7a7346]/40 pl-5 font-serif text-xl italic leading-relaxed text-[#6b6540] md:text-2xl'>
            “Your body holds wisdom. When you create space to listen,
            healing begins naturally.”
          </blockquote>
        </div>

      </div>
    </section>
  )
}
