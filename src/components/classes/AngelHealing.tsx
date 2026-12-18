const introduction = [
  "Angel Therapy is a spiritual and reflective practice centred around connecting with the symbolic presence and guidance traditionally associated with angels. This class is a gentle introduction to angelic traditions, intuitive awareness, and practices that encourage reflection, inner guidance, and a sense of spiritual connection."
]

const overview = [
  "It is a spiritual wellness practice that explores the belief that angelic energies and guidance can support individuals on their personal journey. Through meditation, reflection, intention, and intuitive practices, participants explore ways of developing a deeper connection with their inner awareness and spiritual beliefs."
]

const reasons = [
  "Angel Therapy can be a meaningful practice for those who feel drawn toward spirituality, meditation, intuition, and angelic traditions. It offers a space to slow down, reflect, and explore personal beliefs while developing a more mindful approach to inner guidance."
]

const topics = [
  'Introduction to Angel Therapy and its spiritual traditions',
  'Understanding angelic symbolism',
  'Developing intuitive awareness',
  'Meditation and connection practices',
  'Working with intention and reflection',
  'Exploring signs, symbols, and personal meaning',
  'Creating a personal spiritual practice'
]

const benefits = [
  'Mindfulness',
  'Reflection',
  'Spiritual connection',
  'Inner awareness',
  'A greater sense of peace'
]

const conclusion = [
  "Join the class to explore angelic traditions at your own pace and leave with a practice you can return to."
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

export default function AngelTherapy() {
  return (
    <article className='mx-auto w-full max-w-[1040px] px-5 text-neutral-900 antialiased sm:px-8 lg:px-12'>
      <header className='pb-10 pt-12 md:pb-14 md:pt-16'>
        <h1 className='font-serif text-[clamp(2.75rem,5vw,4.75rem)] font-normal leading-[1.06] tracking-[-0.035em] text-neutral-900'>
          Angel Therapy
        </h1>
        <p className='mt-4 max-w-[35ch] font-serif text-xl italic leading-snug text-neutral-600 md:text-3xl'>
          A class in reflection, intuition, and spiritual connection
        </p>
        <div className='mt-7'>
          <Paragraphs items={introduction} />
        </div>
        <div className='mt-8'>
          <BookingLink label="Enquire about the class" />
        </div>
      </header>

      <section className={sectionClass}>
        <div className='grid gap-5 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-12'>
          <h2 className={headingClass}>What is Angel Therapy?</h2>
          <Paragraphs items={overview} />
        </div>
      </section>

      <section className={sectionClass}>
        <h2 className={headingClass}>Why learn Angel Therapy?</h2>
        <div className='mt-6'>
          <Paragraphs items={reasons} />
        </div>
      </section>

      <section id='learn' className={sectionClass}>
        <h2 className={headingClass}>What you'll learn</h2>
        <div className='mt-6'>
          <p className='mb-4 text-[15px] leading-relaxed text-neutral-700 md:text-base'>Seven areas of practice, from the traditions behind Angel Therapy to building a routine of your own.</p>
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
      </section>

      <section className={sectionClass}>
        <h2 className={headingClass}>Benefits of learning</h2>
        <div className='mt-6'>
          <p className='max-w-[70ch] text-[15px] leading-relaxed text-neutral-700 md:text-base'>
            The practice offers tools for personal reflection and spiritual exploration.
          </p>
          <ul className='mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2'>
            {benefits.map(item => (
              <li key={item} className='flex items-start gap-3 text-[15px] leading-relaxed text-neutral-700 md:text-base'>
                <span aria-hidden='true' className='mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full border border-neutral-600' />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id='enroll' className={sectionClass}>
        <h2 className={headingClass}>Take time to slow down and listen inward</h2>
        <div className='mt-6'>
          <Paragraphs items={conclusion} />
        </div>
        <div className='mt-8'>
          <BookingLink label="Enquire about the class" />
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
