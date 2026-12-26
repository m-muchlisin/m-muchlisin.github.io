# Papan Jadwal Perkuliahan
## Program Studi Teknik Sipil – Universitas Muhammadiyah Yogyakarta

### 1. Overview

Dashboard jadwal perkuliahan berbasis web untuk menampilkan jadwal harian, status perkuliahan, perubahan ruangan, pembatalan kuliah, dan pengumuman akademik secara otomatis.

**Developer:** Muchlis Muchlisin, PhD

**Website:**
https://m-muchlisin.github.io/jadwal-kuliah/

### 2. Teknologi yang digunakan

- HTML – struktur halaman.
- CSS – desain dan tampilan dashboard.
- JavaScript – filter hari, status kuliah, jam, dan sinkronisasi data.
- Google Sheets – database jadwal perkuliahan.
- Google Apps Script – penghubung spreadsheet dengan dashboard.
- GitHub Pages – hosting website.

### 3. Membuat dan mempublikasikan dashboard

1. Siapkan file `index.html` yang berisi HTML, CSS, dan JavaScript dashboard.
2. Login ke GitHub.
3. Buka repository `m-muchlisin.github.io`.
4. Buat folder `jadwal-kuliah`.
5. Masukkan file `index.html` ke dalam folder tersebut.
6. Simpan perubahan melalui Commit changes.
7. Pastikan GitHub Pages menggunakan branch `main` dan folder `/ (root)` melalui Settings → Pages.
8. Tunggu hingga proses deployment selesai.
9. Buka https://m-muchlisin.github.io/jadwal-kuliah/.

Tahapan ini sudah selesai untuk dashboard saat ini.

### 4. Membuat Google Spreadsheet

1. Login ke Google Drive.
2. Pilih New → Google Sheets.
3. Beri nama spreadsheet, misalnya `Database Jadwal Kuliah Teknik Sipil UMY`.
4. Buka File → Settings.
5. Atur zona waktu menjadi Asia/Jakarta (GMT+07:00).
6. Buat empat sheet dengan nama persis:
   - Jadwal
   - Perubahan
   - Kalender
   - Semester

### 5. Sheet Jadwal

Sheet ini berisi jadwal reguler selama satu semester.

Gunakan nama kolom berikut pada baris pertama:

| id | hari | mulai | selesai | ruang | matakuliah | dosen |
|---|---|---|---|---|---|---|
| J001 | Senin | 08:00 | 09:40 | FT 101 | Matematika Teknik | MCL |
| J002 | Senin | 08:00 | 09:40 | FT 102 | Mekanika Tanah | ARD |
| J003 | Selasa | 10:00 | 11:40 | FT 103 | Teknik Lalu Lintas | MCL |

Ketentuan:

- Setiap jadwal harus memiliki ID unik.
- Nama hari menggunakan bahasa Indonesia.
- Jam menggunakan format HH:mm (24 jam).
- Gunakan kode dosen yang konsisten.
- Jangan mengganti nama kolom tanpa menyesuaikan kode program.

### 6. Sheet Perubahan

Sheet ini mencatat perubahan jadwal pada tanggal tertentu tanpa mengubah jadwal reguler.

| tanggal | id | status | ruang | mulai | selesai | dosen | keterangan |
|---|---|---|---|---|---|---|---|
| 2027-01-11 | J001 | Libur | | | | | Kuliah ditiadakan |
| 2027-01-11 | J002 | Pindah ruang | FT 104 | | | | Pindah dari FT 102 |

Ketentuan:

- Gunakan ID yang sama dengan sheet Jadwal.
- Format tanggal adalah YYYY-MM-DD.
- Status Libur, Batal, atau Dibatalkan akan menandai kuliah sebagai libur.
- Kolom yang tidak mengalami perubahan dapat dikosongkan.
- Perubahan jam atau dosen dapat dimasukkan pada kolom terkait.
- Pastikan tanggal sesuai dengan hari perkuliahan reguler.

### 7. Sheet Kalender

Sheet ini mencatat hari libur dan periode tidak ada perkuliahan.

