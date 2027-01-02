import { Link } from 'react-router-dom'
import { useKeluarga } from '../lib/keluargaStore.js'
import './Beranda.css'

const ikon = {
  meal: <><path d="M5 3v6a3 3 0 0 0 6 0V3M8 3v18M17 3c-3 3-3 7-3 10h3v8M17 3v10"/></>,
  scan: <><path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="14" r="3.5"/></>,
  book: <><path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1z"/><path d="M12 6v14"/></>,
  chart: <><path d="M4 4v16h16M7 15l4-5 3 3 6-7"/></>,
  water: <path d="M12 3s-7 8-7 13a7 7 0 0 0 14 0c0-5-7-13-7-13z"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  wallet: <><path d="M4 7l13-3v4M4 8h16v12H4zM20 12h-5v4h5"/></>,
  save: <><path d="M5 10c0-4 4-6 8-6 5 0 8 3 8 8v3h-3l-2 5h-3v-3H9l-2 3H4l1-6-3-2 3-2z"/><path d="M11 7h4M17 10h.01"/></>,
  home: <><path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/></>,
  bell: <><path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 20h4"/></>,
  arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>,
  people: <><circle cx="9" cy="8" r="3"/><path d="M3 19c0-4 2-6 6-6s6 2 6 6M16 5a3 3 0 0 1 0 6M17 13c3 0 4 2 4 5"/></>,
  calendar: <><rect x="4" y="6" width="16" height="15" rx="2"/><path d="M8 3v6M16 3v6M4 11h16"/></>,
}

function Icon({ name, size = 22 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ikon[name]}</svg>
}

const fitur = [
  ['Scan Piring', 'Kenali isi makanan', 'scan', '/scan', 'rose'],
  ['Menu Makan', 'Rencanakan menu harian', 'meal', '/menu-makan', 'peach'],
  ['Edukasi', 'Baca tips kesehatan', 'book', '/edukasi', 'leaf'],
  ['Riwayat', 'Lihat catatan keluarga', 'chart', '/riwayat', 'blue'],
  ['Pengingat Minum', 'Catat air dan atur jadwal', 'water', '/pengingat-minum', 'blue'],
  ['Tabungan & Keuangan', 'Catat pemasukan dan pengeluaran', 'save', '/tabungan', 'peach'],
  ['Pindah Data', 'Kelola perpindahan', 'home', '/pindah', 'peach'],
]

function PlateArt() {
  return (
    <svg className="dash-plate" viewBox="40 0 230 230" aria-hidden="true">
      <defs>
        <filter id="plate-shadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="7"/></filter>
        <clipPath id="plate-food"><circle cx="155" cy="110" r="75"/></clipPath>
      </defs>
      <ellipse cx="157" cy="198" rx="105" ry="17" fill="#163f35" opacity=".22" filter="url(#plate-shadow)"/>
      <g transform="rotate(-12 155 110)">
        <circle cx="155" cy="110" r="96" fill="#f2ebd9"/>
        <circle cx="155" cy="110" r="89" fill="#fff9eb" stroke="#dfd7c4" strokeWidth="2"/>
        <circle cx="155" cy="110" r="77" fill="#e4e8c9"/>
        <g clipPath="url(#plate-food)">
          <path d="M155 35v75l-63 43-21-48 20-54z" fill="#c6dca1"/>
          <path d="M155 35l75 12 9 61-84 2z" fill="#f1d6a0"/>
          <path d="M155 110l84-2-9 76-77 5-57-35z" fill="#f6e9c5"/>
          {[[111,72],[130,60],[103,96],[133,91],[114,119],[91,116]].map(([x,y],i) =>
            <g key={i} transform={`translate(${x} ${y}) rotate(${i*27})`}>
              <path d="M0 13V-2" stroke="#56834b" strokeWidth="4" strokeLinecap="round"/>
              <circle cx="-5" cy="-5" r="7" fill="#568f55"/><circle cx="5" cy="-6" r="8" fill="#669d59"/><circle cy="-12" r="7" fill="#79a966"/>
            </g>)}
          {[[144,48],[170,52],[192,61],[207,80],[177,83],[153,76]].map(([x,y],i) =>
            <g key={i} transform={`translate(${x} ${y}) rotate(${i*31})`}><ellipse rx="9" ry="5" fill="#e98b50"/><ellipse rx="5" ry="2" fill="#f7b66e"/></g>)}
          {[[158,138],[183,127],[203,139],[177,154],[145,159],[122,149],[197,163],[162,176]].map(([x,y],i) =>
            <g key={i} transform={`translate(${x} ${y}) rotate(${i*39})`}><ellipse rx="13" ry="8" fill="#d4a467"/><path d="M-7-2l13 4M-5-5l12 4" stroke="#a87845" strokeWidth="1.7" strokeLinecap="round"/></g>)}
          {[[96,135],[128,111],[138,101],[185,105]].map(([x,y],i) => <g key={i}><circle cx={x} cy={y} r="7" fill="#d96650"/><path d={`M${x-4} ${y-2}l8 4`} stroke="#f6ac80" strokeWidth="2"/></g>)}
        </g>
      </g>
    </svg>
  )
}

