import { useEffect, useState } from 'react';
import { Card, JudulHalaman } from '../components/ui.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const DATA_PROFIL = {
  anak: {
    nama: 'Akila',
    info: '8 tahun',
    emoji: '🧒',
    warnaBg: 'bg-hijau/70',
    catatanDefault: {
      tanggal: '14 Des 2026',
      detail: 'Berat 30 kg · Tinggi 120 cm',
    },
    grafik: {
      berat: {
        label: [22, 25, 29, 32],
        titik: [24, 25.2, 27, 28.8, 30],
      },
      tinggi: {
        label: [108, 112, 116, 120],
        titik: [110, 113, 115.5, 118, 120],
      },
    },
  },
  'ibu-hamil': {
    nama: 'Ibu Akila',
    info: 'Trimester 2 · 20 minggu',
    emoji: '🤰',
    warnaBg: 'bg-pink/40',
    catatanDefault: {
      tanggal: '14 Des 2026',
      detail: 'Berat 58 kg · Tekanan darah 110/70',
    },
    grafik: {
      berat: {
        label: [52, 55, 58, 61],
        titik: [53, 54.5, 56, 57, 58],
      },
      tinggi: {
        label: [154, 156, 158, 160],
        titik: [158, 158, 158, 158, 158],
      },
    },
  },
};

function buildGrafikFromGrowth(items, metrik, fallback) {
  if (!Array.isArray(items) || items.length === 0) return fallback;

  const titik = items
    .map((item) => Number(metrik === 'berat' ? item.beratKg : item.tinggiCm))
    .filter((val) => Number.isFinite(val));

  if (titik.length === 0) return fallback;

  const step = metrik === 'berat' ? 3 : 4;
  const rawMin = Math.min(...titik);
  const rawMax = Math.max(...titik);
  const min = Math.floor((rawMin - 1) / step) * step;
  const max = Math.max(
    Math.ceil((rawMax + 1) / step) * step,
    min + step * 3
  );

  return {
    label: [min, min + step, min + step * 2, Math.max(min + step * 3, max)],
    titik,
  };
}