| mulai | selesai | keterangan |
|---|---|---|
| 2027-02-01 | 2027-02-01 | Libur fakultas |
| 2027-03-08 | 2027-03-12 | Libur akademik |

Tanggal pada tabel merupakan contoh dan harus disesuaikan dengan kalender akademik resmi.

Dashboard akan menandai perkuliahan pada periode tersebut sebagai libur.

### 8. Sheet Semester

Sheet ini menentukan periode aktif perkuliahan.

| mulai | selesai |
|---|---|
| 2027-01-04 | 2027-05-01 |

Sesuaikan dengan tanggal awal dan akhir semester yang sebenarnya.

Di luar periode tersebut, dashboard tidak akan menampilkan jadwal reguler.

### 9. Membuat Google Apps Script

1. Buka spreadsheet yang telah dibuat.
2. Pilih Extensions → Apps Script.
3. Beri nama project `API Jadwal Kuliah Teknik Sipil`.
4. Buka dashboard pada GitHub Pages.
5. Klik Sumber data.
6. Klik Unduh kode Apps Script & petunjuk pengaturan.
7. Buka file `google-apps-script.txt` yang diunduh.
8. Salin bagian kode mulai dari `function doGet()` hingga kurung penutup terakhir.
9. Hapus kode bawaan pada `Code.gs`.
10. Tempelkan kode Apps Script tersebut.
11. Klik Save.

### 10. Deploy Google Apps Script

1. Klik Deploy → New deployment.
2. Pada pilihan tipe deployment, pilih Web app.
3. Isi Description dengan `Jadwal Kuliah API v1`.
4. Pada Execute as, pilih Me.
5. Jika kebijakan universitas mengizinkan publikasi data, pada Who has access pilih Anyone yang mengizinkan akses tanpa login.
6. Klik Deploy.
7. Selesaikan proses otorisasi Google apabila diminta.
8. Salin Web app URL yang diberikan.

Contoh format URL:

https://script.google.com/macros/s/DEPLOYMENT_ID/exec

Gunakan URL berakhiran `/exec`, bukan `/dev`.

Catatan keamanan: endpoint publik hanya boleh berisi informasi jadwal yang memang boleh diakses masyarakat. Jangan memasukkan informasi pribadi mahasiswa, email pribadi, data sensitif, atau catatan internal.

### 11. Menguji API Google Apps Script

1. Buka Web app URL melalui browser.
2. Pastikan browser menampilkan data dalam format JSON.
3. Periksa apakah bagian berikut tersedia:
   - jadwal
   - perubahan
   - kalender
   - semester
4. Uji menggunakan jendela Incognito untuk memastikan endpoint dapat diakses tanpa login apabila dashboard dimaksudkan untuk publik.

Jika JSON tidak muncul, periksa konfigurasi deployment, izin akses, dan nama sheet.

### 12. Menghubungkan dashboard dengan Google Sheets

1. Buka https://m-muchlisin.github.io/jadwal-kuliah/.
2. Klik tombol Sumber data.
3. Tempelkan Web app URL Google Apps Script.
4. Klik Hubungkan.
5. Pastikan indikator berubah dari Data contoh menjadi Google Sheets.
6. Periksa apakah jadwal sesuai dengan spreadsheet.
7. Pastikan tanggal saat pengujian termasuk dalam periode semester aktif.

Dashboard kini menggunakan data Google Sheets dan jam aktual WIB.

URL sumber data disimpan di browser masing-masing. Oleh karena itu, pengaturan ini harus dilakukan pada setiap perangkat yang akan menampilkan dashboard.

### 13. Menguji sinkronisasi otomatis

1. Buka dashboard yang telah terhubung.
2. Buka Google Sheets.
3. Ubah salah satu informasi jadwal.
4. Tunggu sekitar 60 detik selama dashboard terbuka dan perangkat terhubung internet.
5. Pastikan perubahan muncul pada dashboard.
6. Periksa informasi waktu sinkronisasi terakhir.

Perubahan rutin pada spreadsheet tidak memerlukan perubahan kode maupun deployment ulang GitHub Pages.