function tampilanAnggota(a) {
  if (a.peran === 'Anak') return { ikon: a.sex === 'girls' ? '👧' : a.sex === 'boys' ? '👦' : '🧒', warna: 'leaf' }
  if (a.peran === 'Ayah') return { ikon: '👨', warna: 'blue' }
  if (a.peran === 'Ibu' || a.peran === 'Ibu hamil') return { ikon: '👩', warna: 'rose' }
  return { ikon: '👤', warna: 'peach' }
}

export default function Beranda() {
  const anggota = useKeluarga()
  const ibu = anggota.find(a => a.peran === 'Ibu hamil') || anggota.find(a => a.peran === 'Ibu')
  return (
    <div className="dash">
      <header className="dash-header">
        <div><p className="dash-eyebrow">JAGA KITA / BERANDA</p><h1>Beranda</h1></div>
        <Link to="/notifikasi" className="dash-notif" aria-label="Notifikasi"><Icon name="bell"/><span /></Link>
      </header>
      <section className="dash-hero">
        <div className="dash-hero-copy">
          <h2>Halo, {ibu?.nama || 'keluarga'}!</h2>
          <p>Yuk, pantau kesehatan keluarga dan catat kebiasaan sehat setiap hari.</p>
          <Link to="/scan" className="dash-cta"><Icon name="scan" size={19}/> Scan piring <Icon name="arrow" size={17}/></Link>
        </div>
        <PlateArt />
      </section>
      <section className="dash-section">
        <div className="dash-section-head"><div><p className="dash-eyebrow">LAYANAN</p><h2>Akses cepat</h2></div></div>
        <div className="dash-features">
          {fitur.map(([nama, deskripsi, icon, link, warna]) => (
            <Link to={link} className="dash-feature" key={link}>
              <span className={`dash-icon ${warna}`}><Icon name={icon}/></span>
              <span className="dash-feature-text"><strong>{nama}</strong><small>{deskripsi}</small></span>
            </Link>
          ))}
        </div>
      </section>
      <div className="dash-panels">
        <section className="dash-panel">
          <div className="dash-panel-head"><span className="dash-icon leaf"><Icon name="people"/></span><h2>Anggota keluarga</h2></div>
          <div className="dash-people">
            {anggota.map(a => {
              const { ikon, warna } = tampilanAnggota(a)
              return <Link to={`/anggota/${a.id}`} key={a.id}><span className={`dash-avatar ${warna}`} aria-hidden="true">{ikon}</span><span>{a.nama}</span><small>{a.peran}</small></Link>
            })}
            {!anggota.length && <p>Belum ada anggota keluarga yang dicatat.</p>}
            <Link to="/anggota/tambah"><span className="dash-avatar blue" aria-hidden="true">+</span><span>Tambah anggota</span></Link>
          </div>
        </section>
        <section className="dash-panel">
          <div className="dash-panel-head"><span className="dash-icon peach"><Icon name="calendar"/></span><h2>Pengukuran terakhir</h2></div>
          {!anggota.length && <p>Belum ada pengukuran keluarga.</p>}
          {anggota.map(a => {
            const u = [...(a.ukuran || [])].sort((x, y) => y.tanggal.localeCompare(x.tanggal))[0]
            return u && <Link to={`/anggota/${a.id}`} className="dash-event" key={a.id}><span/><div><strong>{a.nama} · {a.peran}</strong><small>Berat {u.berat} kg · Tinggi {u.tinggi} cm</small><small>Terakhir diperiksa {u.tanggal}</small></div></Link>
          })}
        </section>
      </div>
    </div>
  )
}
