import { useRef, useState, type ComponentType } from 'react'

import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'

import usuireikiimg from '../../assets/new-classes/usui-reiki/image-1.jpg'
import crystalimg from '../../assets/new-classes/crystal/image-1.jpg'
import bachimg from '../../assets/new-classes/bach-flower/image-1.jpg'
import sigilimg from '../../assets/new-classes/sigil-course/image-1.jpg'
import switchimg from '../../assets/new-classes/switchword-course/image-1.jpg'
import angelimg from '../../assets/new-classes/angel-therapy/image-1.jpg'
import quiyinimg from '../../assets/new-classes/quinyin-healing/image-1.jpg'
import shamanicimg from '../../assets/new-classes/shamanic-healing/image-1.jpg'
import soundhealingimg from '../../assets/new-classes/sound-healing/sound-healing-1.jpg'
import lamaferaimg from '../../assets/new-classes/ancient-therapy/image-1.jpg'
import ReikiHealing from './ReikiHealing'
import AngelHealing from './AngelHealing'
import SoundHealing from './SoundHealing'
import CrystalTherapy from './CrystalTherapy'
import Bachflower from './Bachflower'
import SigilCourse from './SigilCourse'
import SwitchwordCourse from './SwitchwordCourse'
import LamaFera from './LamaFera'
import QuanyinHealing from './QuanyinHealing'
import ShamanicHealing from './ShamanicHealing'
import { Link } from 'react-router'

interface Course {
  id: number
  title: string
  level: string
  duration: string
  desc: string
  image: string
  component?: ComponentType
}
const classes: Course[] = [
  {
    id: 1,
    title: 'Usui Reiki',
    level: 'Certified Course',
    duration: '',
    desc: 'Explore the traditional Japanese Reiki practice, meditation and spiritual growth.',
    image: usuireikiimg,
    component: ReikiHealing
  },
  {
    id: 2,
    title: 'Crystal Therapy',
    level: 'Healing Course',
    duration: '',
    desc: 'Discover the traditional use of crystals and gemstones in holistic wellness and spiritual practices.',
    image: crystalimg,
    component: CrystalTherapy
  },
  {
    id: 5,
    title: 'Bach Flower Therapy',
    level: 'Natural Healing',
    duration: '',
    desc: 'Explore flower essences and the traditions behind Bach Flower Therapy for personal reflection.',
    image: bachimg,
    component: Bachflower
  },
  {
    id: 6,
    title: 'Sigil Course',
    level: 'Manifestation Practice',
    duration: '',
    desc: 'Create personal symbols that represent your intentions, goals and aspirations.',
    image: sigilimg,
    component: SigilCourse
  },
  {
    id: 7,
    title: 'Switchword Course',
    level: 'Mind Power',
    duration: '',
    desc: 'Explore intentional language and positive words as tools for mindful reflection.',
    image: switchimg,
    component: SwitchwordCourse
  },
  {
    id: 8,
    title: 'Angel Therapy',
    level: 'Spiritual Healing',
    duration: '',
    desc: 'Learn about angelic traditions, meditation, reflection and spiritual awareness.',
    image: angelimg,
    component: AngelHealing
  },
  {
    id: 9,
    title: 'Lama Fera',
    level: 'Energy Healing',
    duration: '',
    desc: 'Explore the traditional symbols and spiritual practices associated with Lama Fera.',
    image: lamaferaimg,
    component: LamaFera
  },
  {
    id: 10,
    title: 'Quanyin Healing',
    level: 'Divine Healing',
    duration: '',
    desc: 'Discover the spiritual traditions of compassion, forgiveness and inner reflection.',
    image: quiyinimg,
    component: QuanyinHealing
  },
  {
    id: 11,
    title: 'Shamanic Healing',
    level: 'Ancient Wisdom',
    duration: '',
    desc: 'Explore nature, spiritual traditions and reflective practices for personal growth.',
    image: shamanicimg,
    component: ShamanicHealing
  },
  {
    id: 12,
    title: 'Sound Healing',
    level: 'Vibrational Therapy',
    duration: '',
    desc: 'Discover the use of sound and mindful listening in guided relaxation and spiritual exploration.',
    image: soundhealingimg,
    component: SoundHealing
  }
]

const bookingUrl = 'https://calendar.app.google/Qx6jKM7bxUobEgBf8'