### 14. Menghubungkan Google Form (opsional)

Google Form dapat digunakan agar dosen dapat mengajukan perubahan jadwal tanpa mengedit spreadsheet utama.

Informasi yang dapat diminta:

- Kode jadwal.
- Tanggal perkuliahan.
- Jenis perubahan.
- Ruangan pengganti.
- Jam pengganti.
- Keterangan.

Hubungkan Google Form dengan spreadsheet, lalu buat mekanisme pemetaan atau persetujuan admin untuk memasukkan respons yang valid ke sheet Perubahan.

Fitur ini perlu dikonfigurasi terlebih dahulu dan tidak otomatis aktif pada dashboard.

### 15. Menampilkan pada layar informasi kampus

1. Nyalakan komputer yang terhubung ke layar informasi.
2. Buka dashboard melalui browser.
3. Hubungkan sumber data Google Sheets.
4. Pilih Hari ini.
5. Klik Layar penuh.
6. Pastikan perangkat tetap terhubung dengan internet.
7. Atur perangkat agar tidak masuk sleep mode selama jam operasional.

Dashboard akan memperbarui status kuliah berdasarkan waktu WIB dan mengambil data terbaru setiap 60 detik.

### 16. Mengedit desain dashboard

1. Login ke GitHub.
2. Buka repository `m-muchlisin.github.io`.
3. Buka folder `jadwal-kuliah`.
4. Pilih `index.html`.
5. Klik Edit this file.
6. Ubah bagian HTML, CSS, atau JavaScript yang diperlukan.
7. Klik Commit changes.
8. Tunggu GitHub Pages menyelesaikan deployment.
9. Buka kembali website untuk memeriksa hasil perubahan.

### 17. Pembagian hak akses

**Administrator website:**
- Mengelola repository GitHub.
- Mengedit kode program.
- Mengelola deployment dan koneksi data.

**Admin program studi:**
- Mendapatkan akses Editor pada Google Sheets.
- Mengelola jadwal, perubahan, dan kalender akademik.

**Dosen:**
- Mengajukan perubahan jadwal melalui Google Form apabila tersedia.

**Mahasiswa dan pengunjung:**
- Melihat informasi jadwal melalui dashboard.
- Tidak memiliki akses penulisan pada GitHub atau spreadsheet tanpa izin.

Spreadsheet utama dapat tetap berstatus Restricted dengan akses edit hanya untuk administrator yang ditunjuk.

### 18. Troubleshooting

| Masalah | Solusi |
|---|---|
| Website 404 | Periksa deployment GitHub Pages dan lokasi index.html |
| Masih menampilkan Data contoh | Hubungkan URL Apps Script melalui Sumber data |
| Gagal terhubung | Periksa URL /exec, izin akses, dan format JSON |
| JSON tidak dapat dimuat meskipun URL benar | Periksa kebijakan akses lintas origin dan konfigurasi Apps Script |
| Jadwal tidak muncul | Periksa nama hari, tanggal, dan periode semester |
| Jam tidak sesuai | Periksa zona waktu spreadsheet dan pastikan bukan mode demo |
| Data tidak berubah | Tunggu sinkronisasi 60 detik dan periksa jaringan |
| Dashboard berubah setelah edit kode | Periksa riwayat commit GitHub jika perlu mengembalikan versi sebelumnya |
| Apps Script telah diedit tetapi API masih sama | Perbarui deployment melalui Manage deployments dengan versi baru |

### 19. Pemeliharaan semester berikutnya

Pada awal setiap semester:

- Perbarui sheet Jadwal.
- Perbarui sheet Semester.
- Perbarui sheet Kalender.
- Arsipkan atau bersihkan perubahan jadwal semester sebelumnya sesuai kebutuhan.
- Uji koneksi dan sinkronisasi dashboard.

Alamat website tidak perlu diubah.

### 20. Referensi

- GitHub Pages: https://docs.github.com/en/pages
- Google Apps Script Web Apps: https://developers.google.com/apps-script/guides/web
