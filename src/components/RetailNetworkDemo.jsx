import { useState } from 'react'
import { Download, ShieldAlert, ShieldCheck } from 'lucide-react'
import ArchitectureDevice from './ArchitectureDevice'

const packetTracerFile = '/packet-tracer-file/Retail-Store.pkt'

const scenarios = {
  payment: {
    label: 'POS-1 → Payment Server',
    allowed: true,
    source: 'POS-1 · VLAN 10',
    destination: 'Payment Server',
    path: 'M552 595 L730 455 L824 330 L820 225 L815 135 L813 34',
    summary: 'POS traffic is routed through the store and ISP edge to the payment server.',
    steps: [
      'POS-1 sends traffic from the POS VLAN 10.',
      'FrontStore forwards it over its trunk to L3-SW1.',
      'L3-SW1 routes it to EdgeRouter; EdgeRouter applies NAT.',
      'ISP forwards the packet to the Payment Server.'
    ]
  },
  guest: {
    label: 'Laptop0 → Back Office',
    allowed: false,
    source: 'Laptop0 · Guest Wi-Fi · VLAN 40',
    destination: 'Back Office · VLAN 30',
    path: 'M130 485 L390 225 L730 455 L824 330',
    summary: 'The guest filter on L3-SW1 denies access to internal VLAN networks.',
    steps: [
      'Laptop0 sends traffic over Wi-Fi to the Access Point.',
      'The Access Point forwards it to FrontStore.',
      'FrontStore carries guest VLAN 40 to L3-SW1.',
      'The guest ACL drops the packet before it reaches BackStore VLAN 30.'
    ]
  }
}

