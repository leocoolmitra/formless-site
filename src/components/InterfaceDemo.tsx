import { useState, type CSSProperties } from 'react'
import {
  BadgeCheck,
  Check,
  Hand,
  Keyboard,
  Mic,
  MousePointer2,
  RefreshCcw,
  type LucideIcon,
} from 'lucide-react'
import { BrandMark } from './BrandMark'

type ModeId = 'switch' | 'voice' | 'touch' | 'keyboard'

type Mode = {
  id: ModeId
  label: string
  detail: string
  icon: LucideIcon
  color: string
}

const modes: Mode[] = [
  { id: 'switch', label: 'Switch', detail: 'One focus target', icon: Hand, color: '#f0bd39' },
  { id: 'voice', label: 'Voice', detail: 'Speak or listen', icon: Mic, color: '#35c7c8' },
  { id: 'touch', label: 'Touch', detail: 'Large direct actions', icon: MousePointer2, color: '#ee5a52' },
  { id: 'keyboard', label: 'Keys', detail: 'Dense information', icon: Keyboard, color: '#4f82e9' },
]

const completedBeforeApproval = ['Order identified', 'Delay diagnosed', 'Replacement found']

export function InterfaceDemo() {
  const [mode, setMode] = useState<ModeId>('switch')
  const [approved, setApproved] = useState(false)
  const activeMode = modes.find((item) => item.id === mode) ?? modes[0]
  const ActiveIcon = activeMode.icon

  return (
    <div className="demo-tool" style={{ '--mode-color': activeMode.color } as CSSProperties}>
      <div className="demo-toolbar">
        <BrandMark compact inverse />
        <div className="demo-toolbar-state"><span /> Runtime connected · FX-2048</div>
        <button className="icon-button" type="button" title="Reset workflow" aria-label="Reset workflow" onClick={() => setApproved(false)}>
          <RefreshCcw aria-hidden="true" size={19} />
        </button>
      </div>

      <div className="mode-switcher" role="group" aria-label="Choose interaction mode">
        {modes.map(({ id, label, detail, icon: Icon }) => (
          <button
            type="button"
            key={id}
            className={mode === id ? 'mode-button mode-button--active' : 'mode-button'}
            aria-pressed={mode === id}
            onClick={() => setMode(id)}
          >
            <Icon aria-hidden="true" size={22} />
            <span><b>{label}</b><small>{detail}</small></span>
          </button>
        ))}
      </div>

      <div className="demo-workspace">
        <aside className="task-state" aria-label="Shared workflow state">
          <div className="task-kicker">Customer escalation</div>
          <h3>Resolve Fabrikam’s delayed shipment</h3>
          <div className="task-progress-label"><span>Shared state</span><b>{approved ? '04' : '03'} / 05</b></div>
          <div className="task-progress"><span style={{ width: approved ? '80%' : '60%' }} /></div>
          <ol>
            {completedBeforeApproval.map((item) => <li className="complete" key={item}><Check aria-hidden="true" />{item}</li>)}
            <li className={approved ? 'complete' : 'current'}>{approved ? <Check aria-hidden="true" /> : <span>4</span>}Approve remedy</li>
            <li className={approved ? 'current' : ''}><span>5</span>Notify customer</li>
          </ol>
        </aside>

        <section className="compiled-interface" aria-labelledby="compiled-title">
          <div className="compiled-meta">
            <span><ActiveIcon aria-hidden="true" size={18} /> {activeMode.label} interface</span>
            <span>Compiled in 842 ms</span>
          </div>
          <div className="compiled-title-row">
            <div>
              <div className="task-kicker">Recommended resolution</div>
              <h3 id="compiled-title">Ship replacement today at no additional cost.</h3>
            </div>
            <div className="confidence"><b>96%</b><span>confidence</span></div>
          </div>

          {approved ? (
            <div className="approved-state" role="status" aria-live="polite">
              <BadgeCheck aria-hidden="true" size={58} />
              <div><b>Replacement approved</b><span>State advanced. Customer notification is ready.</span></div>
            </div>
          ) : (
            <ModeInterface mode={mode} approve={() => setApproved(true)} />
          )}

          <div className="execution-contract">
            <span><Check aria-hidden="true" /> Inventory reserved</span>
            <span><Check aria-hidden="true" /> CRM update prepared</span>
            <span><Check aria-hidden="true" /> Email approval-bound</span>
          </div>
        </section>
      </div>

      <div className="demo-receipt" aria-live="polite">
        <span>Same task graph</span>
        <span>Same permissions</span>
        <span>Same outcome</span>
        <code>{approved ? 'receipt: FX-2048 / 9F2A…7C11' : 'state: FX-2048 / preserved'}</code>
      </div>
    </div>
  )
}

function ModeInterface({ mode, approve }: { mode: ModeId; approve: () => void }) {
  if (mode === 'voice') {
    return (
      <div className="mode-content voice-interface">
        <div className="waveform" aria-hidden="true">
          {[24, 46, 67, 35, 80, 54, 90, 63, 39, 71, 48, 28].map((height, index) => (
            <i key={`${height}-${index}`} style={{ height }} />
          ))}
        </div>
        <p>“Approve the replacement and notify Fabrikam.”</p>
        <button className="compiled-action" type="button" onClick={approve}><Mic aria-hidden="true" /> Confirm with voice</button>
      </div>
    )
  }

  if (mode === 'touch') {
    return (
      <div className="mode-content touch-interface">
        <button className="touch-action touch-action--primary" type="button" onClick={approve}><Check aria-hidden="true" /> Approve replacement</button>
        <button className="touch-action" type="button">Explain recommendation</button>
      </div>
    )
  }

  if (mode === 'keyboard') {
    return (
      <div className="mode-content keyboard-interface">
        <div className="data-row"><span>Order</span><b>#8472</b><small>4 days late</small></div>
        <div className="data-row"><span>Stock</span><b>SEA-04</b><small>Available now</small></div>
        <div className="data-row"><span>Cost</span><b>$0</b><small>Goodwill remedy</small></div>
        <button className="compiled-action" type="button" onClick={approve}><Keyboard aria-hidden="true" /> Approve replacement</button>
      </div>
    )
  }

  return (
    <div className="mode-content switch-interface">
      <div className="scan-indicator"><span /> Focused action</div>
      <button className="switch-action" type="button" onClick={approve}><Check aria-hidden="true" /> Approve replacement</button>
      <button className="switch-secondary" type="button">Contact a human</button>
    </div>
  )
}