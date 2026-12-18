const introduction = [
  "Sacred Green Money Reiki is an advanced spiritual practice that brings together abundance-focused intentions and Reiki-inspired energy traditions. It explores the relationship between prosperity, gratitude and spiritual alignment.",
  "At Sattva Holistics, the course introduces healing symbols, energy activations and manifestation exercises as tools for reflection on money, goals and personal beliefs."
]

const overview = [
  "This system combines Reiki-inspired practices with symbolic abundance frequencies, symbols and manifestation techniques. Practitioners explore the belief that spiritual intentions can shape their perspective on wealth and opportunity.",
  "The course encourages gratitude, positive intention and spiritual balance while reflecting on material goals."
]

const topics = [
  "Recognizing scarcity-related beliefs",
  "Prosperity-focused intentions",
  "Aligning mindset with personal goals",
  "Exploring manifestation practices",
  "Traditional energy-flow concepts"
]

const conclusion = [
  "Sacred Green Money Reiki offers an opportunity to explore gratitude, prosperity and personal growth in a spiritual context. Whether you are considering career or personal goals, the focus is reflection and conscious intention rather than guaranteed financial results."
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

export default function SacredGreen() {
  return (
    <article className='mx-auto w-full max-w-[1040px] px-5 text-neutral-900 antialiased sm:px-8 lg:px-12'>
      <header className='pb-10 pt-12 md:pb-14 md:pt-16'>
        <h1 className='font-serif text-[clamp(2.75rem,5vw,4.75rem)] font-normal leading-[1.06] tracking-[-0.035em] text-neutral-900'>
          Sacred Green Money Reiki
        </h1>
        <p className='mt-4 max-w-[35ch] font-serif text-xl italic leading-snug text-neutral-600 md:text-3xl'>
          Abundance, gratitude and spiritual alignment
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
          <h2 className={headingClass}>What is Sacred Green Money Reiki?</h2>
          <Paragraphs items={overview} />
        </div>
      </section>

      <section id='learn' className={sectionClass}>
        <h2 className={headingClass}>How it works</h2>
        <div className='mt-6'>
          <div className={copyClass}><p>Reflect on scarcity-related beliefs, emotional patterns and the spiritual concepts associated with abundance through guided intention-setting practices.</p></div>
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
          This is a spiritual and educational practice, not financial advice or a guarantee of income or financial outcomes. It is not a substitute for medical care.
        </p>
      </aside>
    </article>
  )
}