const linkClass =
  'break-words font-medium text-[#575337] underline underline-offset-4 hover:text-[#302f21] focus-visible:outline focus-visible:outline-offset-4'


export default function Herosection () {
  const [selectedClass, setSelectedClass] = useState<Course | null>(null)
  const lastTrigger = useRef<HTMLButtonElement | null>(null)
  const ActiveComponent = selectedClass?.component

  return (
    <>
      {/* Keep the original course thumbnails on the main services listing. */}
      <section className='bg-[#f4f3ef] py-16 md:py-24'>
        <div className='px-5 md:px-10 md:pt-0 pt-15'>
          <nav aria-label='Breadcrumb' className='mb-6 text-sm text-[#625d45]'>
            <Link to='/' className={linkClass}>
              Home
            </Link>
            <span aria-hidden='true' className='mx-2'>
              /
            </span>
            <span aria-current='page'>Classes</span>
          </nav>
          <div className='grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16'>
            <div className='lg:sticky lg:top-32'>
              <h2 className='font-serif text-4xl leading-tight text-[#7c8140] md:text-5xl'>
                Healing Services
              </h2>
              <p className='mt-6 font-serif text-2xl text-[#7c8140]'>
                Restore. Release. <span className='italic'>Reconnect.</span>
              </p>
              <p className='mt-5 max-w-[45ch] text-base leading-relaxed text-[#5f6340] md:text-lg'>
                Discover holistic experiences focused on relaxation, reflection,
                spiritual awareness and personal growth.
              </p>
              <a
                href={bookingUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='mt-8 inline-flex items-center gap-4 rounded-full border border-[#7c8140] px-6 py-3 text-sm font-medium text-[#626632] hover:underline focus-visible:outline focus-visible:outline-offset-4'
              >
                Consultation <span aria-hidden='true'>↗</span>
              </a>
            </div>

            <div className='grid gap-x-8 gap-y-10 sm:grid-cols-2'>
              {classes.map(item => (
                <button
                  key={item.id}
                  type='button'
                  aria-haspopup='dialog'
                  onClick={event => {
                    lastTrigger.current = event.currentTarget
                    setSelectedClass(item)
                  }}
                  className='group min-w-0 cursor-pointer border-b border-[#7c8140]/20 pb-7 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4'
                >
                  <span className='block aspect-[4/5] overflow-hidden'>
                    <img
                      src={item.image}
                      alt=''
                      loading='lazy'
                      className='h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105'
                    />
                  </span>
                  <span className='mt-5 block font-serif text-2xl leading-tight text-[#626632] md:text-3xl'>
                    {item.title}
                  </span>
                  <span className='mt-3 block text-[15px] leading-relaxed text-[#5f6340] md:text-base'>
                    {item.desc}
                  </span>
                  <span className='mt-5 inline-flex items-center gap-3 text-sm font-medium text-[#626632] group-hover:underline'>
                    View course <span aria-hidden='true'>↗</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* One neutral reading surface for all course details. */}
      <Sheet
        open={selectedClass !== null}
        onOpenChange={open => {
          if (!open) setSelectedClass(null)
        }}
      >
        <SheetContent
          className='w-full! max-w-[1100px]! overflow-y-auto bg-white p-0 text-neutral-900'
          aria-describedby={undefined}
          onCloseAutoFocus={event => {
            if (lastTrigger.current) {
              event.preventDefault()
              lastTrigger.current.focus()
            }
          }}
        >
          <SheetTitle className='sr-only'>
            {selectedClass?.title ?? 'Course details'}
          </SheetTitle>
          {ActiveComponent ? (
            <ActiveComponent />
          ) : selectedClass ? (
            <article className='mx-auto w-full max-w-[1040px] px-5 pb-12 pt-16 sm:px-8 lg:px-12'>
              <h1 className='font-serif text-4xl tracking-tight md:text-5xl'>
                {selectedClass.title}
              </h1>
              <p className='mt-6 max-w-[70ch] text-base leading-relaxed text-neutral-700'>
                {selectedClass.desc}
              </p>
              <a
                href={bookingUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='mt-8 inline-flex rounded-full border border-neutral-800 px-6 py-3 text-sm font-medium focus-visible:outline focus-visible:outline-offset-4'
              >
                Book a consultation
              </a>
            </article>
          ) : null}
        </SheetContent>
      </Sheet>
    </>
  )
}