export default function RetailNetworkDemo() {
  const [scenarioId, setScenarioId] = useState('payment')
  const scenario = scenarios[scenarioId]
  const ResultIcon = scenario.allowed ? ShieldCheck : ShieldAlert

  return (
    <section className="packet-demo panel" aria-labelledby="retail-demo-title">
      <div className="packet-demo-heading">
        <div>
          <div className="eyebrow">INTERACTIVE NETWORK DEMO</div>
          <h2 id="retail-demo-title">Explore the retail network architecture</h2>
        </div>
        <span className={`packet-result ${scenario.allowed ? 'allowed' : 'blocked'}`}>
          <ResultIcon size={16} />
          {scenario.allowed ? 'ROUTED' : 'DENIED'}
        </span>
      </div>

      <div className="packet-scenarios" role="group" aria-label="Choose a retail network scenario">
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
          className={`architecture-svg retail-architecture-svg ${scenario.allowed ? 'allowed' : 'blocked'}`}
          viewBox="0 0 1385 690"
          role="img"
          aria-labelledby="retail-architecture-title retail-architecture-description"
        >
          <title id="retail-architecture-title">Retail store network architecture</title>
          <desc id="retail-architecture-description">
            Payment Server connects through the ISP and EdgeRouter to L3-SW1.
            L3-SW1 connects to the FrontStore and BackStore access switches,
            which serve POS, self-checkout, back-office, printer and guest Wi-Fi devices.
          </desc>

          <defs>
            <linearGradient id="retail-architecture-background" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0d1b25" />
              <stop offset="100%" stopColor="#071019" />
            </linearGradient>
            <filter id="retail-packet-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect className="architecture-background" width="1385" height="690" rx="12" fill="url(#retail-architecture-background)" />

          <g className="architecture-links">
            <path d="M813 63V115" />
            <path d="M815 155V205" />
            <path d="M820 245V310" />
            <path className="trunk-link" d="M800 345 730 435" />
            <path className="trunk-link" d="M847 345 960 435" />

            <path d="M688 450 396 225" />
            <path className="wireless-link" d="M365 240 130 470" />
            <path d="M700 452 396 325" />
            <path d="M700 455 396 405" />
            <path d="M700 458 396 485" />
            <path d="M715 475 552 578" />
            <path d="M725 478 626 578" />
            <path d="M735 478 694 578" />
            <path className="link-down" d="M745 475 766 578" />

            <path d="M980 450 1143 416" />
            <path d="M980 460 1143 520" />
            <path d="M980 455 1285 488" />
          </g>

          <path className="architecture-route-glow" d={scenario.path} />
          <path className="architecture-route" d={scenario.path} />

          {!scenario.allowed && (
            <g className="architecture-drop" transform="translate(824 330)">
              <circle r="13" />
              <path d="M-5-5 5 5M5-5l-10 10" />
            </g>
          )}

          <circle className="architecture-packet" r="7" filter="url(#retail-packet-glow)">
            <animateMotion
              key={scenarioId}
              path={scenario.path}
              dur={scenario.allowed ? '5s' : '4s'}
              repeatCount="indefinite"
            />
          </circle>

          <ArchitectureDevice x={813} y={34} kind="server" label="Payment Server" detail="198.51.100.2" />
          <ArchitectureDevice x={815} y={135} kind="router" label="ISP" detail="2911" />
          <ArchitectureDevice x={820} y={225} kind="router" label="EdgeRouter" detail="2911 · NAT" />
          <ArchitectureDevice x={824} y={330} kind="switch" label="L3-SW1" detail="3560-24PS · Inter-VLAN routing" />
          <ArchitectureDevice x={730} y={455} kind="switch" label="FrontStore" detail="2960-24TT · VLANs 10/20/40" />
          <ArchitectureDevice x={960} y={455} kind="switch" label="BackStore" detail="2960-24TT · VLANs 30/50" />

          <ArchitectureDevice x={130} y={485} kind="laptop" label="Laptop0" detail="Guest · VLAN 40" state={!scenario.allowed ? 'is-source' : ''} />
          <ArchitectureDevice x={396} y={325} kind="pc" label="SCO-1" detail="Self-checkout · VLAN 20" />
          <ArchitectureDevice x={396} y={405} kind="pc" label="SCO-2" detail="Self-checkout · VLAN 20" />
          <ArchitectureDevice x={396} y={485} kind="pc" label="SCO-3" detail="Self-checkout · VLAN 20" />

          <ArchitectureDevice x={552} y={595} kind="pc" label="POS-1" detail="POS · VLAN 10" state={scenario.allowed ? 'is-source' : ''} />
          <ArchitectureDevice x={626} y={595} kind="pc" label="POS-2" detail="POS · VLAN 10" />
          <ArchitectureDevice x={694} y={595} kind="pc" label="POS-3" detail="POS · VLAN 10" />
          <ArchitectureDevice x={766} y={595} kind="pc" label="POS-4" detail="POS · VLAN 10 · link down" />
          <ArchitectureDevice x={396} y={225} kind="access-point" label="Access Point" detail="Guest Wi-Fi · VLAN 40" />
          <ArchitectureDevice x={895} y={620} kind="laptop" label="Laptop2" detail="Unlinked endpoint" state="is-unconnected" />

          <ArchitectureDevice x={1143} y={416} kind="pc" label="MANAGER" detail="Back Office · VLAN 30" state={!scenario.allowed ? 'is-destination' : ''} />
          <ArchitectureDevice x={1143} y={520} kind="pc" label="INVENTORY" detail="Back Office · VLAN 30" />
          <ArchitectureDevice x={1285} y={488} kind="printer" label="PRINTER" detail="Printer · VLAN 50" />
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

      <div className="retail-vlan-legend" aria-label="Retail network VLANs">
        <span><i className="vlan-dot vlan-10" />VLAN 10 · POS</span>
        <span><i className="vlan-dot vlan-20" />VLAN 20 · Self-checkout</span>
        <span><i className="vlan-dot vlan-30" />VLAN 30 · Back office</span>
        <span><i className="vlan-dot vlan-40" />VLAN 40 · Guest Wi-Fi</span>
        <span><i className="vlan-dot vlan-50" />VLAN 50 · Printers</span>
        <span><i className="vlan-dot vlan-99" />VLAN 99 · Management</span>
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
          This interactive diagram is rebuilt from the retail topology and device configurations.
          Download the Packet Tracer file to open the full simulation.
        </p>
        <a className="btn primary packet-download" href={packetTracerFile} download>
          <Download size={17} />
          Download Retail-Store.pkt
        </a>
      </div>
    </section>
  )
}
