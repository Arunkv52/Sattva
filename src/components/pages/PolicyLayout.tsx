import { useEffect, type ReactNode } from 'react'
import { Link, NavLink } from 'react-router'
import {
  policiesReady,
  policyConfig,
  policyLinks,
  policyPaths
} from './policyConfig'

type PolicyLayoutProps = {
  title: string
  description: string
  children: ReactNode
}

export function PolicySection({
  title,
  children
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className='border-t border-[#7a7346]/20 py-7 md:py-9'>
      <h2 className='font-serif text-2xl font-normal leading-tight text-[#3e4030] md:text-3xl'>
        {title}
      </h2>
      <div className='mt-4 space-y-4 text-base leading-[1.85] text-[#454438]'>
        {children}
      </div>
    </section>
  )
}

export function PolicyList({ items }: { items: string[] }) {
  return (
    <ul className='list-disc space-y-2 pl-5 marker:text-[#7a7346]'>
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  )
}

export function PolicyLink({
  to,
  children
}: {
  to: string
  children: ReactNode
}) {
  return (
    <Link
      to={to}
      className='font-medium text-[#575337] underline underline-offset-4 hover:text-[#302f21] focus-visible:outline focus-visible:outline-offset-4'
    >
      {children}
    </Link>
  )
}

function ContactDetails() {
  const config = policyConfig

  return (
    <section className='border-y border-[#7a7346]/25 py-7 md:py-9'>
      <h2 className='font-serif text-2xl leading-tight text-[#3e4030] md:text-3xl'>
        Contact &amp; Grievance Support
      </h2>
      <p className='mt-3 text-base leading-relaxed text-[#454438]'>
        For questions, complaints or assistance with your booking, contact us
        using the details below.
      </p>
      <address className='mt-5 space-y-3 break-words text-base not-italic leading-relaxed text-[#454438]'>
        <p className='font-semibold'>{config.brandName}</p>
        {config.legalBusinessName && <p>Legal business name: {config.legalBusinessName}</p>}
        {config.businessAddress && <p>Business address: {config.businessAddress}</p>}
        <p>
          Email: <a className='underline underline-offset-4' href={'mailto:' + config.email}>{config.email}</a>
        </p>
        <p>
          Phone: <a className='underline underline-offset-4' href={'tel:' + config.phoneHref}>{config.phone}</a>
        </p>
        {config.supportHours && <p>Support hours: {config.supportHours}</p>}
        {config.grievanceOfficer && <p>Grievance officer: {config.grievanceOfficer}</p>}
        {config.grievanceEmail && (
          <p>
            Grievance email: <a className='underline underline-offset-4' href={'mailto:' + config.grievanceEmail}>{config.grievanceEmail}</a>
          </p>
        )}
        {config.grievancePhone && <p>Grievance phone: {config.grievancePhone}</p>}
      </address>
      <div className='mt-5 space-y-3 text-base leading-relaxed text-[#454438]'>
        <p>
          We aim to acknowledge consumer complaints within 48 hours and
          resolve them within one month of receipt, or sooner when required
          by applicable law.
        </p>
        <PolicyLink to={policyPaths.contact}>Contact Us</PolicyLink>
      </div>
    </section>
  )
}

export default function PolicyLayout({
  title,
  description,
  children
}: PolicyLayoutProps) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title + ' | ' + policyConfig.brandName
    window.scrollTo(0, 0)
    return () => { document.title = previousTitle }
  }, [title])

  return (
    <section
      aria-labelledby='policy-title'
      className='bg-[#f7f6f2] px-5 py-12 sm:px-8 md:py-20 lg:px-16'
    >
      <div className='mx-auto max-w-4xl'>
        <nav aria-label='Breadcrumb' className='mb-7 text-sm text-[#625d45]'>
          <Link to='/' className='underline underline-offset-4'>Home</Link>
          <span aria-hidden='true' className='mx-2'>/</span>
          <span aria-current='page'>{title}</span>
        </nav>

        {!policiesReady && (
          <div className='mb-7 rounded-md border border-amber-700/40 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950' role='note'>
            <strong>Draft — not yet approved for publication.</strong>{' '}
            Business details, data practices and service terms require owner
            confirmation before submission to a payment gateway.
          </div>
        )}

        <header className='pb-8 md:pb-10'>
          <h1 id='policy-title' className='font-serif text-4xl font-normal leading-[1.12] tracking-tight text-[#3e4030] sm:text-5xl lg:text-6xl'>
            {title}
          </h1>
          {policyConfig.effectiveDate && (
            <p className='mt-4 text-sm font-medium text-[#625d45]'>
              Effective date: {policyConfig.effectiveDate}
            </p>
          )}
          <p className='mt-5 max-w-[70ch] text-base leading-[1.85] text-[#454438] md:text-lg'>
            {description}
          </p>
        </header>

        {children}
        <ContactDetails />

        <nav aria-label='Other website policies' className='pt-8'>
          <h2 className='font-serif text-2xl text-[#3e4030]'>
            Other Policies
          </h2>
          <ul className='mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm'>
            {policyLinks.map(item => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end
                  className={({ isActive }) =>
                    'underline underline-offset-4 focus-visible:outline focus-visible:outline-offset-4 ' +
                    (isActive ? 'font-semibold text-[#3e4030]' : 'text-[#625d45]')
                  }
                >
                  {item.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
