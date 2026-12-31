import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button, Card, JudulHalaman } from '../components/ui.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const STORAGE_KEY = 'jagakita_last_scan';

export function Scan() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);

  const [cameraAktif, setCameraAktif] = useState(false);
  const [previewUrl, setPreviewUrl] = useState('');
  const [showManual, setShowManual] = useState(false);
  const [foodName, setFoodName] = useState('');
  const [grams, setGrams] = useState(150);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function stopKamera() {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setCameraAktif(false);
  }

  useEffect(() => () => stopKamera(), []);

  async function bukaKamera() {
    setError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraAktif(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch {
      setError('Kamera tidak bisa dibuka. Silakan pilih foto dari perangkat.');
      fileInputRef.current?.click();
    }
  }

  async function kirimBlobKeBackend(blob, localPreview) {
    setLoading(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('photo', blob, 'piring.jpg');

      const res = await fetch(`${API_URL}/api/scan`, {
        method: 'POST',
        body: fd,
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.message || 'Gagal memindai foto');

      stopKamera();
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ result, previewUrl: '' }));
      navigate('/scan/hasil', { state: { result, previewUrl: localPreview } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function jepretFoto() {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const localPreview = URL.createObjectURL(blob);
        setPreviewUrl(localPreview);
        kirimBlobKeBackend(blob, localPreview);
      },
      'image/jpeg',
      0.9
    );
  }

  async function kirimManual(e) {
    e.preventDefault();
    if (!foodName.trim()) return;

    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_URL}/api/scan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ foodName: foodName.trim(), grams: Number(grams) || 100 }),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.message || 'Makanan tidak ditemukan');

      stopKamera();
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ result, previewUrl: '' }));
      navigate('/scan/hasil', { state: { result, previewUrl: '' } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <JudulHalaman judul="Scan Piring" />
      <div className="px-6 md:px-0 grid gap-5 md:grid-cols-2 md:gap-8 md:items-center">
        <div className="relative aspect-square md:aspect-[4/3] rounded-[28px] bg-[#2b2b2b] grid place-items-center overflow-hidden">
          <video
            ref={videoRef}
            playsInline
            muted
            className={`w-full h-full object-cover ${cameraAktif ? 'block' : 'hidden'}`}
          />
          {!cameraAktif &&
            (previewUrl ? (
              <img src={previewUrl} alt="Preview makanan" className="w-full h-full object-cover" />
            ) : (
              <span className="text-[88px]" aria-hidden="true">
                🍜
              </span>
            ))}
          <span className="absolute inset-6 rounded-3xl border-2 border-white/60 pointer-events-none" />
        </div>

        <div className="grid gap-3">
          <h2 className="text-lg md:text-2xl font-semibold">
            Arahkan kamera ke foto makanan atau kemasan
          </h2>
          <p className="text-sm text-teks-redup">
            Kami akan menghitung kandungan gizi dan menyesuaikannya dengan kebutuhan harian keluarga.
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const localPreview = URL.createObjectURL(file);
              setPreviewUrl(localPreview);
              kirimBlobKeBackend(file, localPreview);
            }}
          />

          {!cameraAktif ? (
            <Button warna="hijau" type="button" disabled={loading} onClick={bukaKamera}>
              {loading ? 'Memproses...' : 'Buka Kamera'}
            </Button>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <Button warna="hijau" type="button" disabled={loading} onClick={jepretFoto}>
                {loading ? 'Mengirim...' : 'Ambil Foto'}
              </Button>
              <Button warna="garis" type="button" disabled={loading} onClick={stopKamera}>
                Tutup
              </Button>
            </div>
          )}

          <Button
            warna="garis"
            type="button"
            disabled={loading}
            onClick={() => fileInputRef.current?.click()}
          >
            Pilih Foto / Kamera HP
          </Button>

          <Button
            warna="garis"
            type="button"
            disabled={loading}
            onClick={() => setShowManual((v) => !v)}
          >
            Atau cari manual
          </Button>

          {showManual && (
            <form onSubmit={kirimManual} className="grid gap-2 pt-1">
              <input
                type="text"
                placeholder="Contoh: Nasi Putih atau Ayam Goreng"
                value={foodName}
                onChange={(e) => setFoodName(e.target.value)}
                className="rounded-xl border px-3 py-2 text-sm"
              />
              <input
                type="number"
                min={1}
                value={grams}
                onChange={(e) => setGrams(e.target.value)}
                className="rounded-xl border px-3 py-2 text-sm"
              />
              <Button warna="hijau" type="submit" disabled={loading}>
                Hitung Gizi
              </Button>
            </form>
          )}

          {error && <p className="text-sm text-red-600">{error}</p>}
        </div>
      </div>
    </>
  );
}

