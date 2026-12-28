export function AuthArt({ jenis }) {
  if (jenis === 'anak' || jenis === 'ibu') return (
    <svg viewBox="0 0 70 76" aria-hidden="true">
      <path d="M12 37C6 8 23 3 35 4c18-1 30 11 25 35l4 16H7z" fill="#87513e"/>
      <path d="M5 74c2-20 13-30 30-30s29 10 31 30z" fill={jenis === 'anak' ? '#e792ba' : '#dc799d'}/>
      <path d="M28 42h14v12q-7 9-14 0z" fill="#e9a283"/>
      <ellipse cx="35" cy="28" rx="21" ry="23" fill="#f4b99b"/>
      <path d="M14 27C10 6 29 0 39 5c16-1 23 14 17 24-4-11-13-14-19-19-4 7-13 13-23 17z" fill="#87513e"/>
      <circle cx="27" cy="29" r="2" fill="#694439"/><circle cx="43" cy="29" r="2" fill="#694439"/>
      <path d="M30 38q5 5 10 0" fill="none" stroke="#b86e63" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
  if (jenis === 'keluarga') return (
    <svg viewBox="0 0 240 150" aria-hidden="true">
      {[[65,48,'#9c523d','#f3bd74'],[172,48,'#704338','#8ecac4'],[119,82,'#985742','#e59ac5']].map(([x,y,hair,shirt]) =>
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M-36 65c1-30 15-41 36-41s35 11 36 41z" fill={shirt}/>
          <circle cy="-1" r="27" fill="#f4b69a"/>
          <path d="M-27 1c-6-35 42-43 54-12l2 16-9-13c-9-2-16-8-20-15-7 12-16 19-27 24z" fill={hair}/>
          <circle cx="-10" cy="2" r="2" fill="#694439"/><circle cx="10" cy="2" r="2" fill="#694439"/>
          <path d="M-8 12q8 8 16 0" fill="none" stroke="#c67770" strokeWidth="2" strokeLinecap="round"/>
        </g>)}
    </svg>
  )
  if (jenis === 'rumah') return (
    <svg viewBox="0 0 320 230" aria-hidden="true">
      <defs>
        <pattern id="roof-tiles" width="25" height="17" patternUnits="userSpaceOnUse">
          <rect width="25" height="17" fill="#7fa1dd"/>
          <path d="M0 1q6 15 12.5 0 6 15 12.5 0" fill="none" stroke="#6187c9" strokeWidth="2"/>
        </pattern>
      </defs>
      <ellipse cx="160" cy="196" rx="150" ry="23" fill="#d9d9d9"/>
      <path d="M78 113h164v88H78z" fill="#f2b4d2"/>
      <path d="M78 113h164v10H78z" fill="#de89b4"/>
      <path d="M211 50h12v39h-12z" fill="#dc89bf"/>
      <path d="M66 114l34-56h120l34 56z" fill="url(#roof-tiles)" stroke="#7196d4" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M140 201v-31a20 20 0 0 1 40 0v31z" fill="#c96579"/>
      <path d="M150 157v44m10-48v48m10-44v44" stroke="#ad5268" strokeWidth="2"/>
      <circle cx="171" cy="180" r="2.5" fill="#fff2dd"/>
      {[95, 194].map(x => <g key={x}>
        <path d={`M${x} 157v-16a11 11 0 0 1 22 0v16z`} fill="#fff4f7" stroke="#dc89b2" strokeWidth="2"/>
        <path d={`M${x+11} 131v26m-11-14h22`} stroke="#e59bbf" strokeWidth="2"/>
      </g>)}
      <path d="M82 172h13m-8 8h13m121-13h15m-23 10h14" stroke="#df91b8" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  )
  return (
    <svg viewBox="0 0 340 245" aria-hidden="true">
      <path d="M8 220h320" stroke="#30456d" strokeWidth="5" strokeLinecap="round"/>
      <path d="M162 43h143v174H162z" rx="5" fill="#a8bce5"/>
      <path d="M174 55h119v150H174z" fill="#fff"/>
      <path d="M205 35h56v24h-56z" fill="#eb8274"/>
      <path d="M222 29h22v13h-22z" rx="4" fill="#eb8274"/>
      {[82,106,130,154,178].map((y,i) => <g key={y}>
        <path d={`M187 ${y-5}l4 6 8-10`} fill="none" stroke="#dc89bf" strokeWidth="3"/>
        <path d={`M210 ${y-5}h66m-66 7h${i%2 ? 47 : 57}`} stroke="#7fa1dd" strokeWidth="3"/>
      </g>)}
      <path d="M29 218l14-132 9 1-14 132z" fill="#edb65a"/>
      <path d="M43 86l6-14 3 15z" fill="#e5787a"/>
      <path d="M74 140l-8 75h13l13-63 9 63h14l-7-81z" fill="#365589"/>
      <path d="M66 215h16v5H62zM101 215h17l6 5h-23z" fill="#253b60"/>
      <path d="M75 80l-15 13-11 39 9 3 16-31 2 40 35-3-3-48-15-13z" fill="#7fa1dd"/>
      <path d="M104 91l21 13 18-22 7 5-20 30-25-12z" fill="#7fa1dd"/>
      <path d="M143 82l3-10 5-4 3 3-3 16zM49 132l-3 11 7 2 5-10z" fill="#efb29b"/>
      <circle cx="85" cy="68" r="13" fill="#efb29b"/>
      <path d="M72 68c-4-17 19-23 26-9l-7 3-13-2z" fill="#30456d"/>
    </svg>
  )
}
