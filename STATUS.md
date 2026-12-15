# FitFirst — HackTheFashion Global'26 STATUS (15 Des 2026 malam)

## Rules terverifikasi (dibaca langsung)
- Deadline submit: **31 Des 2026 23:45 UTC = 1 Jan 2027 06:45 WIB**. Judging 1–8 Jan, winner ~31 Jan 2027.
- Eligibility: individu usia mayoritas / tim / organisasi; Indonesia tidak dikecualikan; bukan students-only.
- Wajib: app jalan integrasi **Clothsy AI try-on API**, repo URL, deskripsi, screenshot, video publik 1–3 menit (YouTube/Vimeo, jelaskan pemakaian Clothsy, tampilkan app jalan), testing access gratis buat juri. Bahasa Inggris.
- Consent foto wajib; dilarang foto anak/deceptive/explicit.
- **Hadiah tidak konsisten**: landing page $5.000 total ($2.500/$2.000/$500), rules resmi $10.000 ($5.000/$3.000/$2.000). Rules menyatakan rules menang bila konflik. Sponsor tertulis "N/A" — payout belum terbukti, gratis jadi risiko cuma waktu.
- API key: isi form https://forms.gle/2vWGy3oZnfDJRQwv8 → key 100 try-on dikirim email maks 96 jam, tanpa bikin akun. **Parent browser: Join hackathon di Devpost + isi form ini secepatnya** (96 jam = key bisa baru datang ~19–20 Des).

## Beres
- App FitFirst lengkap: katalog 6 produk seller kecil, size-confidence engine, try-on flow Clothsy resmi (SDK clothsy-ai 0.1.1), consent gate, idempotency, seller returns calculator IDR, demo mode berlabel.
- Tes: `npm test` lolos; E2E demo terverifikasi (health, /api/fit, /tryon consent ditolak tanpa consent, demo success).
- Repo publik MIT: https://github.com/gintamarudy/fitfirst-tryon
- Slide video 7 frame dicek visual; script narasi AI Inggris di SUBMISSION.md + video draft (lihat bawah).
- Draft teks submit: SUBMISSION.md.

## Belum / parent+user
1. Parent browser: Join HackTheFashion di Devpost (akun gintamarudy) + form API key di atas.
2. Key datang via email gintamarudy → set CLOTHSY_API_KEY di server deploy (jangan commit/chat), ganti garment imageUrl placeholder cdn.example.com dengan foto produk asli (HTTPS, JPEG/PNG ≤4MB, tanpa redirect), tes 1 try-on asli.
3. Deploy publik (Render/Railway/Vercel gratis) buat testing access juri; atau instruksi clone di README (sudah ada).
4. Upload video final ke YouTube @RudyGintama (narasi AI, bukan suara user — aman aturan user), screenshot app.
5. Tunjukkan ke user → submit Devpost hanya sesudah OK user. Deadline 1 Jan 2027 06:45 WIB.
