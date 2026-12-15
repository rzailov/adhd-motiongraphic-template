# Bukan Sekadar Malas — Motion Graphic ADHD (Remotion)

Video edukasi ADHD 90 detik format TikTok (1080×1920, 30 fps) dengan TTS Bahasa Indonesia,
caption bergaya TikTok, musik latar orisinal, dan ilustrasi flat hangat. Semua aset audio
dibangkitkan otomatis oleh skrip di repo ini (bebas royalti).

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
