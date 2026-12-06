import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import rillWordmark from '../rill/logos/rill-wordmark.svg'

/** A slim bar that slides down from the top once the visitor starts
    scrolling. It takes turns between two lines: the site is still being
    finished, and Rill, our app on its waitlist page. Each line rises in,
    holds, then drops out before the next one comes. */
const HOLD = 5200

export function Announcement() {
  const [shown, setShown] = useState(false)
  const [slide, setSlide] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 120)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!shown) return
    const out = window.setTimeout(() => setLeaving(true), HOLD)
    const next = window.setTimeout(() => {
      setSlide((s) => (s + 1) % 2)
      setLeaving(false)
    }, HOLD + 450)
    return () => {
      clearTimeout(out)
      clearTimeout(next)
    }
  }, [shown, slide])

  const tab = shown ? 0 : -1

  return (
    <div className={`kora-wip-bar${shown ? ' is-shown' : ''}`} role="status" aria-hidden={!shown}>
      <span key={slide} className={`kora-wip-msg${leaving ? ' is-leaving' : ''}`}>
        {slide === 0 ? (
          <>
            <strong>We&rsquo;re still working on our website.</strong> <span className="kora-wip-extra">Thanks for stopping by.</span>{' '}
            <Link to="/work/ipaybtc" className="kora-wip-link" tabIndex={tab}>
              See the iPayBTC case study
            </Link>
          </>
        ) : (
          <>
            <img className="kora-wip-logo" src={rillWordmark} alt="Rill" />
            <strong>All your money. None of the effort.</strong> <span className="kora-wip-extra">Rill logs every payment for you.</span>{' '}
            <Link to="/rill" className="kora-wip-link" tabIndex={tab}>
              Join the waitlist
            </Link>
          </>
        )}
      </span>
    </div>
  )
}
