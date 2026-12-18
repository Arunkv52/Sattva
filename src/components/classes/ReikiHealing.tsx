
import type { ReactNode } from 'react'

const learn = [
  'Introduction to Usui Reiki and its principles',
  'Understanding universal life energy',
  'Reiki history and philosophy',
  'Chakra awareness and energy balancing',
  'Self-healing techniques',
  'Reiki healing for family and friends',
  'Hand positions for healing sessions',
  'Meditation and grounding practices',
  'Aura cleansing and energy protection',
  'Developing intuition through Reiki practice'
]

const benefits = [
  'Encourages deep relaxation',
  'Helps reduce stress and emotional tension',
  'Supports mental clarity and inner peace',
  'Promotes balanced energy flow',
  'Enhances self-awareness and mindfulness',
  'Strengthens spiritual growth',
  'Improves overall well-being',
  'Builds confidence in energy healing'
]

const who = [
  'Beginners with no prior experience',
  'Wellness and holistic practitioners',
  'Yoga and meditation enthusiasts',
  'Therapists and healers',
  'Anyone interested in personal growth and self-healing'
]

const why = [
  'Beginner-friendly learning environment',
  'Step-by-step practical guidance',
  'Personalized mentoring',
  'Hands-on healing practice',
  'Small batch sessions',
  'Certificate of Completion',
  'Lifetime learning support',
  'Online and Offline training options'
]

/* --------------------------------
   Reusable Section Component
-------------------------------- */

type SectionProps = {
  number: string
  label: string
  title: string
  children: ReactNode
  id?: string
}

const Section = ({
  number,
  label,
  title,
  children,
  id
}: SectionProps) => {
  return (
    <section
      id={id}
      className='border-t border-black/15 py-10 md:py-14 scroll-mt-6'
    >
      <div className='mb-8 md:mb-10'>
        <div className='flex items-center gap-3 mb-4'>
          <span className='text-xs tabular-nums text-neutral-500'>
            {number}
          </span>

          <span className='w-6 h-px bg-black/25' />

          <span className='text-[11px] md:text-xs uppercase tracking-[0.18em] text-neutral-500'>
            {label}
          </span>
        </div>

        <h2 className='font-serif text-3xl md:text-4xl font-normal leading-tight tracking-tight text-neutral-900'>
          {title}
        </h2>
      </div>

      {children}
    </section>
  )
}

/* --------------------------------
   Reusable Numbered List
-------------------------------- */

type NumberedListProps = {
  items: string[]
}

const NumberedList = ({
  items
}: NumberedListProps) => {
  return (
    <ol className='grid grid-cols-1 md:grid-cols-2 md:gap-x-10'>
      {items.map((item, index) => (
        <li
          key={item}
          className='flex items-start gap-4 border-b border-black/10 py-5'
        >
          <span className='shrink-0 text-xs tabular-nums text-neutral-500 pt-1'>
            {String(index + 1).padStart(2, '0')}
          </span>

          <p className='text-[15px] md:text-base leading-relaxed text-neutral-700'>
            {item}
          </p>
        </li>
      ))}
    </ol>
  )
}

/* --------------------------------
   Reusable Arrow
-------------------------------- */

const Arrow = () => (
  <svg
    width='17'
    height='17'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='1.5'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
    className='transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
  >
    <path d='M7 17L17 7' />
    <path d='M7 7H17V17' />
  </svg>
)

/* --------------------------------
   Reusable Button
-------------------------------- */

type ButtonProps = {
  title: string
  href: string
}

const OutlineButton = ({
  title,
  href
}: ButtonProps) => {
  return (
    <a
      href={href}
      className='group inline-flex w-fit items-center justify-center gap-6 rounded-full border border-neutral-800 px-6 py-3.5 text-sm font-medium text-neutral-900 transition-all duration-300 hover:border-neutral-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4'
    >
      {title}
      <Arrow />
    </a>
  )
}

/* --------------------------------
   Main Course Component
-------------------------------- */

