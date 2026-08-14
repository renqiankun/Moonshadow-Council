import { useEffect, useMemo, useState } from 'react'
import {
  BookOpenText,
  Briefcase,
  CaretDown,
  ChatsCircle,
  CrownSimple,
  Eye,
  FastForward,
  FlagCheckered,
  GearSix,
  HandPalm,
  HourglassMedium,
  ListBullets,
  MicrophoneStage,
  Minus,
  MoonStars,
  Pause,
  Play,
  Question,
  ShieldCheck,
  Square,
  Speedometer,
  X,
} from '@phosphor-icons/react'
import { BrandMark } from './components/BrandMark'
import { ConversationPanel, type InfoTab } from './components/ConversationPanel'
import { EventTimeline } from './components/EventTimeline'
import { SeatCard } from './components/SeatCard'
import { seats } from './game-data'

const formatTime = (seconds: number) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`

export function App() {
  const [paused, setPaused] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [hostView, setHostView] = useState(true)
  const [remaining, setRemaining] = useState(84)
  const [currentSeat, setCurrentSeat] = useState(4)
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState<InfoTab>('public')
  const [eventsCollapsed, setEventsCollapsed] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [clockStarted, setClockStarted] = useState(false)

  const speakingOrder = useMemo(() => [4, 5, 6, 7, 8, 9, 1, 2, 3], [])

  useEffect(() => {
    if (paused || !clockStarted) return
    const timer = window.setInterval(() => {
      setRemaining((value) => (value > 0 ? value - 1 : 84))
    }, Math.round(1000 / speed))
    return () => window.clearInterval(timer)
  }, [paused, speed, clockStarted])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const advanceSpeaker = () => {
    const currentIndex = speakingOrder.indexOf(currentSeat)
    setCurrentSeat(speakingOrder[(currentIndex + 1) % speakingOrder.length])
    setRemaining(84)
    setToast(`${currentSeat}号发言已结束`)
  }

  const cycleSpeed = () => {
    const speeds = [1, 1.5, 2]
    setSpeed(speeds[(speeds.indexOf(speed) + 1) % speeds.length])
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand"><BrandMark /><span>月影议会</span></div>
        <button className="room-selector"><Briefcase size={21} />本机房间 · 9人局<CaretDown size={16} /></button>
        <nav className="utility-nav" aria-label="应用工具">
          <button onClick={() => setToast('设置功能将在下一阶段接入')}><GearSix size={21} />设置</button>
          <button onClick={() => setToast('日志面板将在下一阶段接入')}><ListBullets size={21} />日志</button>
          <button onClick={() => setToast('月影议会规则')}><Question size={21} />帮助</button>
        </nav>
        <div className="window-controls" aria-label="窗口控制">
          <button onClick={() => window.desktop?.window.minimize()} aria-label="最小化"><Minus size={19} /></button>
          <button onClick={() => window.desktop?.window.toggleMaximize()} aria-label="最大化"><Square size={15} /></button>
          <button className="close-window" onClick={() => window.desktop?.window.close()} aria-label="关闭"><X size={19} /></button>
        </div>
      </header>

      <section className="phase-bar" aria-label="游戏阶段">
        <div className="phase-cell day-cell"><MoonStars size={33} weight="fill" /><span>第 <b>1</b> 天</span></div>
        <div className="phase-cell sheriff-cell"><CrownSimple size={29} weight="duotone" /><strong>警长竞选</strong></div>
        <div className="phase-cell current-cell">当前：<b>{currentSeat}号发言</b></div>
        <div className="phase-cell timer-cell"><HourglassMedium size={29} /><strong>{formatTime(remaining)}</strong></div>
        <div className="phase-controls">
          <button className={paused ? 'is-pressed' : ''} onClick={() => { setClockStarted(true); setPaused((value) => !value) }}>{paused ? <Play size={23} weight="fill" /> : <Pause size={23} weight="fill" />}{paused ? '继续' : '暂停'}</button>
          <button onClick={() => setRemaining((value) => Math.max(0, value - 5))}><FastForward size={23} weight="fill" />单步</button>
          <button onClick={cycleSpeed}><Speedometer size={23} />速度 × {speed.toFixed(1)}<CaretDown size={15} /></button>
        </div>
      </section>

      <main className={`game-layout ${eventsCollapsed ? 'events-collapsed' : ''}`}>
        <EventTimeline collapsed={eventsCollapsed} onToggle={() => setEventsCollapsed((value) => !value)} />

        <section className="table-stage" aria-label="九人牌桌">
          <div className="table-art" aria-hidden="true" />
          <div className="table-center">
            <MoonStars size={62} weight="thin" />
            <span className="seal-stars">✦ · ✧</span>
            <strong>警长竞选</strong>
          </div>
          {seats.map((seat) => (
            <SeatCard key={seat.id} seat={seat} active={seat.id === currentSeat} selected={seat.id === selectedSeat} onSelect={setSelectedSeat} />
          ))}
        </section>

        <ConversationPanel activeTab={activeTab} onTabChange={setActiveTab} onNodeStatusClick={() => setToast('推理节点状态弹窗将在后续版本接入')} remaining={remaining} currentSeat={currentSeat} />
      </main>

      <footer className="command-dock">
        <div className="host-view-control">
          <Eye size={31} />
          <span>主持人视图</span>
          <button className={`toggle ${hostView ? 'on' : ''}`} onClick={() => setHostView((value) => !value)} aria-pressed={hostView}><i>{hostView ? 'ON' : 'OFF'}</i><b /></button>
        </div>
        <div className="privacy-note" aria-live="polite"><ShieldCheck size={38} weight="duotone" /><strong>主持人可查看全部身份与记录</strong></div>
        <button className="primary-action" onClick={advanceSpeaker}><MicrophoneStage size={31} />结束发言</button>
        <button className="dock-action" onClick={() => setToast(`${currentSeat}号已放弃竞选`)}><HandPalm size={28} />弃权</button>
        <button className="dock-action" onClick={() => setToast('经典版：先竞选警长，再公布第一夜死亡')}><BookOpenText size={27} />查看规则</button>
        <button className="dock-action tool-action" onClick={() => setToast('对局工具菜单')}><Briefcase size={27} />对局工具<CaretDown size={16} /></button>
        <button className="chat-action" onClick={() => setToast('消息输入将在真人入座后启用')} aria-label="消息"><ChatsCircle size={28} /></button>
      </footer>

      {selectedSeat && <div className="seat-selection">已选择 {selectedSeat} 号座位</div>}
      {toast && <div className="toast" role="status"><FlagCheckered size={20} />{toast}</div>}
      <div className="ambient-vignette" aria-hidden="true" />
    </div>
  )
}
