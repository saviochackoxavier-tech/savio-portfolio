import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { site } from '../../data/site'
import { cx } from '../lib/cx'
import { useRoomTone } from '../lib/roomTone'

export function useLocalTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: site.timezone }).format(new Date()))
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

export function Nav() {
  const time = useLocalTime()
  const tone = useRoomTone()
  const location = useLocation()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 140)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const link = (to: string, label: string) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) =>
        cx(
          'label transition-colors duration-300',
          isActive || (to !== '/' && location.pathname.startsWith(to)) ? 'text-gold' : 'text-muted hover:text-gold-soft',
        )
      }
    >
      {label}
    </NavLink>
  )

  return (
    <header className={cx('fixed inset-x-0 top-0 z-40 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]', hidden && '-translate-y-full')}>
      <div className="border-b border-line/70 bg-bg/70 backdrop-blur-md">
        <div className="mx-auto flex h-[66px] max-w-[1400px] items-center justify-between px-4 sm:px-8">
          <Link to="/" className="group flex items-center gap-3">
            <span className="size-8 shrink-0 overflow-hidden border border-gold/40 transition-colors duration-500 group-hover:border-gold">
              <img src="/images/savio-avatar.jpg" alt="" width={32} height={32} className="size-full object-cover" />
            </span>
            <span className="label hidden text-muted transition-colors duration-500 group-hover:text-fg sm:block">{site.name}</span>
          </Link>

          <nav className="flex items-center gap-3 sm:gap-7">
            {link('/#work', 'Work')}
            {link('/about', 'About')}
            {link('/github', 'GitHub')}
            <a href="/cv.pdf" download className="label text-muted transition-colors duration-300 hover:text-gold-soft">
              CV
            </a>
            <a href={`mailto:${site.email}`} className="btn-ghost h-9 px-2.5 text-[8.5px] sm:px-4 sm:text-[9px]">
              Contact
            </a>
            <button
              type="button"
              onClick={tone.toggle}
              aria-pressed={tone.on}
              title={tone.on ? 'Mute the room tone' : 'Play a quiet room tone'}
              className="label group flex items-center gap-2 text-faint transition-colors hover:text-gold max-[359px]:hidden"
            >
              <span aria-hidden className="flex items-end gap-[2px]">
                <span className={cx('w-[2px] bg-current transition-all duration-300', tone.on ? 'h-3' : 'h-1')} />
                <span className={cx('w-[2px] bg-current transition-all duration-300', tone.on ? 'h-2' : 'h-1')} />
                <span className={cx('w-[2px] bg-current transition-all duration-300', tone.on ? 'h-2.5' : 'h-1')} />
              </span>
              <span className="hidden sm:inline">{tone.on ? 'Sound on' : 'Sound off'}</span>
            </button>
            <span className="label hidden items-center gap-2 text-faint lg:inline-flex">
              <span className="size-1 rounded-full bg-gold/80" />
              Kochi {time}
            </span>
          </nav>
        </div>
      </div>
    </header>
  )
}