export function HasilScan() {
  const location = useLocation();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const saved = (() => {
    if (location.state?.result) return location.state;
    try {
      return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || 'null');
    } catch {
      return null;
    }
  })();

  const result = saved?.result ?? {
    foodName: 'Mie Kuah Keluarga',
    grams: 350,
    calories: 540,
    nutrition: { carbs: 60, protein: 10, fat: 18 },
    evaluation: {
      isSuitable: true,
      title: 'Sudah sesuai!',
      description: 'Kandungan gizi sudah memenuhi kebutuhan harian anak',
    },
    suggestion: {
      emoji: '🍎',
      title: 'Tambahkan Buah',
      description: 'Untuk memenuhi kebutuhan serat.',
    },
  };

  const gizi = [
    { nama: 'Karbohidrat', nilai: `${result.nutrition.carbs} gr`, warna: 'bg-pink' },
    { nama: 'Protein', nilai: `${result.nutrition.protein} gr`, warna: 'bg-biru' },
    { nama: 'Lemak', nilai: `${result.nutrition.fat} gr`, warna: 'bg-hijau' },
  ];

  async function handleSimpanRiwayat() {
    setSaveError('');
    setSaving(true);
    try {
      const res = await fetch(`${API_URL}/api/history`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result),
      });
      if (!res.ok) throw new Error('Gagal menyimpan ke riwayat');
      navigate('/riwayat');
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <JudulHalaman judul="Hasil Scan" />
      <div className="px-6 md:px-0 grid gap-4 md:grid-cols-2 md:gap-8 md:items-start">
        <div className="relative aspect-[4/3] rounded-[28px] bg-[#2b2b2b] grid place-items-center overflow-hidden">
          {saved?.previewUrl ? (
            <img src={saved.previewUrl} alt={result.foodName} className="w-full h-full object-cover" />
          ) : (
            <span className="text-[88px]" aria-hidden="true">
              🍜
            </span>
          )}
          <span className="absolute bottom-4 right-4 bg-white rounded-full px-4 py-1 text-xl font-bold">
            {result.calories} kkal
          </span>
        </div>

        <div className="grid gap-3.5">
          <Card>
            <h2 className="text-base font-semibold mb-3">
              Kandungan Gizi{' '}
              <span className="text-[13px] font-normal text-teks-redup">(estimasi)</span>
            </h2>
            <div className="grid grid-cols-3 gap-2 text-center">
              {gizi.map((g) => (
                <div key={g.nama}>
                  <span className={`block w-2 h-2 rounded-full mx-auto mb-1 ${g.warna}`} />
                  <p className="text-xs text-teks-redup">{g.nama}</p>
                  <p className="text-base font-semibold">{g.nilai}</p>
                </div>
              ))}
            </div>
          </Card>

          <div
            className={`rounded-kartu px-5 py-3.5 ${
              result.evaluation.isSuitable ? 'bg-hijau/20' : 'bg-pink/15'
            }`}>
            <div className="flex items-center justify-between gap-3 mb-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-0.5 text-xs font-semibold text-teks shrink-0 whitespace-nowrap">
                {result.evaluation.isSuitable ? '✓' : '!'} {result.evaluation.title}
              </span>
              {result.grams ? (
                <span className="text-xs text-teks-redup shrink-0 whitespace-nowrap">
                  ~{result.grams} gr
                </span>
              ) : null}
            </div>
            <p className="text-base font-semibold leading-snug">
              {result.foodName}
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-teks-redup">
              {result.evaluation.description}
            </p>
          </div>

          <Card judul="Saran Tambahan" className="!bg-pink/15">
            <p className="text-base font-semibold">
              {result.suggestion.emoji} {result.suggestion.title}
            </p>
            <p className="text-[13px] text-teks-redup">{result.suggestion.description}</p>
          </Card>

          {saveError && <p className="text-sm text-red-600">{saveError}</p>}

          <Button warna="pink" type="button" disabled={saving} onClick={handleSimpanRiwayat}>
            {saving ? 'Menyimpan...' : 'Simpan ke Riwayat'}
          </Button>
        </div>
      </div>
    </>
  );
}