function GrafikPertumbuhan({ data, satuan }) {
  const { label, titik } = data;
  const min = label[0];
  const max = label[label.length - 1];
  const width = 460;
  const height = 220;
  const padX = 24;
  const padY = 18;
  const spanY = max - min || 1;

  const points = titik.map((val, idx) => {
    const x = padX + (idx / Math.max(titik.length - 1, 1)) * (width - padX * 2);
    const y = padY + ((max - val) / spanY) * (height - padY * 2);
    return { x, y, val };
  });

  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div className="flex items-stretch gap-3 mt-4">
      <div className="flex flex-col justify-between text-right text-sm text-teks-redup py-1 select-none">
        {[...label].reverse().map((angka) => (
          <span key={angka}>{angka}</span>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-56 overflow-visible"
        role="img"
        aria-label="Grafik Pertumbuhan"
      >
        {label.map((angka, idx) => {
          const y = padY + (idx / Math.max(label.length - 1, 1)) * (height - padY * 2);
          return (
            <line
              key={angka}
              x1={padX}
              x2={width - padX}
              y1={y}
              y2={y}
              stroke="#e5e7eb"
              strokeWidth="2"
            />
          );
        })}

        <polyline
          fill="none"
          stroke="#7aa2e3"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polyline}
        />

        {points.map((p, idx) => (
          <circle
            key={idx}
            cx={p.x}
            cy={p.y}
            r="8"
            fill="#ffffff"
            stroke="#7aa2e3"
            strokeWidth="4"
          >
            <title>{`${p.val} ${satuan}`}</title>
          </circle>
        ))}
      </svg>
    </div>
  );
}

export function Riwayat() {
  const [kategori, setKategori] = useState('anak');
  const [metrik, setMetrik] = useState('berat');
  const [riwayatScan, setRiwayatScan] = useState([]);
  const [growthItems, setGrowthItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lihatSemua, setLihatSemua] = useState(false);

  useEffect(() => {
    let aktif = true;
    async function muatRiwayat() {
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/api/history`);
        const data = await res.json();
        if (aktif && res.ok) {
          setRiwayatScan(Array.isArray(data.items) ? data.items : []);
        }
      } catch {
        if (aktif) setRiwayatScan([]);
      } finally {
        if (aktif) setLoading(false);
      }
    }
    muatRiwayat();
    return () => {
      aktif = false;
    };
  }, []);

  useEffect(() => {
    let aktif = true;
    async function muatGrowth() {
      try {
        const res = await fetch(`${API_URL}/api/growth?kategori=${kategori}`);
        const data = await res.json();
        if (aktif && res.ok && Array.isArray(data.items)) {
          setGrowthItems(data.items);
        }
      } catch {
        if (aktif) setGrowthItems([]);
      }
    }
    muatGrowth();
    return () => {
      aktif = false;
    };
  }, [kategori]);

  const profil = DATA_PROFIL[kategori];
  const scanTerbaru = riwayatScan[0] ?? null;
  const growthTerbaru = growthItems[growthItems.length - 1] ?? null;
  const grafikAktif = buildGrafikFromGrowth(
    growthItems,
    metrik,
    profil.grafik[metrik]
  );

  return (
    <>
      <JudulHalaman judul="Riwayat Kesehatan" />

      <div className="px-6 md:px-0 grid gap-5">
        {/* Tab Anak / Ibu Hamil */}
        <div className="flex items-center gap-2.5">
          {[
            { id: 'anak', label: 'Anak' },
            { id: 'ibu-hamil', label: 'Ibu Hamil' },
          ].map((tab) => {
            const aktif = kategori === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setKategori(tab.id)}
                className={`rounded-full px-5 py-1.5 text-sm font-semibold transition border ${
                  aktif
                    ? 'bg-pink text-white border-pink'
                    : 'bg-white text-teks-redup border-gray-200 hover:bg-gray-50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_320px] items-start">
          {/* Kolom Kiri */}
          <div className="grid gap-5">
            <Card className="!p-5">
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-2xl grid place-items-center text-2xl shrink-0 ${profil.warnaBg}`}
                  aria-hidden="true"
                >
                  {profil.emoji}
                </div>
                <div>
                  <p className="text-base font-bold leading-snug">{profil.nama}</p>
                  <p className="text-sm text-teks-redup">{profil.info}</p>
                </div>
              </div>
            </Card>

            <Card className="!p-5">
              <h2 className="text-base font-bold mb-3">Grafik Pertumbuhan</h2>

              <div className="flex items-center gap-2.5">
                {[
                  { id: 'berat', label: 'Berat (kg)' },
                  { id: 'tinggi', label: 'Tinggi (cm)' },
                ].map((opt) => {
                  const aktif = metrik === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMetrik(opt.id)}
                      className={`rounded-full px-5 py-1.5 text-sm font-semibold transition border ${
                        aktif
                          ? 'bg-[#7aa2e3] text-white border-[#7aa2e3]'
                          : 'bg-white text-teks-redup border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <GrafikPertumbuhan
                data={grafikAktif}
                satuan={metrik === 'berat' ? 'kg' : 'cm'}
              />
            </Card>
          </div>

          {/* Kolom Kanan: Catatan Terbaru */}
          <Card className="!p-5">
            <h2 className="text-base font-bold mb-3">Catatan Terbaru</h2>

            <div className="border-l-4 border-pink pl-3 py-0.5">
              <p className="text-sm font-bold">
                {growthTerbaru?.tanggal
                  ? new Date(growthTerbaru.tanggal).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })
                  : profil.catatanDefault.tanggal}
              </p>
              <p className="text-sm text-teks-redup leading-snug mt-0.5">
                {growthTerbaru
                  ? `Berat ${growthTerbaru.beratKg} kg · Tinggi ${growthTerbaru.tinggiCm} cm`
                  : profil.catatanDefault.detail}
              </p>
              {scanTerbaru && (
                <p className="text-xs text-teks-redup leading-snug mt-1">
                  Scan terakhir: {scanTerbaru.foodName} ({scanTerbaru.calories ?? 0} kkal)
                </p>
              )}
            </div>

            {lihatSemua && (
              <div className="mt-4 pt-3 border-t border-gray-100 grid gap-2.5 max-h-72 overflow-y-auto pr-1">
                {loading && (
                  <p className="text-xs text-teks-redup">Memuat riwayat scan...</p>
                )}

                {!loading && riwayatScan.length === 0 && (
                  <p className="text-xs text-teks-redup">
                    Belum ada riwayat scan tersimpan.
                  </p>
                )}

                {riwayatScan.map((item) => (
                  <div
                    key={item.id || item.createdAt}
                    className="rounded-xl bg-gray-50 px-3 py-2 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-teks leading-snug">
                        {item.foodName || 'Makanan'}
                      </p>
                      <span className="font-bold text-teks shrink-0 whitespace-nowrap">
                        {item.calories ?? 0} kkal
                      </span>
                    </div>
                    <p className="text-teks-redup mt-0.5">
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleString('id-ID', {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })
                        : 'Baru saja'}
                      {item.grams ? ` · ~${item.grams} gr` : ''}
                    </p>
                    {item.nutrition && (
                      <p className="text-teks-redup mt-0.5">
                        K: {item.nutrition.carbs ?? 0}g · P: {item.nutrition.protein ?? 0}g · L: {item.nutrition.fat ?? 0}g
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => setLihatSemua((v) => !v)}
              className="mt-4 w-full text-center text-sm font-semibold text-[#7aa2e3] hover:underline"
            >
              {lihatSemua ? 'Tutup' : 'Lihat Semua'}
            </button>
          </Card>
        </div>
      </div>
    </>
  );
}

export default Riwayat;
