const introduction = [
  "Sound Healing explores the use of sound, vibrations and attentive listening in relaxation and spiritual practices. At Sattva Holistics in Coimbatore, participants learn about instruments and mindful techniques through guided training."
]

const topics = [
  {
    "title": "Stress reduction and relaxation",
    "description": "Explore the sounds of singing bowls, gongs and tuning forks in guided relaxation exercises. Learn to use mindful listening as part of a routine for unwinding."
  },
  {
    "title": "Physical comfort",
    "description": "Explore sound-based relaxation practices in a comfortable setting. These exercises are not a treatment for pain or injury; seek professional care for persistent or severe symptoms."
  },
  {
    "title": "Restful routines",
    "description": "Explore gentle sound and meditation as part of a calming bedtime routine. Persistent sleep problems should be discussed with a qualified healthcare professional."
  },
  {
    "title": "Creativity and intuition",
    "description": "Make space for reflection through quiet listening, intention-setting and creative exploration."
  },
  {
    "title": "Body awareness and relaxation",
    "description": "Focus on comfortable posture, breath awareness and gentle listening. The course does not promise detoxification or improved circulation."
  },
  {
    "title": "Holistic well-being and balance",
    "description": "Explore the relationship between mindful routines, personal reflection and spiritual practices in everyday life."
  },
  {
    "title": "Chakra balancing and energy traditions",
    "description": "Learn how spiritual traditions associate sounds and vibrations with chakras. Explore the symbolism and practices within that belief system."
  },
  {
    "title": "Mental clarity and focus",
    "description": "Practise attentive listening and meditation as ways of bringing your awareness back to the present moment."
  },
  {
    "title": "Spiritual growth and awareness",
    "description": "Explore the use of sound in meditation and spiritual reflection, creating space for personal meaning and awareness."
  }
]

const faqs = [
  {
    "question": "How does sound healing work?",
    "answer": "Sound healing uses instruments, tones and rhythmic listening in spiritual and relaxation practices. At Sattva Holistics, participants explore these techniques as part of mindful wellness routines."
  },
  {
    "question": "Can sound healing help with chronic pain?",
    "answer": "Relaxation practices can be explored alongside appropriate care, but sound healing should not be relied on to treat chronic pain. Consult a qualified healthcare professional for medical advice."
  },
  {
    "question": "What are the benefits of sound healing for mental health?",
    "answer": "Participants can explore relaxation, mindfulness and personal reflection. Sound healing is not a substitute for mental health assessment or treatment."
  },
  {
    "question": "Is sound healing effective for sleep problems?",
    "answer": "Gentle listening may form part of a calming bedtime routine. It should not replace appropriate assessment or treatment for ongoing sleep difficulties."
  },
  {
    "question": "Can I learn sound healing in Coimbatore?",
    "answer": "Yes, Sattva Holistics offers sound healing training in Coimbatore, combining theoretical and practical learning."
  }
]

const conclusion = [
  "Explore the role of sound in reflection, meditation and a balanced wellness routine. Sattva Holistics offers training in Coimbatore for those interested in the spiritual and practical aspects of sound-based relaxation."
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

export default function SoundHealing() {
  return (
    <article className='mx-auto w-full max-w-[1040px] px-5 text-neutral-900 antialiased sm:px-8 lg:px-12'>
      <header className='pb-10 pt-12 md:pb-14 md:pt-16'>
        <h1 className='font-serif text-[clamp(2.75rem,5vw,4.75rem)] font-normal leading-[1.06] tracking-[-0.035em] text-neutral-900'>
          Sound Healing
        </h1>
        <p className='mt-4 max-w-[35ch] font-serif text-xl italic leading-snug text-neutral-600 md:text-3xl'>
          Explore sound, relaxation and mindful listening
        </p>
        <div className='mt-7'>
          <Paragraphs items={introduction} />
        </div>
        <div className='mt-8'>
          <BookingLink label="Book a Session" />
        </div>
      </header>

      <section id='learn' className={sectionClass}>
        <h2 className={headingClass}>Areas of practice</h2>
        <div className='mt-6'>
          <ol className='divide-y divide-neutral-900/10'>
            {topics.map((item, index) => (
              <li key={item.title} className='flex items-start gap-4 py-6 first:pt-0 sm:gap-6'>
                <span aria-hidden='true' className='min-w-6 shrink-0 pt-1 text-xs tabular-nums text-neutral-500'>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className='min-w-0'>
                  <h3 className='font-serif text-xl leading-snug text-neutral-900 md:text-2xl'>{item.title}</h3>
                  <p className='mt-3 max-w-[70ch] text-[15px] leading-[1.8] text-neutral-700 md:text-base'>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={sectionClass}>
        <h2 className={headingClass}>Frequently asked questions</h2>
        <div className='mt-6'>
          <div className='divide-y divide-neutral-900/15 border-y border-neutral-900/15'>
            {faqs.map((item, index) => (
              <details key={item.question} open={index === 0 ? true : undefined} className='group py-5'>
                <summary className='flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium leading-relaxed text-neutral-900 [&::-webkit-details-marker]:hidden focus-visible:outline focus-visible:outline-offset-4'>
                  <span>{item.question}</span>
                  <span aria-hidden='true' className='shrink-0 text-xl font-light transition-transform group-open:rotate-45'>+</span>
                </summary>
                <p className='mt-3 max-w-[70ch] text-[15px] leading-[1.8] text-neutral-700 md:text-base'>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id='enroll' className={sectionClass}>
        <h2 className={headingClass}>Begin your exploration of sound</h2>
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
