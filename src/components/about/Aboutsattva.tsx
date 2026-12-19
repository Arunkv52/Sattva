import { Link } from "react-router"

const linkClass =
  'break-words font-medium text-[#575337] underline underline-offset-4 hover:text-[#302f21] focus-visible:outline focus-visible:outline-offset-4'

export default function Aboutsattva() {
  return (
    <section className='bg-[#f7f6f2] px-5 pb-12 pt-30 sm:px-8 md:pb-16 md:pt-24 md:px-10'>
      <div className=''>
        <nav aria-label='Breadcrumb' className='mb-6 text-sm text-[#625d45]'>
            <Link to='/' className={linkClass}>Home</Link>
            <span aria-hidden='true' className='mx-2'>/</span>
            <span aria-current='page'>About us</span>
          </nav>
        <div className='flex flex-col gap-8 lg:flex-row lg:items-end lg:gap-16'>
          <div className='min-w-0 lg:flex-1'>
            <h1 className='font-serif text-[clamp(2.75rem,5.8vw,6rem)] font-normal leading-[1.04] tracking-[-0.04em] text-[#3e4030]'>
              Welcome to
              <span className='block italic text-[#7a7346]'>
                Sattva Holistics.
              </span>
            </h1>

            <p className='mt-5 font-serif text-2xl italic leading-snug text-[#7a7346] md:text-3xl'>
              A space to reconnect.
            </p>
          </div>

          <div className='min-w-0 max-w-[62ch] space-y-5 text-base leading-[1.85] text-[#5e5b47] md:text-lg lg:flex-1'>
            <p>
              At Sattva Holistics, we believe wellness begins with awareness.
              Our space invites you to slow down, breathe deeply and reconnect
              with yourself through mindful and meaningful practices.
            </p>

            <p>
              Through yoga, mindful movement, restorative practices and
              spiritual exploration, we encourage a balanced approach to
              everyday living and personal growth.
            </p>

            <p>
              Whether you're beginning your wellness journey or continuing an
              existing practice, our online and in-person classes offer a
              welcoming space to explore at your own pace.
            </p>
          </div>
        </div>

        <div className='mt-10 border-t border-[#7a7346]/25 pt-6 md:mt-14'>
          <p className='max-w-3xl font-serif text-xl italic leading-relaxed text-[#625d45] md:text-2xl'>
            Wellness is not a destination; it is a way of living.
          </p>
        </div>
      </div>
    </section>
  )
}
