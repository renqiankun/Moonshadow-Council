import { CaretLeft, CrownSimple, Flag, MaskHappy, MoonStars } from '@phosphor-icons/react'
import { events } from '../game-data'

const eventIcons = {
  flag: Flag,
  mask: MaskHappy,
  moon: MoonStars,
  crown: CrownSimple,
}

interface EventTimelineProps {
  collapsed: boolean
  onToggle: () => void
}

export function EventTimeline({ collapsed, onToggle }: EventTimelineProps) {
  return (
    <aside className={`events-panel ornamental-panel ${collapsed ? 'is-collapsed' : ''}`}>
      <h2>事件记录</h2>
      <div className="title-divider"><span /></div>
      <div className="event-list">
        {events.map((event) => {
          const Icon = eventIcons[event.icon as keyof typeof eventIcons]
          return (
            <div className={`event-item ${event.active ? 'is-active' : ''}`} key={event.time}>
              <div className="event-icon"><Icon size={25} weight={event.active ? 'fill' : 'regular'} /></div>
              <div>
                <time>{event.time}</time>
                <p>{event.label}</p>
              </div>
            </div>
          )
        })}
      </div>
      <button className="collapse-button" onClick={onToggle} aria-label={collapsed ? '展开事件记录' : '收起事件记录'}>
        <CaretLeft size={22} /> <span>收起</span>
      </button>
    </aside>
  )
}
