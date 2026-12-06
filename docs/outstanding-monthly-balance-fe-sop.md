# SOP FE — Outstanding Monthly Balance (klik-per-klik)

Halaman: `/admin/report/outstanding-credit` (menu **Outstanding Credit**, permission `outstanding:view`).
Cutoff selalu **WIB 23:59:59** — tertulis di header periode. IDR adalah angka utama; Units pendamping.

## A. Preview / verifikasi (setiap awal bulan, T+1)

1. Klik tab **Snapshot (Outstanding)** → sub-tab **Preview**.
2. Di kartu **Closing month** pilih **Month + Year** periode yang ditutup (misal August 2026).
   - Opsional: isi **Daily preview** (`as_of`) hanya untuk cek harian. Kosongkan untuk kembali ke YYYY-MM.
3. Cek kartu **Closing Snapshot**: angka IDR + units. Ini source of truth — bukan Closing Formula.
4. Scroll ke tabel **Reconciliation**: pastikan baris **Reconciliation Diff = 0** (units & IDR).
   - Merah `≠ 0` → JANGAN kunci bulan. Tooltip: investigasi sweep/cap, jangan auto-koreksi. Tag engineering.
   - Hijau `Reconciled — diff 0` → lanjut ke B.
5. Cek `opening` periode ini ≈ `closing` bulan lalu (rantai `opening(n) = closing(n-1)`).
6. Toggle **IDR / Units** untuk cross-check. Jangan hitung manual `unit × amount`.

## B. Kunci bulan (generate)

1. Pindah ke sub-tab **Export** (judul kartu: **Lock Month — Outstanding Credit**).
2. Pilih **Select Month + Select Year** → klik **Lock Month**.
3. Dialog **"Kunci bulan …?"** muncul:
   - Centang **Tulis ulang (force_regenerate)** hanya bila bulan sudah terkunci dan memang mau tulis ulang.
   - Centang **DRAFT (allow_incomplete)** hanya untuk bulan berjalan yang belum lewat 23:59 akhir bulan.
   - Klik **Generate**, atau **Batal**.
4. Hasil:
   - Sukses → kartu **"Your Reports … Are Ready"** + tombol Download Detail/Summary.
     - Badge **cached** = bulan sudah ada, dikembalikan dari arsip (centang force untuk tulis ulang).
     - Badge **DRAFT incomplete** = arsip sementara; labeli DRAFT di laporan internal.
   - Error **PERIOD_NOT_ENDED** (alert kuning) = bulan berjalan belum berakhir. Pilihan: tunggu T+1 untuk final, atau klik **Generate draft (incomplete)**.
   - Error lain (`VALIDATION_ERROR`/`NO_DATA`/500): toast menampilkan kode BE — perbaiki input / retry / lapor BE.

## C. Histori (locked)

1. Di bawah form Lock Month ada tabel **Previous Reports**.
2. Kolom: Period · Opening · Pembelian · Pemakaian · Net Breakage · Closing · Diff · Files.
   - Baris merah = `diff ≠ 0`, jangan tutup buku.
   - Badge **incomplete** = DRAFT.
3. Download: klik **CSV-S** (summary) / **CSV-D** (detail).
   - Link kedaluwarsa 1 jam — halaman otomatis refresh URL saat diklik. Bila gagal, klik **Refresh** lalu unduh lagi.
4. Paginasi di bawah tabel bila > 10 baris. Filter tahun mengikuti dropdown Year di form.

## D. Larangan FE

- Jangan tampilkan `closing_formula` sebagai saldo akhir.
- Jangan tampilkan `system_adjustment` sebagai pembelian.
- Jangan masukkan `Credit Reserved` ke pemakaian (pemakaian = Recognized only).
- Jangan hitung IDR via `unit × amount` — pakai `*_value_idr` dari BE.

## E. Backfill (sekali saja, bila histori kosong)

Generate per bulan **urut tua → muda** (misal 2026-02 → 2026-09) lewat tab Export, karena `opening(n) = closing(n-1)`. Jangan loncat bulan.
