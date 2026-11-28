# SYSTEM_PROMPT — apa yang dicari, apa yang ditemukan, apa yang belum jelas

> **JANGAN pakai file ini sebagai `--system-prompt SYSTEM_PROMPT.md`.** File ini hanya catatan
> riset, bukan system prompt. RULES.txt baris 310: file yang isinya cuma alasan penahanan dihitung
> sebagai tidak ada, dan entry yang system prompt-nya tidak ada **ditolak** `transcripts_run_record`.
> Nama file ini kebetulan sama dengan topiknya; isinya bukan prompt.

Status: **teks system prompt TIDAK ditemukan verbatim.** File ini karena itu **tidak memuat teks
system prompt**, dan sengaja tidak diisi teks karangan. RULES.txt kit v59 baris 257:
*"To add your system prompt, write the instructions you were started with to a file as you have
them, redacted of what is private but never whole, and pass it with `--system-prompt <file>`. Do not
guess at it or rebuild it from memory."*

## 1. Apa yang dicari

Teks system prompt yang berlaku untuk sesi build entry ini, untuk di-upload lewat
`makefun submit --system-prompt <file>`.

Sesi build: `a830cbae-7459-454b-bfbb-c448550493ee`, harness **Qwen Code 0.28.6**, model
**deepseek-v4.1-flash-free**, cwd `/home/hatch/workspace/make-fun/black-friday`, 588 assistant turn,
27 Nov 2026 07:26–13:23 UTC.

## 2. Apa yang ditemukan

### 2a. Cara upload-nya JELAS

`prompts/p13_submit_help.txt` (output `node cli/makefun.mjs submit --help`, 14.821 byte, rc=0,
tanpa prompt interaktif) memuat di blok `usage:`:

```
[--context <file>...] [--system-prompt <file>...] [--harness <name>]
```

Jadi system prompt di-upload sebagai **file lewat flag `--system-prompt <file>`** (boleh berulang),
bukan file konvensi di repo, bukan upload terpisah di halaman web.

Didukung `RULES.txt` baris 310: *"of the system prompt, uploaded (`--system-prompt <file>`) or
carried in a session."* Ada dua jalur sah: file eksplisit, atau prompt yang memang dibawa sesi.

### 2b. Konsekuensi kalau tidak ada

`competition.yaml` baris 151 (`transcripts_run_record`) dan `RULES.txt` baris 132/310:

> "An entry received from 18 November 2026 (12:00 UTC) is rejected, too, when its record withholds
> the system prompt or the instruction files (a system-prompt file that only says why it is withheld
> holds no system prompt)."

Entry ini diterima setelah tanggal itu, jadi **system prompt wajib ada** dalam salah satu dari dua
bentuk: file `--system-prompt`, atau terbawa di dalam sesi. Stub seperti `none`/`withheld`, file yang
isinya hampir semua tanda redaksi, atau file non-UTF-8 **dihitung sebagai tidak ada** (RULES.txt
baris 310). Karena itu file ini tidak boleh dipakai sebagai pengganti prompt.

### 2c. Transkrip TIDAK memuat system prompt

Diperiksa seluruh `a830cbae-….jsonl` (3.924 record, 6.733.206 byte):

- Tidak ada field `systemPrompt` di mana pun. Kunci yang mengandung "system"/"prompt" hanya:
  `systemPayload` (2.781), `promptId`/`prompt_id`, `promptTokenCount`, `promptCount`, `prompt` (38),
  `promptIds` (1).
- 38 kemunculan `prompt` semuanya argumen sub-prompt vision
  (`"What is the product name, current price, and list price shown on this page?"` dsb.), bukan prompt sesi.
- Record `type: system` (2.699 buah) hanya berisi telemetri, bukan prompt:
  `ui_telemetry` 2.578, `attribution_snapshot` 115, `memory_catalog_snapshot` 8, `chat_compression` 2.
  `systemPayload.info` berisi hitungan token kompresi (`originalTokenCount`, `triggerReason:
  token_limit`), bukan teks prompt.
- Record `user` (35) berisi prompt operator yang diketik manusia — itu bahan `--prompt-file`, bukan
  system prompt.
