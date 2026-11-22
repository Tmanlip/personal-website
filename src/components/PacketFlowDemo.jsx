import { useState } from 'react'
import { Download, ShieldAlert, ShieldCheck } from 'lucide-react'

const packetTracerFile = '/packet-tracer-file/Coffee-Shop.pkt'

const scenarios = {
  allowed: {
    label: 'Manager-PC → Coffee-PC',
    allowed: true,
    source: 'Manager-PC · VLAN 10',
    destination: 'Coffee-PC · VLAN 20',
    path: 'M350 450 L607 331 L620 200 L607 331 L700 450',
    summary: 'The packet is routed from VLAN 10 to VLAN 20.',
    steps: [
      'Manager-PC sends a packet from the Management VLAN.',
      'Coffee-SW forwards it to Coffee-RT over the trunk.',
      'Coffee-RT routes the packet to VLAN 20.',
      'Coffee-SW delivers it to Coffee-PC.'
    ]
  },
  blocked: {
    label: 'Laptop0 → Coffee-PC',
    allowed: false,
    source: 'Laptop0 · Guest Wi-Fi · VLAN 30',
    destination: 'Coffee-PC · VLAN 20',
    path: 'M930 552 L1007 432 L650 330 L620 200',
    summary: 'The guest-isolation ACL drops the packet at Coffee-RT.',
    steps: [
      'Laptop0 sends traffic over the Guest Wi-Fi link to the access point.',
      'The access point forwards it through Coffee-SW to Coffee-RT.',
      'The ACL denies guest traffic to VLAN 20.',
      'The packet is dropped; it does not reach Coffee-PC.'
    ]
  }
}

function Device({ x, y, kind, label, detail, state = '' }) {
  return (
    <g
      className={`architecture-device ${state}`}
      transform={`translate(${x} ${y})`}
      aria-label={`${label}${detail ? `, ${detail}` : ''}`}
    >
      {kind === 'cloud' && (
        <path
          className="device-shell"
          d="M-31 13h57a14 14 0 0 0 2-28 21 21 0 0 0-40-3 16 16 0 0 0-19 15 16 16 0 0 0 0 16Z"
        />
      )}
      {kind === 'router' && (
        <>
          <rect className="device-shell" x="-35" y="-20" width="70" height="40" rx="10" />
          <path className="device-detail" d="M-20 0h40M0-12v24M-20 0l6-6m-6 6 6 6m14-18 6 6-6 6m14-6-6-6m6 6-6 6" />
        </>
      )}
      {kind === 'switch' && (
        <>
          <rect className="device-shell" x="-42" y="-20" width="84" height="40" rx="9" />
          <path className="device-detail" d="M-27 0h54" />
          {[-25, -12, 1, 14].map((port) => (
            <circle className="device-port" key={port} cx={port} cy="9" r="2.5" />
          ))}
          <path className="device-detail" d="m-20-8 5-4 5 4m15 0 5-4 5 4" />
        </>
      )}
      {kind === 'pc' && (
        <>
          <rect className="device-shell" x="-28" y="-23" width="56" height="38" rx="4" />
          <path className="device-detail" d="M0 15v9m-12 0h24" />
        </>
      )}
      {kind === 'printer' && (
        <>
          <path className="device-paper" d="M-16-26h32v15h-32z" />
          <rect className="device-shell" x="-30" y="-12" width="60" height="34" rx="6" />
          <path className="device-detail" d="M-16 5h32m-27 9h22" />
        </>
      )}
      {kind === 'access-point' && (
        <>
          <rect className="device-shell" x="-37" y="-15" width="74" height="30" rx="8" />
          <path className="device-detail" d="M-19-3q19-19 38 0M-12 2q12-12 24 0M-3 7q3-3 6 0" />
        </>
      )}
      {kind === 'laptop' && (
        <>
          <rect className="device-shell" x="-27" y="-24" width="54" height="37" rx="4" />
          <path className="device-detail" d="m-34 19 7-6h54l7 6q1 3-4 3h-60q-5 0-4-3Z" />
        </>
      )}
      <text className="device-label" x="0" y="42" textAnchor="middle">{label}</text>
      {detail && (
        <text className="device-subtitle" x="0" y="58" textAnchor="middle">{detail}</text>
      )}
    </g>
  )
}

