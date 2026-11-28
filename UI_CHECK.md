# UI_CHECK — status item p14

Diukur dengan `scripts/shot.mjs` (CDP, Chromium 157) pada working tree sebelum commit p14.
Tidak ada perubahan data/harga di run ini: hanya `app/index.html`, `app/style.css`, `scripts/shot.mjs`.

| Item p14 | Status | Bukti |
|---|---|---|
| Hero padat | **sudah** | `.lead h1` = `clamp(22px, 2.1vw, 28px)`; `.lead` padding 13px/11px; paragraf intro 2 baris (20 harga dari 19 produk…). Metode panjang sudah di footer. |
| Header lebih pendek | **sudah** | `.top .wrap` min-height 58px → 48px, padding 10px → 6px. |
| Kartu rapat | **sudah** | Tinggi kartu terukur **170px** (sebelumnya 257px). Padding `8px 12px 8px`; `.pname` di-clamp 2 baris (`-webkit-line-clamp: 2`); `.spec` dan `.sig` satu baris dengan `text-overflow: ellipsis`. |
| Catatan ROUTINE 1 baris | **sudah** | `.sig` `white-space: nowrap; overflow: hidden; text-overflow: ellipsis`; versi lengkap tetap di halaman detail lewat `.detail .sig { white-space: normal; overflow: visible }`. |
| Tombol lebih pendek | **sudah** | `.go` padding 7px → 4px, font 11.5px → 11px, margin-top 9px → 5px. |
| View filter tanpa panel beige kosong | **sudah** | Grid `auto-fill` → `auto-fit`. Diukur pada `#/?q=sony`: track `392px 392px 392px 0px`, 3 kartu mengisi penuh lebar grid 1180px (tepi kanan kartu terakhir 1229 vs grid 1230). Tidak ada sel beige kosong. |
| Detail tanpa hero berulang | **sudah** | `body[data-view="product"] .lead, .toolbar, .chips { display: none }`. `bodyView` = `product`, langsung judul produk + harga. |
| Mobile ikut padat | **sudah** | Padding hero/toolbar/grid dipadatkan di media query 640px; **2 kartu penuh** di 390×844 dan 360×844; tanpa overflow horizontal di semua lebar uji — lihat bagian "Perbaikan overflow mobile". |
| Footer Metode jujur | **sudah** | Tiga paragraf: "Yang terverifikasi" (harga + list dari halaman toko, jam cek WIB, link, diskon), "Baseline 90 hari: tidak ada satu pun yang terverifikasi" (median90/low90 kosong untuk 20 harga, CamelCamelCamel CAPTCHA, Keepa login, New low/Strong tidak pernah dipakai), "Arti Routine". Tidak ada klaim verifikasi yang tidak terjadi. |

## Kartu penuh terukur di 1280×800

**12 kartu.**

Metode: `visibleCards` di `scripts/shot.mjs` menghitung kartu `#grid .card` yang seluruh bounding box-nya
berada di dalam viewport (`top >= 0`, `left >= 0`, `bottom <= vh + 0.5`, `right <= vw + 0.5`). Kartu yang
terpotong tepi bawah tidak dihitung.

Konteks pengukuran (`#/?sort=score`, 1280×800, 20 deal):

```
visibleCards: 12
firstCardTop: 275
cardHeight:   170
gridCols:     4
overflowX:    false
err:          null
```

Sebelum pemadatan: 4 kartu penuh, `firstCardTop` 511, `cardHeight` 257.

## Perbaikan overflow mobile

**Penyebab sebenarnya bukan baris chip.** Diagnosa lama menunjuk `.facet` (lebar 653px) karena itu elemen
pertama yang terlihat melewati viewport, tetapi setelah baris chip dibuat wrap angkanya **tidak berubah**
(659 → 659). Probe ulang menunjukkan pelakunya kartu grid itu sendiri: `ARTICLE.card` selebar **644px**
di viewport 360px.

Akar masalahnya: di media query 640px grid memakai `grid-template-columns: 1fr`, dan track `1fr` mengambil
lebar minimum dari **min-content** isinya. Di dalam kartu ada `.spec` dan `.sig` yang `white-space: nowrap`,
sehingga min-content kartu jauh lebih lebar dari layar dan track ikut melebar. `min-width: 0` pada `.chips`
tidak menyentuh rantai ini sama sekali, karena itu tidak berpengaruh.

Perbaikan di `app/style.css` (media query 640px saja, desktop tidak tersentuh):

```css
.grid { grid-template-columns: minmax(0, 1fr); }   /* 1fr -> minmax(0, 1fr) */
.chips { flex-wrap: wrap; gap: 3px 10px; min-width: 0; }
.facet { flex: 0 1 auto; flex-wrap: wrap; min-width: 0; max-width: 100%; }
```

`minmax(0, 1fr)` memutus rantai min-content itu; baris chip dibuat wrap (bukan scroll horizontal) supaya
semua chip tetap terjangkau tanpa scroll samping.

### Angka per lebar (CDP, Chromium 157, `#/?sort=score`)

| Lebar | scrollWidth | clientWidth | Status | Kartu penuh |
|---|---|---|---|---|
| 360×844 | 360 | 360 | OK | 2 |
| 390×844 | 390 | 390 | OK | 2 |
| 768×800 | 768 | 768 | OK | 6 |
| 1280×800 | 1280 | 1280 | OK | 12 |

`body.scrollWidth` sama dengan `clientWidth` di keempat lebar. Tidak ada elemen dengan `right` melebihi
viewport. Halaman detail di 390×844 juga bersih (`scrollWidth` 390 = `clientWidth` 390).

Desktop tidak berubah: tetap 12 kartu penuh, `cardHeight` 170, `gridCols` 4.

Sebelum perbaikan: 360 dan 390 sama-sama `scrollWidth` 659 vs `clientWidth` 360/390 (OVERFLOW).