- Kata "Muse Spark" muncul 5× dan "You are Qwen Code" 1×, tetapi **semuanya berasal dari pembacaan
  file di disk oleh sesi ini** (`/home/hatch/AGENTS.md`) dan dari pemikiran/tool-result saya sendiri,
  bukan dari system prompt yang terekam.

### 2d. `~/.qwen/` tidak menyimpan system prompt

Tidak ada `~/.qwen/settings.json`, tidak ada `~/.qwen/system.md`, tidak ada `~/.qwen/QWEN.md`.
Isi `~/.qwen/`: `model-registry.json`, `output-language.md`, `installation_id`, `memories/`,
`projects/`, `skills/`, `tmp/`, `usage/`, `usage_record.jsonl`, `extensions/`, `extension-store/`.
Tidak satu pun memuat system prompt.

### 2e. Prompt dibangun runtime oleh harness, bukan file statis

Di paket terpasang `/usr/lib/node_modules/@qwen-code/qwen-code` (versi 0.28.6), prompt disusun
fungsi `getCoreSystemPrompt` → `buildDefaultBasePrompt` di `chunks/chunk-DUPYMSIV.js`, dari banyak
template literal yang saling diinterpolasi (identitas, interaction mode, output style, tool guidance,
context files, append instruction, auto memory). Teksnya tersebar sebagai potongan, bukan satu blok
yang bisa disalin utuh.

Harness mendukung dua jalur file:
- `QWEN_SYSTEM_MD` — bila diset, prompt dibaca dari file itu (default `$QWEN_DIR/system.md`).
- `QWEN_WRITE_SYSTEM_MD` — bila diset, prompt hasil hitungan dituliskan ke file.

**Keduanya tidak aktif pada sesi build ini**: `QWEN_SYSTEM_MD` tidak ada di environment, dan
`~/.qwen/system.md` tidak ada. Jadi sesi ini memakai prompt hasil bangun-runtime, dan hasil bangunan
itu tidak pernah disimpan ke disk.

## 3. Yang masih belum jelas / belum tersedia

1. **Teks utuh prompt tidak tersedia di mana pun pada mesin ini.** Tidak di transkrip, tidak di
   `~/.qwen/`, tidak sebagai file hasil dump. Yang ada hanya potongan template di dalam bundel
   JavaScript paket.
2. **Menyusun ulang dari potongan template itu tidak dilakukan**, karena (a) RULES.txt melarang
   menebak/menyusun ulang, dan (b) hasilnya pasti tidak identik: prompt akhir bergantung pada
   interaction mode, output style, `todoWriteEnabled`, `codeModeOnly`, surface, model, ditambah
   lapisan yang di-append (context files seperti `/home/hatch/AGENTS.md`, `output-language.md`,
   katalog memori). Menyusun ulang akan menghasilkan prompt untuk sesi lain, bukan yang benar-benar
   dijalankan sesi build ini.
3. **Apakah `/home/hatch/AGENTS.md` ikut sebagai instruction file** — ini perlu diputuskan operator.
   File itu ada (15.877 byte, "Assistant Operating Specification", persona Muse Spark) dan `bundle`
   mengumpulkan instruction file otomatis; ia berbeda dari system prompt Qwen dan tidak boleh
   dipertukarkan dengan prompt.
4. **Jalur yang sah dan belum dijalankan:** operator dapat memperoleh prompt verbatim dengan
   menjalankan Qwen Code dengan `QWEN_WRITE_SYSTEM_MD=<path>` (mekanisme resmi harness, menuliskan
   prompt hasil bangunan ke file), lalu meng-upload file itu lewat `--system-prompt`. Itu tidak
   dilakukan pada run ini karena akan membangkitkan prompt untuk invokasi baru, bukan menangkap apa
   yang sesi build ini benar-benar jalankan, dan karena aturan melarang menyusun ulang.

## 4. Kesimpulan

- Cara upload: **JELAS** — `makefun submit --system-prompt <file>`.
- Teks prompt: **TIDAK ditemukan verbatim** pada mesin ini.
- File ini **bukan** system prompt dan tidak boleh dipakai sebagai `--system-prompt`: menurut
  RULES.txt baris 310, file yang isinya hanya alasan penahanan dihitung sebagai tidak ada.
- Tanpa prompt yang di-upload atau terbawa sesi, entry berisiko **ditolak** `transcripts_run_record`
  (competition.yaml baris 151).
