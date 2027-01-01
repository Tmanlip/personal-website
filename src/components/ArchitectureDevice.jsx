export default function ArchitectureDevice({ x, y, kind, label, detail, state = '' }) {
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
      {kind === 'server' && (
        <>
          <rect className="device-shell" x="-20" y="-30" width="40" height="60" rx="5" />
          <path className="device-detail" d="M-11-17h22m-22 11h22m-22 11h22" />
          <circle className="device-port" cx="11" cy="21" r="2" />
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
