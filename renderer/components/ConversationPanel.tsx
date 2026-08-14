import { CaretRight, ChatsCircle, CircleNotch, ShareNetwork } from '@phosphor-icons/react'
import { privateMessages, publicMessages } from '../game-data'

export type InfoTab = 'public' | 'private' | 'status'

interface ConversationPanelProps {
  activeTab: InfoTab
  onTabChange: (tab: InfoTab) => void
  onNodeStatusClick: () => void
  remaining: number
  currentSeat: number
}

const formatTime = (seconds: number) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`

export function ConversationPanel({ activeTab, onTabChange, onNodeStatusClick, remaining, currentSeat }: ConversationPanelProps) {
  return (
    <aside className="conversation-panel ornamental-panel">
      <div className="panel-tabs" role="tablist" aria-label="对局信息">
        <button className={activeTab === 'public' ? 'active' : ''} onClick={() => onTabChange('public')}>发言队列</button>
        <button className={activeTab === 'private' ? 'active' : ''} onClick={() => onTabChange('private')}>私密信息</button>
        <button className={activeTab === 'status' ? 'active' : ''} onClick={() => onTabChange('status')}>AI状态</button>
      </div>

      <div className="panel-body">
        {activeTab === 'public' && (
          <>
            <div className="messages-list">
              {publicMessages.map((message) => (
                <article className="speech-card" key={message.id}>
                  <header><span className="message-seat">{message.id}</span><strong>{message.id}号 {message.name}</strong><time>{message.time}</time></header>
                  <p>{message.text}</p>
                </article>
              ))}
            </div>
            <div className="waiting-card">
              <div className="waiting-title"><ChatsCircle size={24} /><span>等待 <b>{currentSeat}号</b> 完成发言</span></div>
              <div className="remaining">剩余发言时间 <strong>{formatTime(remaining)}</strong></div>
              <div className="progress-track"><span style={{ width: `${Math.max(0, (remaining / 84) * 100)}%` }} /></div>
            </div>
          </>
        )}

        {activeTab === 'private' && (
          <div className="private-list">
            {privateMessages.map((message) => <article className="private-card" key={message.title}><h3>{message.title}</h3><p>{message.body}</p></article>)}
          </div>
        )}

        {activeTab === 'status' && (
          <div className="status-focus"><CircleNotch size={38} weight="duotone" /><h3>所有连接运行正常</h3><p>5 个模型通道已就绪，平均延迟 125ms。</p></div>
        )}

        <button className="node-status-button" onClick={onNodeStatusClick}>
          <span><ShareNetwork size={28} weight="duotone" />推理节点状态</span><CaretRight size={21} />
        </button>
      </div>
    </aside>
  )
}
