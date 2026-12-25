/** Drawn tools of service trades. Flat shapes in four theme colours: --a main, --b second, --c light, --d dark. */
const tools = {
  scissors: (
    <>
      {[0, 1].map((i) => (
        <g key={i} className={`blade b${i}`}>
          <g transform={i ? 'matrix(-1 0 0 1 200 0)' : undefined}>
            <path d="M90 168 120 182 110 344Q107 356 102 344Z" fill={i ? 'var(--c)' : 'var(--c2)'} />
            <path d="M66 112 104 188" stroke="var(--a)" strokeWidth="22" strokeLinecap="round" />
            <ellipse cx="54" cy="70" rx="33" ry="45" transform="rotate(-16 54 70)" fill="none" stroke="var(--a)" strokeWidth="18" />
          </g>
        </g>
      ))}
      <circle cx="100" cy="190" r="8" fill="var(--b)" />
    </>
  ),
  stethoscope: (
    <>
      <path d="M58 20C40 76 58 124 100 140 142 124 160 76 142 20" fill="none" stroke="var(--c)" strokeWidth="11" strokeLinecap="round" />
      <path d="M50 78C52 126 76 146 100 160 124 146 148 126 150 78M100 156v64c0 74-74 70-74 14 0-44 34-34 34 0" fill="none" stroke="var(--a)" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M100 206c0 40 14 50 42 58" fill="none" stroke="var(--a)" strokeWidth="17" strokeLinecap="round" />
      <circle cx="58" cy="17" r="12" fill="var(--d)" /><circle cx="142" cy="17" r="12" fill="var(--d)" />
      <circle cx="146" cy="296" r="46" fill="var(--c)" /><circle cx="146" cy="296" r="31" fill="var(--b)" /><circle cx="146" cy="296" r="13" fill="var(--c)" />
    </>
  ),
  tape: (
    <>
      <g className="tape-out"><path d="M136 120h44v226h-44z" fill="var(--c)" /><path d="M136 150h22M136 172h14M136 194h22M136 216h14M136 238h22M136 260h14M136 282h22M136 304h14" stroke="var(--d)" strokeWidth="5" /><path d="M132 340h52v14h-52z" fill="var(--b)" /></g>
      <rect x="14" y="20" width="166" height="152" rx="46" fill="var(--a)" /><circle cx="92" cy="96" r="50" fill="var(--b)" /><circle cx="92" cy="96" r="17" fill="var(--a)" />
    </>
  ),
  roller: (
    <>
      <path d="M150 62h26q12 0 12 12v44q0 12-12 12h-64q-12 0-12 12v58" fill="none" stroke="var(--c)" strokeWidth="12" strokeLinejoin="round" />
      <rect x="10" y="26" width="146" height="74" rx="16" fill="var(--b)" /><rect x="10" y="26" width="24" height="74" rx="12" fill="var(--a)" />
      <path d="M84 196h32l6 128q0 22-22 22t-22-22z" fill="var(--a)" />
    </>
  ),
  spanner: (
    <path d="M70 16a62 62 0 0 0-30 100q14 16 34 23v104q-34 14-34 52a60 60 0 0 0 26 48l0-52 34-18 34 18v52a60 60 0 0 0 26-48q0-38-34-52V139q20-7 34-23A62 62 0 0 0 130 16v56l-30 20-30-20z" fill="var(--c)" />
  ),
  camera: (
    <>
      <path d="M40 40Q40 4 100 4t60 36v66h-14V42q0-22-46-22T54 42v64H40z" fill="var(--a)" />
      <path d="M66 112h68l12 24H54z" fill="var(--c)" /><rect x="4" y="130" width="192" height="140" rx="26" fill="var(--c)" /><path d="M4 176h192v48H4z" fill="var(--b)" />
      <circle cx="100" cy="200" r="58" fill="var(--a)" /><circle cx="100" cy="200" r="36" fill="var(--d)" /><circle cx="114" cy="186" r="10" fill="var(--c)" /><circle cx="172" cy="152" r="8" fill="var(--d)" />
    </>
  ),
  drill: (
    <>
      <path d="M150 74h34v14h-34zM184 78h14v6h-14z" fill="var(--c)" /><path d="M118 52h20l14 14v30l-14 14h-20z" fill="var(--c2)" />
      <path d="M22 36h84q16 0 16 16v58q0 16-16 16H88l16 96H46L34 126H22Q4 126 4 108V54q0-18 18-18z" fill="var(--b)" /><path d="M34 214h84q12 0 12 12v34q0 12-12 12H34q-12 0-12-12v-34q0-12 12-12z" fill="var(--a)" /><path d="M94 132h18l6 34h-18z" fill="var(--a)" />
    </>
  ),
  comb: <path d="M54 10h46q14 0 14 14v312q0 14-14 14H54q-14 0-14-14V24q0-14 14-14zM114 44h52v14h-52zM114 74h52v14h-52zM114 104h52v14h-52zM114 134h52v14h-52zM114 164h52v14h-52zM114 194h52v14h-52zM114 224h52v14h-52zM114 254h52v14h-52zM114 284h52v14h-52zM114 314h52v14h-52z" fill="var(--b)" />,
};
export type ToolName = keyof typeof tools;
export const toolNames = Object.keys(tools) as ToolName[];

export function Tool({ name }: { name: ToolName }) {
  return <svg className={`tool ${name}`} viewBox="0 0 200 360" aria-hidden="true">{tools[name]}</svg>;
}

/** A service van. Its wheels follow --turn. */
export function Van() {
  return (
    <svg className="van-art" viewBox="0 0 900 386" aria-hidden="true">
      <path d="M44 20h584q42 0 64 36l58 96 84 24q46 14 46 60v62q0 22-22 22H42q-22 0-22-22V44q0-24 24-24z" fill="var(--van, #fff)" />
      <path d="M20 256h860v42q0 22-22 22H42q-22 0-22-22z" fill="var(--stripe)" />
      <path d="M648 56q12 2 20 14l48 82h-80q-10 0-10-10V56z" fill="var(--glass-c)" /><path d="M610 36v220" stroke="var(--seam)" strokeWidth="4" />
      <rect x="640" y="178" width="38" height="9" rx="4.5" fill="var(--seam)" /><path d="M842 186q34 12 38 44h-26q-12 0-12-12z" fill="var(--lamp, #ffe08a)" />
      {[190, 734].map((x) => (
        <g key={x}><circle cx={x} cy="314" r="66" fill="#0c1a3d" />
          <g className="wheel" style={{ transformOrigin: `${x}px 314px` }}><circle cx={x} cy="314" r="36" fill="#dbe4f7" /><path d={`M${x - 36} 314h72M${x} 278v72`} stroke="#0c1a3d" strokeWidth="9" /><circle cx={x} cy="314" r="10" fill="#0c1a3d" /></g></g>
      ))}
    </svg>
  );
}