export default function PacketFlowDemo() {
  const [scenarioId, setScenarioId] = useState('allowed')
  const scenario = scenarios[scenarioId]
  const ResultIcon = scenario.allowed ? ShieldCheck : ShieldAlert

  return (
    <section className="packet-demo panel" aria-labelledby="packet-demo-title">
      <div className="packet-demo-heading">
        <div>
          <div className="eyebrow">INTERACTIVE NETWORK DEMO</div>
          <h2 id="packet-demo-title">Explore the network architecture</h2>
        </div>
        <span className={`packet-result ${scenario.allowed ? 'allowed' : 'blocked'}`}>
          <ResultIcon size={16} />
          {scenario.allowed ? 'PERMITTED' : 'BLOCKED'}
        </span>
      </div>

      <div className="packet-scenarios" role="group" aria-label="Choose a packet-flow scenario">
        {Object.entries(scenarios).map(([id, item]) => (
          <button
            type="button"
            key={id}
            className={scenarioId === id ? 'active' : ''}
            aria-pressed={scenarioId === id}
            onClick={() => setScenarioId(id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="topology-demo">
        <svg
          className={`architecture-svg ${scenario.allowed ? 'allowed' : 'blocked'}`}
          viewBox="0 0 1280 660"
          role="img"
          aria-labelledby="architecture-title architecture-description"
        >
          <title id="architecture-title">Coffee Shop network architecture</title>
          <desc id="architecture-description">
            Internet connects to Coffee-RT and Coffee-SW. The switch connects to management devices,
            coffee shop devices, and the Guest Wi-Fi access point with two laptops.
          </desc>

          <defs>
            <linearGradient id="architecture-background" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0d1b25" />
              <stop offset="100%" stopColor="#071019" />
            </linearGradient>
            <filter id="packet-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect className="architecture-background" width="1280" height="660" rx="12" />

          <g className="architecture-links">
            <path d="M620 105V176" />
            <path d="M620 222V307" />
            <path d="M600 330 165 445" />
            <path d="M607 331 350 450" />
            <path d="M615 340 525 445" />
            <path d="M607 331 700 450" />
            <path d="M650 330 1007 432" />
            <path className="wireless-link" d="m1007 432-77 120" />
            <path className="wireless-link" d="m1055 432 85 120" />
          </g>

          <path className="architecture-route-glow" d={scenario.path} />
          <path className="architecture-route" d={scenario.path} />

          {!scenario.allowed && (
            <g className="architecture-drop" transform="translate(678 200)">
              <circle r="13" />
              <path d="M-5-5 5 5M5-5l-10 10" />
            </g>
          )}

          <circle className="architecture-packet" r="7" filter="url(#packet-glow)">
            <animateMotion
              key={scenarioId}
              path={scenario.path}
              dur={scenario.allowed ? '4s' : '3s'}
              repeatCount="indefinite"
            />
          </circle>

          <Device x={620} y={80} kind="cloud" label="Internet" detail="External network" />
          <Device x={620} y={200} kind="router" label="Coffee-RT" detail="1941 · Router" />
          <Device x={620} y={330} kind="switch" label="Coffee-SW" detail="3560-24PS · VLAN trunk" />

          <Device x={165} y={470} kind="printer" label="Manager-PT" detail="VLAN 10" />
          <Device
            x={350}
            y={470}
            kind="pc"
            label="Manager-PC"
            detail="VLAN 10"
            state={scenario.allowed ? 'is-source' : ''}
          />
          <Device x={525} y={470} kind="printer" label="Coffee-PT" detail="VLAN 20" />
          <Device
            x={700}
            y={470}
            kind="pc"
            label="Coffee-PC"
            detail="VLAN 20"
            state="is-destination"
          />

          <Device x={1020} y={420} kind="access-point" label="Guest Wi-Fi" detail="Access point · VLAN 30" />
          <Device
            x={930}
            y={570}
            kind="laptop"
            label="Laptop0"
            detail="Guest · VLAN 30"
            state={scenario.allowed ? '' : 'is-source'}
          />
          <Device x={1140} y={570} kind="laptop" label="Laptop1" detail="Guest · VLAN 30" />
        </svg>
      </div>

      <div className="topology-demo-legend">
        <span className={`packet-result ${scenario.allowed ? 'allowed' : 'blocked'}`}>
          <ResultIcon size={16} />
          {scenario.summary}
        </span>
        <span className="topology-endpoints">
          {scenario.source} <span aria-hidden="true">→</span> {scenario.destination}
        </span>
      </div>

      <ol className="packet-steps">
        {scenario.steps.map((step, index) => (
          <li key={step} className={!scenario.allowed && index === 3 ? 'step-muted' : ''}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            {step}
          </li>
        ))}
      </ol>

      <div className="packet-demo-footer">
        <p>
          This interactive diagram is rebuilt from the lab architecture. Download the Packet Tracer file
          to open the full network simulation.
        </p>
        <a className="btn primary packet-download" href={packetTracerFile} download>
          <Download size={17} />
          Download Coffee-Shop.pkt
        </a>
      </div>
    </section>
  )
}
