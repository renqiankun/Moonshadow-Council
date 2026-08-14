import { Skull, UserCircle, Waveform } from '@phosphor-icons/react'
import type { Seat } from '../game-data'

interface SeatCardProps {
  seat: Seat
  active: boolean
  selected: boolean
  onSelect: (id: number) => void
}

const stateLabels = { online: '在线', thinking: '思考中', waiting: '等待中', eliminated: '已出局' }

export function SeatCard({ seat, active, selected, onSelect }: SeatCardProps) {
  const isEliminated = seat.state === 'eliminated'

  return (
    <button
      className={`seat-card ${active ? 'is-active' : ''} ${selected ? 'is-selected' : ''} ${seat.isSelf ? 'is-self' : ''} ${isEliminated ? 'is-eliminated' : ''}`}
      style={{ left: `${seat.position.left}%`, top: `${seat.position.top}%` }}
      onClick={() => onSelect(seat.id)}
      aria-label={`${seat.id}号 ${seat.name}，${stateLabels[seat.state]}`}
    >
      {active ? (
        <img className="seat-highlight-frame speaker-frame" src="./assets/seat-speaker-frame.png" alt="" aria-hidden="true" />
      ) : seat.isSelf ? (
        <img className="seat-highlight-frame self-frame" src="./assets/seat-self-frame.png" alt="" aria-hidden="true" />
      ) : null}
      <span className="seat-number">{seat.id}</span>
      {seat.isSelf && <span className="self-marker"><UserCircle size={16} weight="fill" />本人</span>}
      <span className="avatar-shell">
        <img src="./assets/wolf-avatar.png" alt="" />
      </span>
      <span className="seat-name">{seat.name}</span>
      <span className={`node-badge node-${seat.nodeTone}`}>{seat.nodeLabel}</span>
      {active && !isEliminated ? (
        <span className="speaking-wave" aria-label="正在发言">
          <Waveform size={25} weight="bold" />
        </span>
      ) : (
        <span className={`seat-state state-${seat.state}`}>
          {isEliminated ? <Skull size={15} weight="fill" /> : <i />} {stateLabels[seat.state]}
        </span>
      )}
    </button>
  )
}
