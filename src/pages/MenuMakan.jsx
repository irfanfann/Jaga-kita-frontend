import { useEffect, useRef, useState } from 'react'
import { Button, Card, Field, JudulHalaman } from '../components/ui.jsx'
import { useKeluarga } from '../lib/keluargaStore.js'
import { tanggalLokal, useSesi } from '../lib/useSesi.js'
import { pasarTerdekat } from '../lib/pasarTerdekat.js'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const rupiah = n => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n)
const sexAwal = a => a.sex || (a.peran === 'Ayah' ? 'boys' : ['Ibu', 'Ibu hamil'].includes(a.peran) ? 'girls' : '')

function CatatanHarian() {
  const [tanggal, setTanggal] = useState(tanggalLokal)
  const [daftar, setDaftar] = useSesi('jagakita.menu-makan.v1', {})
  const [pesan, setPesan] = useState('')
  const waktu = [['sarapan','Sarapan'],['siang','Makan siang'],['malam','Makan malam'],['selingan','Selingan']]
  return <Card judul="Catatan menu harian" className="grid gap-3">
    <Field label="Tanggal" type="date" value={tanggal} onChange={e => { if (e.target.value) setTanggal(e.target.value); setPesan('') }}/>
    {waktu.map(([id,label]) => <Field key={id} label={label} value={daftar[tanggal]?.[id] || ''}
      onChange={e => {
        const nilai = e.target.value
        setDaftar(d => ({ ...d, [tanggal]: { ...d[tanggal], [id]: nilai } }))
        setPesan('Catatan diperbarui selama sesi tab ini.')
      }}/>)}
    {pesan && <p role="status" className="text-xs">{pesan}</p>}
  </Card>
}

