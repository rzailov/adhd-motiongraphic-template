# Template Motion Graphic Edukasi (Remotion)

Video contoh: **"Bukan Sekadar Malas"** — motion graphic edukasi ADHD 90 detik format TikTok
(1080×1920, 30 fps) dengan TTS Bahasa Indonesia, caption bergaya TikTok, musik latar
orisinal, dan ilustrasi flat hangat. Semua aset audio dibangkitkan otomatis oleh skrip di
repo ini (bebas royalti). Repo ini juga dipakai sebagai template untuk video edukasi lain
dengan gaya yang sama — lihat [Memakai ulang template & gaya ini](#memakai-ulang-template--gaya-ini).

## Hasil

- `out/adhd-tiktok.mp4` — video utama 90 detik (H.264 + AAC)
- `out/adhd-tiktok.srt` — subtitle terpisah
- `out/adhd-cover.png` — thumbnail

## Prasyarat

- Node.js 18+ dan npm
- Python 3.10+ dengan `edge-tts` (`pip install edge-tts`) dan `numpy` (`pip install numpy`)
- Koneksi internet saat generate VO (edge-tts memakai layanan Microsoft Edge TTS)

## Menjalankan

```bash
npm install

# 1. Generate voice-over per scene (id-ID-GadisNeural) + word boundary
python scripts/generate_vo.py

# 2. Hitung timing scene & caption dari audio, tulis src/data/timing.ts,
#    src/data/captions.json, dan out/adhd-tiktok.srt
node scripts/build_timing.mjs

# 3. (Opsional) Bangkitkan ulang musik + SFX sintetis
python scripts/generate_music.py

# 4. Preview interaktif
npm run dev

# 5. Render
npm run render
npm run cover
```

Untuk mengganti suara: `python scripts/generate_vo.py --voice id-ID-ArdiNeural` lalu
`node scripts/build_timing.mjs`.

Untuk menyetel tempo: ubah `rate` di `scripts/vo_script.json` (mis. `"+36%"`), lalu ulangi
langkah 1–2. Total timeline dikunci tepat 2700 frame; sisa waktu otomatis menjadi hold
end card.

## Mengubah naskah

Semua narasi, frasa caption, dan penanda kata kunci ada di `scripts/vo_script.json`:

- `spoken` — teks yang diucapkan TTS. Tulis "A De Ha De" agar terbaca benar, dan ini
  otomatis ditampilkan sebagai **ADHD** di caption dan SRT.
- `phrases` — potongan caption; bungkus kata penting dengan `*bintang*` untuk highlight.
  Setiap kata pada `phrases` harus sama persis (urutan & ejaan) dengan `spoken`; skrip
  `build_timing.mjs` akan gagal jika ada ketidakcocokan.

Cue animasi di tiap scene diambil dari timing kata lewat `src/lib/cues.ts`
(`phraseAt`, `wordAt`), jadi animasi otomatis mengikuti VO jika tempo berubah.

## Memakai ulang template & gaya ini

Repo ini bisa dipakai sebagai template untuk video edukasi lain dengan gaya yang sama
(palet, tipografi, karakter, sticky note, caption TikTok, musik, dan pipeline TTS).

### Cara 1 — GitHub "Use this template" (disarankan)

1. Di halaman repo, klik **Use this template → Create a new repository**.
2. Beri nama repo baru (mis. `video-adhd-2`), lalu klik **Create repository**.
3. Clone ke folder baru:

   ```bash
   git clone https://github.com/rzailov/video-adhd-2.git
   cd video-adhd-2
   npm install
   ```

4. Edit naskah dan scene (lihat checklist di bawah).
5. Jalankan pipeline seperti biasa: `generate_vo.py` → `build_timing.mjs` → `npm run dev` → `npm run render`.

Agar tombol **Use this template** muncul, aktifkan dulu di repo: **Settings → General →
Template repository**.

### Cara 2 — Clone manual

```bash
git clone https://github.com/rzailov/adhd-motiongraphic-template.git video-baru
cd video-baru
```

Hapus riwayat Git lama agar repo baru berdiri sendiri, lalu install:

```powershell
Remove-Item -Recurse -Force .git
npm install
```

### Yang disalin apa adanya (jangan diubah agar gaya tetap sama)

- `src/theme.ts`, `src/fonts.ts` — palet warna, font, shadow, ukuran layout
- `src/lib/anim.ts`, `src/lib/cues.ts` — bahasa gerak (spring) & sinkronisasi kata ke frame
- `src/components/` — `Background`, `Character`, `Thread`, `StickyNote`, `Icons`, `Sfx`, `Caption`, `Chrome`
- `public/fonts/`, `public/audio/music.wav`, `public/audio/sfx/`
- `scripts/generate_vo.py`, `scripts/generate_music.py`

### Yang wajib diedit untuk video baru

1. `scripts/vo_script.json` — ganti seluruh naskah (`spoken`) dan frasa caption (`phrases`).
2. `scripts/build_timing.mjs` — ubah `TOTAL_FRAMES` sesuai durasi target, dan ganti id scene
   end card pada pengecualian `s.id === 'ajakan'`.
3. `src/components/Chrome.tsx` — ganti teks badge `ADHD 101` dan angka total scene `07`.
4. `src/scenes/S01Hook.tsx` … `S07Ajakan.tsx` — ganti teks layar, ikon, dan cue
   `phraseAt`/`wordAt` mengikuti naskah baru.
5. Jika jumlah scene berubah: `SCENE_COMPONENTS` di `src/Video.tsx`, id komposisi di
   `src/Root.tsx`, dan daftar `scenes` di `scripts/vo_script.json`.

Tidak perlu disalin atau dibuat manual: `src/data/timing.ts`, `src/data/captions.json`,
`src/data/vo-raw.json`, `public/audio/vo/*` (dihasilkan otomatis oleh skrip),
`node_modules/`, dan `out/`.

### Aturan gaya agar tetap konsisten

- Warna hanya dari `COLORS` di `src/theme.ts`; navy untuk teks, coral & kuning untuk aksen.
- Font: Bricolage Grotesque (judul) + Plus Jakarta Sans (body & caption).
- Caption 50–63 px, satu frasa per tampilan (maks ±44 karakter), kata kunci di-highlight kuning.
- Safe zone TikTok: konten di x 80–920, y 220–1440; area bawah dibiarkan kosong untuk UI.
- Satu fokus gerak per beat, spring halus, `lead` 6 frame dan `tail` 10 frame per scene.
- Musik di-duck saat VO dan naik lagi di end card; SFX tipis (pop, whoosh, paper, chime).

## Struktur

```text
scripts/
  vo_script.json        naskah + frasa caption
  generate_vo.py        TTS edge-tts per scene -> public/audio/vo/*.mp3 + src/data/vo-raw.json
  build_timing.mjs      timing.ts, captions.json, SRT
  generate_music.py     music.wav + sfx/*.wav (NumPy)
src/
  Root.tsx, index.ts, Video.tsx, fonts.ts, theme.ts
  data/timing.ts        (auto) frame tiap scene
  data/captions.json    (auto) kata & frasa dengan timestamp
  lib/anim.ts, lib/cues.ts
  components/           Background, Caption, Chrome, Character, Thread, Icons, StickyNote, Sfx
  scenes/S01Hook.tsx ... S07Ajakan.tsx
public/
  fonts/                Bricolage Grotesque, Plus Jakarta Sans (OFL)
  audio/                vo/, music.wav, sfx/
out/                    hasil render, SRT, cover
```

## Catatan produksi

- **Safe zone TikTok**: konten berada di x 80–920, y 220–1440. Area bawah (di bawah
  ±1450 px) sengaja kosong untuk UI TikTok.
- **Caption** tampil di y 1150–1415 dengan font 50–63 px, highlight kuning untuk kata kunci.
- **Musik** di-duck otomatis saat VO (`musicVolume` di `src/Video.tsx`), lalu naik saat
  end card.
- **Fakta**: kriteria "sebelum usia 12", "berlangsung lama", dan "mengganggu lebih dari
  satu area" mengikuti DSM-5-TR; video tidak memuat klaim prevalensi. Sebaiknya tetap
  ditinjau tenaga profesional (psikolog/psikiater) sebelum dipublikasikan.
- **Font**: Bricolage Grotesque dan Plus Jakarta Sans, lisensi SIL Open Font License.
