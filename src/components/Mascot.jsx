// Original geometric characters. No franchise characters or external image requests.
export default function Mascot({ kind = 'book', className = '' }) {
  const face = <g fill="#34352b"><ellipse cx="85" cy="88" rx="4" ry="6"/><ellipse cx="116" cy="88" rx="4" ry="6"/><path d="M90 104 Q101 118 112 104" fill="none" stroke="#34352b" strokeWidth="4" strokeLinecap="round"/></g>;
  return <svg className={`mascot ${className}`} viewBox="0 0 200 170" aria-hidden="true">
    <g stroke="#382e25" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M75 135l-10 16m60-16 10 16"/>
      {kind === 'paw' && <path className="paw-tail" d="M137 127q40 0 37-33 21 40-30 49" fill="#d6ad71"/>}
      {kind === 'book' && <><path d="M28 42q35-15 72 5 37-20 72-5l-8 91q-32-8-64 9-32-17-64-9z" fill="#c98e4c"/><path d="M36 33q34-5 64 17 30-22 64-17l-7 87q-32-5-57 13-25-18-57-13z" fill="#f2d691"/><path d="M100 50v78" fill="none"/></>}
      {kind === 'bot' && <><path d="M100 35V19"/><circle cx="100" cy="15" r="6" fill="#d8b568"/><rect x="47" y="37" width="106" height="99" rx="24" fill="#a1c5ad"/><rect x="61" y="57" width="78" height="58" rx="16" fill="#e8ecd4"/><path d="M47 76H32v30h15m106-30h15v30h-15" fill="#a1c5ad"/></>}
      {kind === 'retro' && <><path d="M81 38 64 18m55 20 17-20"/><rect x="35" y="38" width="130" height="99" rx="20" fill="#dc9e76"/><rect x="48" y="51" width="97" height="71" rx="19" fill="#f5da9f"/><circle cx="154" cy="65" r="4" fill="#594130"/></>}
      {kind === 'gear' && <><path d="m90 30 20 0 6 15 15 4 14-6 12 16-9 13 1 17 12 10-8 18-16-2-12 11-2 16H99l-6-13-16-5-14 7-13-16 9-14-2-15-12-10 8-19 16 1 12-9z" fill="#c2b4d8"/><circle cx="101" cy="87" r="36" fill="#f0dfbb"/></>}
      {kind === 'snack' && <><path d="M43 63q-2-37 28-29 8-25 31-7 27-18 36 7 29-1 22 29z" fill="#f7e6be"/><path d="m48 64 12 70h79l13-70z" fill="#e4a16b"/><path d="m67 77 6 43m58-43-6 43" stroke="#bf7b4e"/></>}
      {kind === 'paw' && <><path d="M57 51Q14 38 36 109l27-13m80-45q43-13 21 58l-27-13" fill="#a87c4b"/><path d="M53 72q0-41 47-41t47 41v25q0 41-47 41T53 97z" fill="#d6ad71"/><ellipse cx="100" cy="110" rx="29" ry="22" fill="#f2dfb6"/><path d="m91 102 9 8 9-8z" fill="#34352b"/></>}
      {face}
    </g>
    <g stroke="#e6be76" strokeWidth="3" strokeLinecap="round"><path d="m167 27 6-11m3 28 13-3M25 28l-6-9"/></g>
  </svg>;
}
