const introduction = [
  "At Sattva Holistics, our Crystal Therapy Course introduces the traditional use of crystals in spiritual and holistic practices. Crystals and gemstones have been used as symbols of healing, protection and balance.",
  "Whether you are beginning your wellness journey or expanding an existing holistic practice, explore crystal selection, energy-centre traditions and mindful techniques for personal reflection."
]

const overview = [
  "Crystal Therapy is a complementary spiritual practice based on the belief that crystals have distinctive energy properties. Practitioners use natural crystals and gemstones in rituals, meditation and intention-setting. These spiritual beliefs form the foundation of the course."
]

const topics = [
  "Emotional awareness and inner peace",
  "Relaxation and mindful reflection",
  "Concentration and mental clarity",
  "Chakra symbolism and energy alignment",
  "Positive intentions and self-confidence",
  "Spiritual growth and self-awareness"
]

const conclusion = [
  "Discover how crystals and gemstones are used as meaningful tools for reflection, ritual and spiritual exploration. This course offers a gentle introduction to incorporating crystal practices into your personal wellness routine."
]

const bookingUrl = 'https://calendar.app.google/Qx6jKM7bxUobEgBf8'
const sectionClass = 'border-t border-neutral-900/15 py-10 md:py-14'
const headingClass = 'font-serif text-[1.85rem] leading-tight tracking-tight font-normal text-neutral-900 md:text-4xl'
const copyClass = 'max-w-[70ch] space-y-4 text-[15px] leading-[1.8] text-neutral-700 md:text-base'

function BookingLink({ label = 'Book a Session' }: { label?: string }) {
  return (
    <a
      href={bookingUrl}
      target='_blank'
      rel='noopener noreferrer'
      className='inline-flex items-center justify-center gap-4 rounded-full border border-neutral-800 px-6 py-3 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4'
    >
      {label}
      <span aria-hidden='true' className='text-lg leading-none'>↗</span>
    </a>
  )
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className={copyClass}>
      {items.map((item, index) => <p key={index}>{item}</p>)}
    </div>
  )
}

export default function CrystalTherapy() {
  return (
    <article className='mx-auto w-full max-w-[1040px] px-5 text-neutral-900 antialiased sm:px-8 lg:px-12'>
      <header className='pb-10 pt-12 md:pb-14 md:pt-16'>
        <h1 className='font-serif text-[clamp(2.75rem,5vw,4.75rem)] font-normal leading-[1.06] tracking-[-0.035em] text-neutral-900'>
          Crystal Therapy
        </h1>
        <p className='mt-4 max-w-[35ch] font-serif text-xl italic leading-snug text-neutral-600 md:text-3xl'>
          Exploring crystals, balance and wellness
        </p>
        <div className='mt-7'>
          <Paragraphs items={introduction} />
        </div>
        <div className='mt-8'>
          <BookingLink label="Book a Session" />
        </div>
      </header>

      <section className={sectionClass}>
        <div className='grid gap-5 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-12'>
          <h2 className={headingClass}>What is Crystal Therapy?</h2>
          <Paragraphs items={overview} />
        </div>
      </section>

      <section id='learn' className={sectionClass}>
        <h2 className={headingClass}>How it works</h2>
        <div className='mt-6'>
          <div className={copyClass}><p>Learn about placing crystals on or around the body, carrying them, meditating with them and using them in spiritual sessions. Explore the traditional concept of chakras and how practitioners incorporate crystals into those practices.</p></div>
          <div className='mt-6'>
            <ol className='grid grid-cols-1 gap-x-10 md:grid-cols-2'>
              {topics.map((item, index) => (
                <li key={item} className='flex items-start gap-4 border-b border-neutral-900/10 py-4'>
                  <span aria-hidden='true' className='min-w-6 shrink-0 pt-1 text-xs tabular-nums text-neutral-500'>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className='text-[15px] leading-relaxed text-neutral-800 md:text-base'>
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id='enroll' className={sectionClass}>
        <h2 className={headingClass}>Book a consultation</h2>
        <div className='mt-6'>
          <Paragraphs items={conclusion} />
        </div>
        <div className='mt-8'>
          <BookingLink label="Book a Session" />
        </div>
      </section>

      <aside className='border-t border-neutral-900/15 pb-10 pt-6'>
        <p className='max-w-[75ch] text-xs leading-relaxed text-neutral-600'>
          This class is intended for spiritual exploration, personal development and general wellness. It is not a substitute for professional medical advice, diagnosis or treatment. Individual experiences may vary.
        </p>
      </aside>
    </article>
  )
}
