# SYSTEM_PROMPT_RISE — ringkasan temuan

Run: 27 Nov 2026. Tugas: riset cara upload system prompt untuk submit entry
`black-friday-deal-finder-01`. Tidak ada push, tidak ada submit.

## 1. Cara upload system prompt — JELAS

**File lewat flag CLI**, bukan file konvensi repo dan bukan upload terpisah di halaman web.

```
makefun submit --competition <slug> (--repo-url <url> | --source <dir>) --commit <sha> \
  ... [--system-prompt <file>...] ...
```

Bukti:
- `prompts/p13_submit_help.txt` (output `node cli/makefun.mjs submit --help`, 14.821 byte, rc=0,
  tanpa prompt interaktif) — baris `usage:` memuat `[--context <file>...] [--system-prompt <file>...]`.
- `RULES.txt:310` — *"of the system prompt, uploaded (`--system-prompt <file>`) or carried in a
  session."*
- `RULES.txt:257` — *"pass it with `--system-prompt <file>`. Do not guess at it or rebuild it from
  memory."*

Dua jalur sah: (a) file eksplisit via `--system-prompt`, atau (b) prompt yang memang terbawa di
dalam file sesi yang di-upload. Untuk sesi ini jalur (b) tidak berlaku, lihat §2.

## 2. File system prompt disiapkan — TIDAK

`SYSTEM_PROMPT.md` **ada**, tetapi isinya **catatan riset, bukan teks prompt**. Tidak ada teks
system prompt yang ditemukan verbatim di mesin ini:

| Tempat yang diperiksa | Hasil |
|---|---|
| Transkrip `a830cbae-….jsonl` (3.924 record) | tidak ada field `systemPrompt`; 2.699 record `type: system` hanya telemetri/attribution/memory/compression |
| `~/.qwen/` | tidak ada `settings.json`, `system.md`, maupun `QWEN.md` |
| `~/workspace/system/system_prompt.md` | ada, tapi itu persona **Muse Spark** — harness lain, bukan prompt sesi Qwen ini |
| `/home/hatch/AGENTS.md` | ada (15.877 B) — instruction file, bukan system prompt |
| Paket Qwen Code 0.28.6 | prompt dibangun runtime oleh `getCoreSystemPrompt`/`buildDefaultBasePrompt` di `chunks/chunk-DUPYMSIV.js`; teksnya potongan template, bukan satu blok |

Karena RULES.txt melarang menyusun ulang dari ingatan, potongan template itu **tidak dirangkai**
menjadi file prompt. Merangkai akan menghasilkan prompt untuk sesi lain, bukan yang dijalankan
sesi build ini.

## 3. Yang masih belum jelas

1. **Teks prompt verbatim tidak ada di disk mana pun.** Tidak bisa di-upload apa adanya dari mesin
   ini sekarang.
2. **Belum diputuskan apakah `/home/hatch/AGENTS.md` ikut sebagai instruction file.** `bundle`
   mengumpulkan instruction file otomatis; file itu ada dan akan terkirim. Ia bukan system prompt
   dan tidak boleh dipakai sebagai pengganti.
3. **Jalur resmi yang belum dijalankan:** Qwen Code punya `QWEN_WRITE_SYSTEM_MD=<path>` yang
   menuliskan prompt hasil bangunan ke file. Itu cara paling dekat untuk mendapat teks verbatim,
   tetapi (a) menghasilkan prompt untuk invokasi baru, bukan menangkap apa yang sesi build ini
   jalankan, dan (b) tidak dijalankan pada run ini karena di luar lingkup tugas dan berisiko
   menghasilkan prompt yang tidak cocok dengan sesi yang di-upload.
4. **Risiko gate:** entry diterima setelah 18 Nov 2026 12:00 UTC, jadi `transcripts_run_record`
   menolak entry yang system prompt-nya tidak ada (`competition.yaml:151`, `RULES.txt:132`/`310`).
   Ini **belum teratasi**, bukan sekadar catatan.

## 4. Peringatan pemakaian file

`SYSTEM_PROMPT.md` **tidak boleh** dipakai sebagai `--system-prompt SYSTEM_PROMPT.md`. Menurut
RULES.txt:310 file yang isinya hanya alasan penahanan dihitung sebagai tidak ada, dan stub
`none`/`withheld` juga. Memakainya justru menghasilkan penolakan yang sama, dengan tambahan kesan
prompt sudah di-upload padahal tidak.

## 5. Tindakan lain pada run ini

`DATA_SKIPPED.md`: ditambahkan entri **Apple MacBook Air 13-inch (M4)** yang sebelumnya hilang —
Amazon mengembalikan `/checkpoint/continue`, Walmart hanya pre-owned/restored. Diletakkan di akhir
daftar skip utama dengan format sama seperti entri lain.
