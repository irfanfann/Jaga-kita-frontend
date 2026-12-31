import { NavLink, Outlet, useLocation } from 'react-router-dom'
import logoJagaKita from '../assets/jaga-kita.svg'
import './NavigationGlass.css'

// Ikon garis sederhana (sama dengan yang dipakai di Figma). Warna mengikuti `currentColor`.
const jalur = {
  beranda: <path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10" />,
  scan: (
    <>
      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  edukasi: <path d="M12 6c-2-2-6-2-9-1v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zM12 6v14" />,
  riwayat: <path d="M4 4v16h16M7 15l4-5 3 3 5-6" />,
  air: <path d="M12 3s7 7.5 7 12a7 7 0 01-14 0c0-4.5 7-12 7-12z" />,
  tabungan: <path d="M3 7h16v13H3zM3 7l12-3v3M15 13h6" />,
  profil: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.5-6 8-6s8 2 8 6" />
    </>
  ),
}

function Ikon({ nama }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {jalur[nama]}
    </svg>
  )
}

// Menu bawah (mobile): 5 item. Menu samping (desktop): 7 item.
const menuMobile = [
  { ke: '/beranda', label: 'Beranda', ikon: 'beranda' },
  { ke: '/scan', label: 'Scan', ikon: 'scan' },
  { ke: '/edukasi', label: 'Edukasi', ikon: 'edukasi' },
  { ke: '/riwayat', label: 'Riwayat', ikon: 'riwayat' },
  { ke: '/profil', label: 'Profil', ikon: 'profil' },
]

const menuDesktop = [
  { ke: '/beranda', label: 'Beranda', ikon: 'beranda' },
  { ke: '/scan', label: 'Scan Piring', ikon: 'scan' },
  { ke: '/edukasi', label: 'Edukasi', ikon: 'edukasi' },
  { ke: '/riwayat', label: 'Riwayat', ikon: 'riwayat' },
  { ke: '/pengingat-minum', label: 'Pengingat Minum', ikon: 'air' },
  { ke: '/tabungan', label: 'Tabungan & Keuangan', ikon: 'tabungan' },
  { ke: '/profil', label: 'Profil', ikon: 'profil' },
]

function menuAktif(menu, pathname) {
  return menu.findIndex(({ ke }) => ke === '/' ? pathname === '/' : pathname === ke || pathname.startsWith(`${ke}/`))
}

function Sidebar() {
  const { pathname } = useLocation()
  const aktif = menuAktif(menuDesktop, pathname)
  return (
    <aside className="glass-sidebar hidden lg:flex flex-col w-60 shrink-0 min-h-screen sticky top-0 px-5 py-8 gap-6">
      <div className="flex justify-center px-2">
        <img src={logoJagaKita} alt="Jaga Kita" className="block w-28 h-auto" />
      </div>
      <nav className="glass-menu" aria-label="Navigasi utama" style={{ '--active-index': Math.max(aktif, 0) }}>
        <span className="glass-indicator" data-visible={aktif >= 0} aria-hidden="true" />
        {menuDesktop.map((m) => (
          <NavLink
            key={m.ke}
            to={m.ke}
            end={m.ke === '/'}
            className={({ isActive }) => `glass-link glass-desktop-link ${isActive ? 'is-active' : ''}`}
          >
            <Ikon nama={m.ikon} />
            {m.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

function BottomNav() {
  const { pathname } = useLocation()
  const aktif = menuAktif(menuMobile, pathname)
  return (
    <nav className="glass-bottom-nav lg:hidden" aria-label="Navigasi bawah">
      <div className="glass-mobile-links" style={{ '--active-index': Math.max(aktif, 0) }}>
      <span className="glass-indicator" data-visible={aktif >= 0} aria-hidden="true" />
      {menuMobile.map((m) => (
        <NavLink
          key={m.ke}
          to={m.ke}
          end={m.ke === '/'}
          className={({ isActive }) => `glass-link glass-mobile-link ${isActive ? 'is-active' : ''}`}
        >
          <Ikon nama={m.ikon} />
          {m.label}
        </NavLink>
      ))}
      </div>
    </nav>
  )
}

export default function Layout() {
  return (
    <div className="lg:flex min-h-screen">
      <Sidebar />
      <main className="flex-1 min-w-0 pb-[calc(112px+env(safe-area-inset-bottom))] lg:pb-12 lg:px-12 lg:pt-12">
        <div className="max-w-[1100px] mx-auto md:mx-0">
          <Outlet />
        </div>
      </main>
      <BottomNav />
    </div>
  )
}
