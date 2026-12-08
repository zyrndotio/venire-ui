import { CopyableCode } from '../ui/copyable-code/CopyableCode'

type ComponentContractProps = {
  description: string
  contract: string[]
  code: string
  id: string
}

export function ComponentContract({ description, contract, code, id }: ComponentContractProps) {
  return <div className="detail-stack">
    <div className="detail-block"><span className="detail-label">Why it exists</span><p className="detail-copy">{description}</p></div>
    <div className="detail-block"><span className="detail-label">Non-negotiables</span><ul className="detail-list">{contract.map((item) => <li key={item}>{item}</li>)}</ul></div>
    <div className="detail-block"><span className="detail-label">Usage / exact surface</span><CopyableCode code={code} title={`${id}.tsx`} /></div>
    <div className="detail-block"><span className="detail-label">Signal check</span><div className="component-card"><div className="component-card__body"><div className="rail-status"><span className="signal-dot" data-status="ok" /> idle → pressed → committed</div><p className="detail-copy">Tactile offset, focus ring, pending state, and live confirmation are part of the contract.</p></div></div></div>
  </div>
}