export default function SattvaReiki() {
  return (
    <article className='w-full min-h-screen text-neutral-900 antialiased'>

      <div className='mx-auto w-full max-w-[1120px] px-6 sm:px-8 lg:px-12'>

        {/* =========================
            HERO SECTION
        ========================= */}

        <header className='pt-12 pb-12 md:pt-16 md:pb-16'>

          <div className='flex items-center gap-3 mb-8'>
            <span className='w-7 h-px bg-black/30' />

            <p className='text-[11px] md:text-xs uppercase tracking-[0.2em] text-neutral-500'>
              Sattva Holistics / Healing Services
            </p>
          </div>

          <h1 className='font-serif text-[clamp(3.5rem,6vw,5.5rem)] font-normal leading-[1.05] tracking-[-0.04em]'>
            Usui Reiki
          </h1>

          <p className='mt-4 font-serif italic text-2xl md:text-4xl leading-tight text-neutral-600'>
            The power of universal life energy
          </p>

          <div className='mt-8 max-w-3xl space-y-5 text-[15px] md:text-base leading-[1.85] text-neutral-700'>

            <p>
              A traditional Japanese energy healing practice
              that promotes physical, emotional, mental,
              and spiritual well-being. This course
              introduces you to the principles of Reiki
              and teaches you how to channel universal
              life energy for self-healing and to support
              the healing of others.
            </p>

            <p>
              Whether you're beginning your healing journey
              or deepening an existing practice, Usui Reiki
              offers practical techniques for inner peace,
              balance, and positive energy in everyday life.
            </p>

          </div>

          <div className='mt-9 flex flex-wrap items-center gap-x-6 gap-y-4'>
            <OutlineButton
              title='Book a Consultation'
              href='#enroll'
            />

            <div className='flex items-center gap-2 text-sm text-neutral-500'>
              <span className='h-1.5 w-1.5 rounded-full border border-neutral-500' />
              Online & Offline Training
            </div>
          </div>

        </header>

        {/* =========================
            COURSE OVERVIEW
        ========================= */}

        <section className='border-t border-black/15 py-10 md:py-14'>

          <div className='grid grid-cols-1 gap-6 md:grid-cols-[0.9fr_1.1fr] md:gap-12'>

            <div>
              <div className='flex items-center gap-3 mb-4'>
                <span className='text-xs text-neutral-500'>
                  01
                </span>

                <span className='w-6 h-px bg-black/25' />

                <span className='text-[11px] md:text-xs uppercase tracking-[0.18em] text-neutral-500'>
                  Course Overview
                </span>
              </div>

              <h2 className='font-serif text-3xl md:text-4xl leading-tight tracking-tight'>
                Practical training,
                <span className='block italic text-neutral-600'>
                  held with care.
                </span>
              </h2>
            </div>

            <p className='text-[15px] md:text-base leading-[1.85] text-neutral-700 md:pt-9'>
              Our Usui Reiki training combines traditional
              teachings with guided practical sessions,
              helping you build confidence in using Reiki
              safely and effectively. You'll gain hands-on
              experience in energy healing, meditation,
              and chakra balancing, learning to weave
              Reiki into daily life rather than leaving
              it on a cushion.
            </p>

          </div>

        </section>

        {/* =========================
            CURRICULUM
        ========================= */}

        <Section
          id='learn'
          number='02'
          label='Curriculum'
          title="What you'll learn"
        >
          <NumberedList items={learn} />
        </Section>

        {/* =========================
            BENEFITS
        ========================= */}

        <Section
          number='03'
          label='Benefits of Usui Reiki'
          title='What practice makes room for'
        >
          <ul className='grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5'>

            {benefits.map(item => (
              <li
                key={item}
                className='flex items-start gap-4'
              >
                <span
                  aria-hidden='true'
                  className='mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full border border-neutral-600'
                />

                <p className='text-[15px] md:text-base leading-relaxed text-neutral-700'>
                  {item}
                </p>
              </li>
            ))}

          </ul>
        </Section>

        {/* =========================
            WHO CAN JOIN
        ========================= */}

        <Section
          number='04'
          label='Who Can Join?'
          title='This course is suitable for'
        >
          <ul className='flex flex-wrap gap-3'>

            {who.map(item => (
              <li
                key={item}
                className='rounded-full border border-black/20 px-5 py-3 text-sm leading-relaxed text-neutral-700'
              >
                {item}
              </li>
            ))}

          </ul>
        </Section>

        {/* =========================
            WHY SATTVA HOLISTICS
        ========================= */}

        <Section
          number='05'
          label='Why Sattva Holistics?'
          title='Training built around the student'
        >
          <ul className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>

            {why.map((item, index) => (
              <li
                key={item}
                className='flex min-h-[120px] flex-col justify-between gap-6 rounded-lg border border-black/15 p-5 md:p-6 transition-colors duration-300 hover:border-black/40'
              >
                <span className='text-xs tabular-nums text-neutral-500'>
                  {String(index + 1).padStart(2, '0')}
                </span>

                <p className='text-[15px] md:text-base leading-relaxed text-neutral-800'>
                  {item}
                </p>
              </li>
            ))}

          </ul>
        </Section>

        {/* =========================
            CONCLUSION & ENROLLMENT
        ========================= */}

        <section
          id='enroll'
          className='border-t border-black/15 py-14 md:py-20 scroll-mt-6'
        >
          <div className='mx-auto max-w-3xl text-center'>

            <div className='flex items-center justify-center gap-3 mb-6'>
              <span className='w-6 h-px bg-black/25' />

              <p className='text-[11px] md:text-xs uppercase tracking-[0.2em] text-neutral-500'>
                Begin Your Journey
              </p>

              <span className='w-6 h-px bg-black/25' />
            </div>

            <h2 className='font-serif text-3xl md:text-5xl leading-tight tracking-tight'>
              A journey towards
              <span className='block italic text-neutral-600'>
                balance and awareness.
              </span>
            </h2>

            <p className='mt-6 text-[15px] md:text-base leading-[1.85] text-neutral-700'>
              By the end of this course, you'll have
              the knowledge and confidence to practice
              Reiki for yourself and others — creating
              greater balance, relaxation, and well-being
              as your journey of personal and spiritual
              growth continues.
            </p>

            <div className='mt-8 flex justify-center'>
              <OutlineButton
                title='Book a Session'
                href='/contact-us'
              />
            </div>

          </div>
        </section>

        {/* =========================
            WELLNESS DISCLAIMER
        ========================= */}

        <aside className='border-t border-black/15 py-6'>
          <p className='text-xs leading-relaxed text-neutral-500'>
            Reiki is a complementary wellness practice.
            It is not a substitute for professional
            medical advice, diagnosis or treatment.
            Individual experiences may vary.
          </p>
        </aside>

      </div>
    </article>
  )
}
