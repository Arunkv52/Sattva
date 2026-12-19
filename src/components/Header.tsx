import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { FaFacebookF, FaInstagram } from 'react-icons/fa'
import HeaderImage from '../assets/home/bg-main.jpg'
import HeaderVideo from '../assets/home/meditation-video.mp4'
import Navbar from './Navbar'

type HeroSectionProps = {
  videoSrc?: string
  classesPath?: string
  facebookUrl?: string
  instagramUrl?: string
}

const HeroSection = ({
  videoSrc = HeaderVideo,
  classesPath = '/classes',
  facebookUrl,
  instagramUrl
}: HeroSectionProps) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [allowMotion, setAllowMotion] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [failedSrc, setFailedSrc] = useState<string | null>(null)

  // Use the original image when the visitor prefers reduced motion.
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updatePreference = () => {
      setAllowMotion(!preference.matches)
      if (preference.matches) setIsPlaying(false)
    }

    updatePreference()
    preference.addEventListener('change', updatePreference)

    return () => {
      preference.removeEventListener('change', updatePreference)
    }
  }, [])

  const showVideo = allowMotion && Boolean(videoSrc) && failedSrc !== videoSrc

  const toggleVideo = async () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      try {
        await video.play()
      } catch {
        setIsPlaying(false)
      }
    } else {
      video.pause()
    }
  }

  return (
    <section className='relative isolate flex min-h-dvh flex-col overflow-hidden bg-[#1c251e]'>
      {/* Original image: also used before the video loads */}
      <img
        src={HeaderImage}
        alt=''
        aria-hidden='true'
        fetchPriority='high'
        className='absolute inset-0 h-full w-full object-cover object-center'
      />

      {showVideo && (
        <video
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          poster={HeaderImage}
          autoPlay
          loop
          muted
          playsInline
          preload='metadata'
          aria-hidden='true'
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => {
            setFailedSrc(videoSrc)
            setIsPlaying(false)
          }}
          className='pointer-events-none absolute inset-0 h-full w-full object-cover object-center'
        />
      )}

      {/* Dark overlay keeps the headline readable over moving footage */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/15'
      />

      {/* Keep the existing navigation in front of the media */}
      <div className='relative z-30  bg-[#faf9f5]/95'>
        <Navbar />
      </div>

      {/* Hero content */}
      <div className='relative z-10  flex w-full flex-1 flex-col justify-end px-5 pb-8 pt-28 sm:px-8 md:px-12 md:pb-12 md:pt-40'>
        <div className=''>
          <h1 className='font-serif text-6xl font-normal leading-[0.99] tracking-[-0.035em] text-[#faf9f5]'>
            Restore Balance.
            <span className='mt-2 block italic text-[#e7cf9d]'>
              Awaken Your Inner Energy.
            </span>
          </h1>

          <p className='mt-6 max-w-xl text-base leading-7 text-white/90 md:text-lg md:leading-8'>
            Reconnect with your mind, body and spirit through mindful movement,
            holistic wellness practices and guided healing classes.
          </p>

          <div className='mt-8 flex flex-wrap items-center gap-4'>
            <Link
              to={classesPath}
              className='inline-flex min-h-12 items-center gap-5 rounded-full bg-[#faf9f5] px-7 py-3.5 text-sm font-semibold text-[#28362b] transition-colors hover:bg-[#e7cf9d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
            >
              Explore Classes <span aria-hidden='true'>↗</span>
            </Link>

            <Link
              to='/contact'
              className='inline-flex min-h-12 items-center gap-3 rounded-full border border-white/65 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
            >
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Lower navigation: class format, playback and optional social links */}
        <div className='mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pt-5 text-white sm:mt-14'>
          <p className='text-sm text-white/85'>Online &amp; In-person Wellness Classes</p>

          <div className='flex flex-wrap items-center gap-4'>
            {facebookUrl && (
              <a
                href={facebookUrl}
                target='_blank'
                rel='noopener noreferrer'
                aria-label='Sattva Holistics on Facebook'
                className='inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/40 transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
              >
                <FaFacebookF aria-hidden='true' />
              </a>
            )}

            {instagramUrl && (
              <a
                href={instagramUrl}
                target='_blank'
                rel='noopener noreferrer'
                aria-label='Sattva Holistics on Instagram'
                className='inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/40 transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
              >
                <FaInstagram aria-hidden='true' />
              </a>
            )}

            {showVideo && (
              <button
                type='button'
                onClick={toggleVideo}
                className='inline-flex min-h-11 items-center gap-2 rounded-full border border-white/40 px-4 text-xs font-medium text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
              >
                <span aria-hidden='true'>{isPlaying ? 'Ⅱ' : '▶'}</span>
                {isPlaying ? 'Pause video' : 'Play video'}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
