# Audit kualitas e9 lawan cutoff board, sebelum submit

- Bounty: u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911
- Deadline: 2026-12-18T06:50:00Z, paid 10, gratis
- Board server 2026-12-17 ~09:15Z (dari parent):
  - rank 1: +426,727 SOL
  - rank 10 = cutoff paid10 = kita, e6, net_pnl
    +85,508 SOL, 108 mints, 2.588 fills, coverage
    authored 0,342. Jarak ke cutoff: 0, kita persis
    di garisnya.
  - rank 11: +74,140 SOL. Buffer kita 11,368 SOL.
  - Cutoff naik tiap entry baru; e6 bisa terdorong
    keluar paid tanpa kita bergerak.
- e8 terbangun, belum submit (waiter sesudah reset,
  deadline > reset+60). Force_Last: entry yang
  disubmit menggantikan e6 sebagai entry live.
  Gerbang ship e9: jelas di atas e8 di evaluator
  lokal yang sama (dev mean, worst key, official
  key) dan rolling 6h tidak di bawah e8.

## Perubahan metode e9 dari e8

- bankFrac 0,40 -> 0,48 (partial banks): tiap bank
  mark 1,5/2/3/5/8x cost menjual 48% posisi. Cash
  pemenang terbukti balik ke rantai breadth lebih
  cepat, separuh sisanya tetap compounding. Plateau
  0,47–0,49 dev mean 89,50–90,01, worst key
  88,61–88,82. Di luar plateau worst key jatuh di
  bawah 86. Bukan spike satu nilai.
- Sell slippage cap 10.000 -> 3.000 bps: sell yang
  menyeberangi curve runtuh lebih buruk dari 30%
  ditolak dan dicoba batch berikut. Dev net identik
  3.000–5.000 bps; 2.800 ke bawah mulai memblokir
  exit yang dibutuhkan tape (mean 88,62 di 2.800,
  83,83 di 2.000). Rolling median naik di empat key:
  3,89/3,00/3,62/3,00 lawan 3,89/2,57/3,62/2,66
  tanpa cap, pass guardrail sama.
- Winner-aware non-dip pyramid, gerbang keras
  bestMark >= 2,2x cost, harga dalam 10% dari peak,
  flow decay >= 4 SOL, harga maks 2,2x avg cost,
  langkah 35% gap per slot di slot berurutan.
  Gerbang longgar ditolak bukti: mark 1,5 mean
  lokal 83,77 di stack shipped (-6,27 dari shipped),
  mark 2,0 mean 88,65 (-1,38), target boost runtuh
  (boost 1,25 mean 74,84). Di 2,2 gerbang tertutup
  di tape dev dan hanya terbuka untuk runner
  terbukti di window fresh. Add khusus slot
  berurutan (buy terakhir 1–5 slot) tidak pernah
  trigger di mark mana pun, karena add pullback
  menutup gap atau pending buy menutupinya.
- Breadth tetap selebar e8, ditolak bukti bukan
  selera: guardTarget 25 memecah tiga dari delapan
  key, sniper equity gate 20/30/40 mean
  49,53/79,48/62,59, waveExtra 2–3 mean
  85,48/86,18, earlyBreadth 6–7 mean sekitar 84,3.
  Breadth dev 107 mints, trips rolling min 21,
  margin satu trip di atas guardrail 20. Seed
  tambahan mengencerkan compounding di engine ini.
- Coverage authored e6 0,342 lawan top 0,53–0,95:
  min_authored_coverage kit = 0, coverage bukan
  skor dan bukan gerbang. e9 tidak menambah lane
  mati; parameter mati dari screen (pyramid boost,
  buy slippage, consec gate) dibuang dari kode
  shipped, yang tersisa semua jalur hidup.

## Ukuran lawan cutoff, angka lokal hanya alat iterasi

- Dev 8-key mean lokal: e9 +90,01 SOL, e8 +87,43,
  e6 +86,75. Delta e9-e8 +2,58, e9-e6 +3,26.
- Worst key lokal: e9 +88,82, e8 +86,51, e6 +86,03.
  Delta +2,31 lawan e8. Official key: e9 +89,23,
  e8 +87,92, e6 +87,39. Jelas di atas e8 dan e6 di
  tiga-tiganya, semua key e9 di atas mean e8.
- Fills/mints lokal: e9 2.257/107, e8 2.248/107,
  e6 2.469/107. Drawdown dev 0,160 ketiganya.
- Rolling 6h median lokal k11/22/33/44: e9
  3,89/3,00/3,62/3,00; e8 3,59/2,97/3,21/2,66; e6
  2,68/2,61/2,68/2,68. e9 di atas e8 di empat key,
  pass guardrail sama 12/11/12/12 dari 13, trips
  min 21 semua window.
- Deterministik: dua rerun file shipped identik
  +89,226217 SOL, 2.257 fills. Order ditolak
  harness (kelas max_order_size, cap beli 1%): e9
  323 lawan e8 315 di official key. Naik 8, bukan
  nol; tidak ada varian yang mencapai nol.
- Caps kit: competition.yaml limits cpus 1,
  memory_mb 1024, pids 64, wall_budget_sec 1800;
  min_authored_coverage 0; env_secrets false.
  Entry tidak membaca clock/env/random/network,
  tidak ada secret, semua kode yang jalan ada di
  repo. Cap byte snapshot tidak tertulis eksplisit
  di kit; parent wajib menjalankan check kit dan
  0 failed sebelum submit.

## Vonis audit

- Delta lokal tidak membuktikan margin board di
  atas +85,508 SOL. Board e9 belum ada = belum
  terbukti, bukan kandidat menang. Yang terbukti
  lokal: e9 di atas e8 di dev mean, worst key,
  official key, dan rolling median empat key, pass
  guardrail sama. Gerbang ship Force_Last
  terlewati dengan margin lokal terbesar dari
  e6/e7/e8/e9.
- Risiko dinyatakan apa adanya: submit e9 (atau
  e8) mengganti e6 rank 10. Kalau window fresh
  memihak e6, margin lokal tidak menyelamatkan.
  Tapi e6 persis di garis cutoff dengan buffer
  11,368 SOL ke rank 11 dan cutoff yang naik;
  diam juga berisiko tergeser. Di antara e8 dan
  e9, e9 yang layak antre: delta lokalnya tiga
  kali delta e8 lawan e6.
- Check kit wajib 0 failed sebelum submit; gagal =
  perbaiki, tidak submit. Builder tidak submit,
  tidak membuat repo, tidak membaca kredensial,
  tidak mengedit state.json.
