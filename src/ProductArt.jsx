import React from 'react';

// Local SVG illustrations keep the shop usable without image downloads.
export default function ProductArt({ product, large = false }) {
  const common = { fill: 'none', stroke: '#253b4c', strokeWidth: 7, strokeLinecap: 'round', strokeLinejoin: 'round' };
  return <svg viewBox="0 0 240 190" role="img" aria-label={product.name} className={large ? 'product-art large' : 'product-art'}>
    <ellipse cx="120" cy="162" rx="65" ry="9" fill="#172b3c" opacity=".08" />
    <g {...common}>
      {product.kind === 'headphones' && <><path d="M61 116V89a59 59 0 0 1 118 0v27" strokeWidth="15" /><rect x="48" y="91" width="36" height="64" rx="15" fill="#637b94" /><rect x="156" y="91" width="36" height="64" rx="15" fill="#637b94" /><path d="M69 61q50-53 102 0" stroke="#9badbf" strokeWidth="9" /></>}
      {product.kind === 'backpack' && <><path d="M101 48V35q19-16 38 0v13" /><rect x="69" y="45" width="102" height="116" rx="24" fill="#b79675" /><path d="M73 80q45-16 94 0" /><rect x="84" y="100" width="72" height="42" rx="10" fill="#ccb49a" /><path d="M89 112h61" strokeWidth="4" /></>}
      {product.kind === 'keyboard' && <><rect x="32" y="67" width="176" height="81" rx="12" fill="#f6f4fb" transform="rotate(-9 120 110)" />{[0,1,2].map(r => <g key={r}>{[0,1,2,3,4,5,6,7].map(c => <rect key={c} x={48+c*18} y={81+r*17} width="10" height="9" rx="2" fill="#8c83a6" stroke="none" transform="rotate(-9 120 110)" />)}</g>)}<path d="M91 140h62" strokeWidth="5" /></>}
      {product.kind === 'lamp' && <><path d="M114 158V106l38-38" strokeWidth="9" /><path d="M143 37q49-8 54 38l-68-5z" fill="#8b9b69" /><ellipse cx="117" cy="158" rx="44" ry="9" fill="#8b9b69" /><circle cx="116" cy="106" r="8" fill="#fafaf5" /></>}
      {product.kind === 'sneakers' && <><path d="M41 122l25-46 35 12 21 30 57 10q24 8 24 23H40z" fill="#f7f3ed" /><path d="M41 151h162M87 100l25-3M96 112l26-4M108 124l25-4" strokeWidth="5" /><path d="M49 123h32l-12-37" fill="#d18c64" /></>}
      {product.kind === 'mug' && <><path d="M162 68h12q40 0 31 35-8 24-43 15" strokeWidth="11" /><path d="M64 60h102v68q0 29-51 29t-51-29z" fill="#72a494" /><ellipse cx="115" cy="60" rx="51" ry="13" fill="#c4ddd4" /><path d="M98 35q-12-14 1-27M124 35q-12-14 1-27" stroke="#95b6aa" strokeWidth="5" /></>}
      {product.kind === 'mouse' && <><path d="M74 103q0-63 46-63t46 63v18q0 39-46 39t-46-39z" fill="#a1afc1" /><path d="M120 44v50M78 93h85" strokeWidth="4" /><rect x="114" y="58" width="12" height="24" rx="6" fill="#31465b" stroke="none" /></>}
      {product.kind === 'speaker' && <><rect x="63" y="41" width="114" height="120" rx="24" fill="#b47d6d" /><circle cx="120" cy="107" r="33" fill="#7a5146" /><circle cx="120" cy="107" r="19" fill="#c79585" /><path d="M99 61h42" strokeWidth="5" /></>}
      {product.kind === 'bottle' && <><rect x="102" y="22" width="36" height="21" rx="5" fill="#527b79" /><path d="M101 43h38v14q21 12 21 32v57q0 17-40 17t-40-17V89q0-20 21-32z" fill="#82b7b1" /><path d="M89 102h62M109 69v48" stroke="#bfe0db" strokeWidth="5" /></>}
      {product.kind === 'monitor' && <><rect x="31" y="35" width="178" height="104" rx="8" fill="#32465e" /><rect x="42" y="46" width="156" height="79" rx="2" fill="#b2d9df" stroke="none" /><path d="M120 140v21M88 163h64" strokeWidth="9" /><path d="M46 120l47-43 35 28 35-40 32 55" stroke="#7cb1bd" strokeWidth="4" /></>}
    </g>
  </svg>;
}