export default function MenuMakan() {
  const keluarga = useKeluarga()
  const [pengaturan, setPengaturan] = useSesi('jagakita.menu-api.v1', {
    anggaran: '100000', makan: '3', pilihan: {}, detail: {}, harga: {}, hindari: [],
  })
  const [katalog, setKatalog] = useState(null)
  const [hasil, setHasil] = useState(null)
  const [error, setError] = useState('')
  const [memuat, setMemuat] = useState(false)
  const [variasi, setVariasi] = useState(0)
  const [daftarPasar, setDaftarPasar] = useState([])
  const [pesanLokasi, setPesanLokasi] = useState('')
  const [mencariLokasi, setMencariLokasi] = useState(false)
  const cache = useRef(new Map())
  const tanggal = tanggalLokal()

  useEffect(() => {
    const controller = new AbortController()
    fetch(API + '/api/menu/katalog', { signal: controller.signal })
      .then(async r => { if (!r.ok) throw new Error('Katalog gagal dimuat.'); return r.json() })
      .then(d => setKatalog(d.bahan))
      .catch(e => { if (e.name !== 'AbortError') setError('Backend menu belum terhubung. Jalankan backend pada alamat API yang digunakan.') })
    return () => controller.abort()
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    fetch(API + '/api/menu/pasar', { signal: controller.signal })
      .then(async r => { if (!r.ok) throw new Error(); return r.json() })
      .then(d => setDaftarPasar(d.pasar || []))
      .catch(e => { if (e.name !== 'AbortError') setPesanLokasi('Daftar pasar belum dapat dimuat. Harga tetap bisa diisi manual.') })
    return () => controller.abort()
  }, [])

  const pasarAktif = daftarPasar.find(p => p.id === pengaturan.pasarId)
  const provinsi = [...new Set(daftarPasar.map(p => p.provinsi).filter(Boolean))].sort()
  function pilihPasar(id, wilayah) {
    const baru = daftarPasar.find(p => p.id === id)
    setPengaturan(p => {
      const lama = daftarPasar.find(x => x.id === p.pasarId)
      const harga = { ...p.harga }
      for (const [b, info] of Object.entries(lama?.harga || {})) {
        if (Number(harga[b]) === info.rupiah) delete harga[b]
      }
      for (const [b, info] of Object.entries(baru?.harga || {})) harga[b] = info.rupiah
      return { ...p, pasarId: baru?.id || '', provinsi: baru?.provinsi || wilayah || '', harga }
    })
  }
  function gunakanLokasi() {
    if (!navigator.geolocation) {
      setPesanLokasi('Browser ini tidak mendukung lokasi. Pilih pasar secara manual.')
      return
    }
    setMencariLokasi(true)
    setPesanLokasi('Meminta lokasi dari browser…')
    navigator.geolocation.getCurrentPosition(pos => {
      setMencariLokasi(false)
      const hasil = pasarTerdekat(daftarPasar, pos.coords.latitude, pos.coords.longitude)
      if (!hasil || hasil.km > 75) {
        setPesanLokasi('Belum ada pasar WFP dalam jarak 75 km. Pilih pasar secara manual.')
        return
      }
      pilihPasar(hasil.pasar.id, hasil.pasar.provinsi)
      setPesanLokasi('Pasar terdekat dipilih, sekitar ' + hasil.km.toFixed(1) + ' km. Periksa pilihan dan harga sebelum memakai menu.')
    }, err => {
      setMencariLokasi(false)
      setPesanLokasi(err.code === 1 ? 'Izin lokasi ditolak. Pilih pasar secara manual.' :
        'Lokasi belum diperoleh. Gunakan HTTPS atau localhost, lalu coba lagi atau pilih pasar manual.')
    }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 })
  }

  const ubah = (k,v) => setPengaturan(p => ({ ...p, [k]: v }))
  const detail = (id,k,v) => setPengaturan(p => ({ ...p, detail: { ...p.detail, [id]: { ...p.detail[id], [k]: v } } }))
  const anggota = keluarga.filter(a => pengaturan.pilihan[a.id] !== false).map(a => ({
    id: a.id, nama: a.nama, lahir: a.lahir, peran: a.peran,
    sex: pengaturan.detail[a.id]?.sex || sexAwal(a),
    mingguHamil: Number(pengaturan.detail[a.id]?.mingguHamil ?? a.mingguHamil),
  }))
  const harga = Object.fromEntries(Object.entries(katalog || {}).map(([id,b]) => [id, Number(pengaturan.harga[id] ?? b.harga)]))
  const anggaran = Number(pengaturan.anggaran), makan = Number(pengaturan.makan)
  const valid = katalog && Number.isSafeInteger(anggaran) && anggaran > 0 && Number.isInteger(makan) && makan >= 1 && makan <= 5 && anggota.length > 0
  const gaya = pengaturan.gaya || 'beragam'
  const payload = valid ? JSON.stringify({ anggaran, makan, anggota, tanggal, harga, hindari: pengaturan.hindari, gaya, variasi }) : ''

  useEffect(() => {
    setHasil(null)
    if (!payload) { setMemuat(false); return }
    if (cache.current.has(payload)) {
      setHasil(cache.current.get(payload))
      setError('')
      setMemuat(false)
      return
    }
    const controller = new AbortController()
    setMemuat(true)
    setError('')
    const timer = setTimeout(() => {
      fetch(API + '/api/menu/rekomendasi', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: payload, signal: controller.signal,
      }).then(async r => {
        const data = await r.json()
        if (!r.ok) throw new Error(data.message || 'Rekomendasi gagal dimuat.')
        return data
      }).then(data => {
        if (controller.signal.aborted) return
        cache.current.set(payload, data)
        if (cache.current.size > 12) cache.current.delete(cache.current.keys().next().value)
        setHasil(data)
      }).catch(e => {
        if (e.name !== 'AbortError') setError(e.message || 'Backend tidak dapat dihubungi.')
      }).finally(() => { if (!controller.signal.aborted) setMemuat(false) })
    }, 900)
    return () => { clearTimeout(timer); controller.abort() }
  }, [payload])

  return <>
    <JudulHalaman judul="Menu Makan" />
    <div className="px-6 md:px-0 grid gap-4">
      <Card judul="Atur rencana makan" className="grid gap-4">
        <p className="text-sm text-teks-redup">Rekomendasi otomatis untuk satu hari berdasarkan anggota yang dipilih.</p>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Anggaran per hari (Rp)" type="number" min="1" step="1" value={pengaturan.anggaran} onChange={e => ubah('anggaran', e.target.value)} />
          <Field label="Jumlah waktu makan per hari (1–5)" type="number" min="1" max="5" step="1" value={pengaturan.makan} onChange={e => ubah('makan', e.target.value)} />
        </div>
        <label className="text-sm">Prioritas rekomendasi
          <select className="block w-full rounded-isian bg-isian px-4 py-3 mt-1" value={gaya} onChange={e => ubah('gaya',e.target.value)}>
            <option value="beragam">Variasi menu dan mineral</option>
            <option value="hemat">Hemat belanja</option>
          </select>
        </label>
        <p className="text-xs text-teks-redup">Anggaran adalah batas belanja. Pilihan hemat membatasi tambahan biaya dari keranjang termurah. Saran memakai katalog lokal tanpa model generatif.</p>
        <fieldset className="grid gap-3 rounded-xl border border-black/10 p-3">
          <legend className="font-semibold">Wilayah dan harga pasar</legend>
          <button type="button" disabled={!daftarPasar.length || mencariLokasi}
            className="rounded-full border border-black/15 px-4 py-2 text-sm font-semibold disabled:opacity-50"
            onClick={gunakanLokasi}>{mencariLokasi ? 'Mencari lokasi…' : 'Gunakan lokasi GPS'}</button>
          <label className="text-sm">Provinsi
            <select className="block w-full rounded-isian bg-isian px-4 py-3 mt-1" value={pengaturan.provinsi || ''}
              onChange={e => { pilihPasar('',e.target.value); setPesanLokasi('') }}>
              <option value="">Pilih provinsi</option>
              {provinsi.map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </label>
          <label className="text-sm">Pasar
            <select className="block w-full rounded-isian bg-isian px-4 py-3 mt-1" value={pasarAktif?.id || ''}
              onChange={e => { pilihPasar(e.target.value,pengaturan.provinsi); setPesanLokasi('') }}>
              <option value="">Pilih pasar</option>
              {daftarPasar.filter(p => p.provinsi === pengaturan.provinsi).map(p =>
                <option key={p.id} value={p.id}>{p.nama} · {p.kabupaten}</option>)}
            </select>
          </label>
          {pesanLokasi && <p role="status" className="text-sm">{pesanLokasi}</p>}
          <p className="text-xs text-teks-redup">GPS memilih pasar terdekat dari koordinat dataset. Lokasi perangkat dicocokkan di browser dan tidak dikirim ke backend. Harga WFP adalah catatan historis per kg, bukan harga langsung. Bahan tanpa data WFP tetap memakai harga contoh atau harga yang kamu isi.</p>
        </fieldset>
        <fieldset className="grid gap-3">
          <legend className="font-semibold">Anggota keluarga</legend>
          {!keluarga.length && <p className="text-sm">Isi data anggota keluarga terlebih dahulu di Profil.</p>}
          {keluarga.map(a => <div key={a.id} className="rounded-xl border border-black/10 p-3 grid gap-2">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={pengaturan.pilihan[a.id] !== false}
                onChange={e => ubah('pilihan', { ...pengaturan.pilihan, [a.id]: e.target.checked })}/>
              <span className="font-medium">{a.nama} · {a.peran}</span>
            </label>
            {pengaturan.pilihan[a.id] !== false && <>
              <label className="text-sm">Jenis kelamin untuk acuan AKG
                <select className="block w-full rounded-isian bg-isian px-4 py-3 mt-1" value={pengaturan.detail[a.id]?.sex || sexAwal(a)}
                  onChange={e => detail(a.id,'sex',e.target.value)}>
                  <option value="">Pilih</option><option value="boys">Laki-laki</option><option value="girls">Perempuan</option>
                </select>
              </label>
              {a.peran === 'Ibu hamil' && <Field label="Usia kehamilan saat ini (minggu)" type="number" min="1" max="40"
                value={pengaturan.detail[a.id]?.mingguHamil ?? a.mingguHamil ?? ''} onChange={e => detail(a.id,'mingguHamil',e.target.value)} />}
            </>}
          </div>)}
          <p className="text-xs text-teks-redup">Anak di bawah 2 tahun memerlukan rencana pemberian makan khusus. Hapus centangnya untuk merencanakan anggota lain.</p>
        </fieldset>
        {katalog && <details className="rounded-xl border border-black/10 p-3">
          <summary className="cursor-pointer font-semibold">Harga bahan dan bahan yang dihindari</summary>
          <p className="text-xs text-teks-redup my-3">Harga awal adalah contoh per kg bahan yang dibeli. Centang bahan yang tidak boleh digunakan.</p>
          <div className="grid gap-3">
            {Object.entries(katalog).map(([id,b]) => <div key={id} className="grid gap-2 sm:grid-cols-2 sm:items-center">
              <div><label className="flex items-center gap-2"><input type="checkbox" checked={pengaturan.hindari.includes(id)}
                onChange={e => ubah('hindari', e.target.checked ? [...pengaturan.hindari,id] : pengaturan.hindari.filter(x => x !== id))}/>{b.nama} · hindari</label>
                {pasarAktif?.harga[id] && <p className="text-xs text-teks-redup">WFP {rupiah(pasarAktif.harga[id].rupiah)}/kg · {pasarAktif.harga[id].tanggal} · {pasarAktif.harga[id].flag}</p>}
              </div>
              <Field label="Harga per kg (Rp)" type="number" min="1" step="1" value={pengaturan.harga[id] ?? b.harga}
                onChange={e => ubah('harga', { ...pengaturan.harga, [id]: e.target.value })}/>
            </div>)}
          </div>
        </details>}
      </Card>
      <Card judul="Rekomendasi menu" className="grid gap-3">
        <button type="button" disabled={!valid || memuat} className="rounded-full border border-black/15 px-4 py-2 text-sm font-semibold disabled:opacity-50"
          onClick={() => setVariasi(v => (v + 1) % 100001)}>Tampilkan alternatif menu</button>
        {memuat && <p role="status">Menghitung rekomendasi…</p>}
        {error && <p role="alert" className="text-red-700">{error}</p>}
        {!valid && !error && <p className="text-sm">Lengkapi anggaran, waktu makan, dan pilihan anggota.</p>}
        {hasil && !hasil.cukup && <p role="status">Anggaran belum cukup untuk resep yang tersedia. Perkiraan biaya terendah {rupiah(hasil.minimum)}, kurang {rupiah(hasil.kekurangan)}.</p>}
        {hasil?.cukup && <>
          <p>Total <strong>{rupiah(hasil.total)}</strong> · Sisa {rupiah(hasil.sisa)}</p>
          {hasil.menu.map(m => <section key={m.urutan} className="border-t border-black/10 pt-3 grid gap-2">
            <h3 className="font-semibold">Makan ke-{m.urutan}</h3>
            {m.porsi.map(p => <details key={p.anggotaId} className="rounded-xl bg-isian p-3">
              <summary className="cursor-pointer font-medium">{p.namaAnggota} · {p.masakan}</summary>
              <p className="text-sm mt-2">{p.cara}</p>
              <ul className="text-sm mt-2">{p.bahan.map(b => <li key={b.nama}>{b.nama} {b.gram} g BDD</li>)}</ul>
              <p className="text-sm mt-2">Estimasi {p.estimasi.energi} kkal · protein {p.estimasi.protein} g · besi {p.estimasi.besi} mg · kalsium {p.estimasi.kalsium} mg</p>
            </details>)}
          </section>)}
          <h3 className="font-semibold mt-2">Rincian belanja sehari</h3>
          {hasil.belanja.map(b => <div key={b.id} className="flex justify-between gap-2 text-sm">
            <span>{b.nama} · {b.gramBeli} g</span><strong>{rupiah(b.biaya)}</strong>
          </div>)}
          <p className="text-xs text-teks-redup">Berat belanja memperhitungkan bagian yang dapat dimakan (BDD). {hasil.catatan}</p>
        </>}
        {hasil && <details className="text-sm"><summary className="cursor-pointer">Acuan dan estimasi gizi harian</summary>
          {hasil.acuan.map(a => <div key={a.id} className="border-t border-black/10 py-2">
            <strong>{a.nama}</strong>
            <p>Acuan · {a.energi} kkal · protein {a.protein} g · besi {a.besi} mg · kalsium {a.kalsium} mg</p>
            {a.estimasiHarian && <p>Estimasi menu · {a.estimasiHarian.energi} kkal · protein {a.estimasiHarian.protein} g · besi {a.estimasiHarian.besi} mg · kalsium {a.estimasiHarian.kalsium} mg</p>}
            {a.estimasiHarian && (a.estimasiHarian.besi < a.besi || a.estimasiHarian.kalsium < a.kalsium) &&
              <p className="text-amber-800">Estimasi besi atau kalsium masih di bawah acuan. Tinjau bersama tenaga gizi.</p>}
          </div>)}
        </details>}
        <p className="text-xs text-teks-redup">Acuan <a className="underline" href="https://jdih.kemkes.go.id/documents/peraturan-menteri-kesehatan-nomor-28-tahun-2019">AKG Kemenkes 2019</a> dan TKPI 2017. Rencana ini perkiraan awal, belum menilai seluruh zat gizi atau kebutuhan medis individu dan tidak menjamin pencegahan stunting. Untuk kehamilan, alergi, MPASI, atau kondisi khusus, konsultasikan dengan tenaga gizi.</p>
      </Card>
      <CatatanHarian />
    </div>
  </>
}

