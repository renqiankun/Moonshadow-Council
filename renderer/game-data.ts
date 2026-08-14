export type SeatState = 'online' | 'thinking' | 'waiting' | 'eliminated'

export type NodeTone = 'human' | 'node-a' | 'node-b' | 'node-c' | 'node-d' | 'node-e'

export interface Seat {
  id: number
  name: string
  nodeLabel: string
  nodeTone: NodeTone
  state: SeatState
  isSelf?: boolean
  position: { left: number; top: number }
}

export const seats: Seat[] = [
  { id: 1, name: '清风', nodeLabel: '真人', nodeTone: 'human', state: 'online', isSelf: true, position: { left: 50, top: 0 } },
  { id: 2, name: '墨白', nodeLabel: '推理节点 A', nodeTone: 'node-a', state: 'thinking', position: { left: 73.8, top: 7.3 } },
  { id: 4, name: '南风', nodeLabel: '推理节点 D', nodeTone: 'node-d', state: 'thinking', position: { left: 87.2, top: 32 } },
  { id: 5, name: '山月', nodeLabel: '推理节点 E', nodeTone: 'node-e', state: 'thinking', position: { left: 80.6, top: 59.8 } },
  { id: 3, name: '听雨', nodeLabel: '推理节点 C', nodeTone: 'node-c', state: 'waiting', position: { left: 60, top: 71.6 } },
  { id: 6, name: '晚晴', nodeLabel: '推理节点 B', nodeTone: 'node-b', state: 'online', position: { left: 38.9, top: 71.6 } },
  { id: 7, name: '云舟', nodeLabel: '推理节点 A', nodeTone: 'node-a', state: 'waiting', position: { left: 19.5, top: 59.5 } },
  { id: 8, name: '星河', nodeLabel: '推理节点 C', nodeTone: 'node-c', state: 'eliminated', position: { left: 12.2, top: 32.5 } },
  { id: 9, name: '北辰', nodeLabel: '推理节点 B', nodeTone: 'node-b', state: 'online', position: { left: 24.3, top: 7.3 } },
]

export const publicMessages = [
  { id: 1, name: '清风', time: '20:02:35', text: '大家好，我是1号。倾向于先听听大家的想法，再考虑是否竞选。' },
  { id: 2, name: '墨白', time: '20:02:48', text: '我觉得可以直接上票，效率一点。' },
  { id: 7, name: '云舟', time: '20:02:56', text: '我还在整理信息，先观望一下。' },
]

export const privateMessages = [
  { title: '主持人权限', body: '当前为主持人视图：可查看全部身份与夜间行动。' },
  { title: '隐私边界', body: '关闭主持人视图后，只展示与你身份相关的私密信息。' },
]

export const events = [
  { time: '20:00:00', label: '游戏开始', icon: 'flag' },
  { time: '20:00:05', label: '身份已私密发放', icon: 'mask' },
  { time: '20:02:18', label: '第一夜行动完成', icon: 'moon' },
  { time: '20:02:30', label: '警长竞选开始', icon: 'crown', active: true },
]
