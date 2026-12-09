---
sidebar_label: Pertanyaan Umum
title: Pertanyaan Umum AI Short | Penggunaan, Optimasi, Komersial, dan Privasi Data
description: Apakah AiShort gratis? Apakah prompt berlaku lintas model? Boleh untuk komersial? Panduan ini menjawab 14 pertanyaan umum seputar penggunaan, optimasi, level, lisensi komersial, dan privasi data.
---

# Pertanyaan Umum

## Apakah AiShort adalah generator prompt AI?

Bukan. AiShort adalah perpustakaan templat prompt buatan manusia yang **diseleksi + dirapikan** berdasarkan skenario, bukan alat yang menghasilkan prompt otomatis dengan LLM. Setiap prompt disaring dan dikategorikan berdasarkan tag, lalu dapat disalin sekali klik dan ditempel ke alat chat AI mana pun seperti ChatGPT / Claude / Gemini / DeepSeek. Jika Anda mencari alat "yang menghasilkan prompt otomatis dari kebutuhan", PromptPerfect dan ChatGPT prompt generator adalah jenis produk yang berbeda.

## Apakah AiShort berbayar? Perlukah API Key?

Sepenuhnya gratis — **tidak perlu API Key, tidak perlu mendaftar**. Menjelajah, mencari, dan menyalin prompt tidak memerlukan akun apa pun.

Setelah mendaftar, Anda membuka fitur tambahan seperti koleksi dan urutan seret-lepas, tag kustom, pembuatan dan pengelolaan prompt pribadi, berbagi dan pemberian suara di komunitas, komentar, ekspor data JSON, serta sistem level — tetap gratis. Seluruh kode bersumber terbuka di [GitHub](https://github.com/rockbenben/ChatGPT-Shortcut).

Catatan: AiShort hanya menyediakan prompt; **apakah penggunaan model AI itu sendiri dikenai biaya ditentukan oleh layanan AI yang Anda pakai** (misalnya versi gratis/berbayar ChatGPT, tagihan API, dan sebagainya).

## Berapa banyak prompt yang dikumpulkan? Skenario apa saja yang dicakup?

AiShort sejauh ini mengumpulkan **5000+ prompt**, terbagi dalam dua perpustakaan:

- **Perpustakaan pilihan** — diseleksi manual, diklasifikasikan berdasarkan **25 tag skenario**, diterjemahkan lengkap ke 18 bahasa. Tag: Bantuan Menulis, IT/Pemrograman, Artikel/Laporan, SEO/Pemasaran, Fungsi Perusahaan, Akademik/Guru, Pendidikan/Siswa, Bahasa/Terjemahan, Psikologi/Sosial, Latihan Pikiran, Alat Produktivitas, Terminal/Interpreter, Debat/Pidato, Ulasan/Penilaian, Sains Menarik, Ensiklopedia Kehidupan, Kesehatan Medis, Penasihat Keuangan, Musik dan Seni, Filsafat/Agama, Teks/Kata, Permainan Seru, Konsultan Profesional, dan lain-lain.
- **[Perpustakaan komunitas](./community)** — mayoritas, dengan kontribusi pengguna yang terus bertambah; dapat diurutkan berdasarkan popularitas atau terbaru, mendukung pencarian dan filter; cakupan skenarionya lebih rinci dan luas daripada perpustakaan pilihan.

Jika tidak menemukan yang cocok di perpustakaan pilihan, cari lagi di perpustakaan komunitas.

## Model AI apa yang didukung? Apakah prompt yang sama berlaku lintas model?

Prompt AiShort bersifat universal dan **berlaku di mana pun prompt dapat dimasukkan** — bukan hanya halaman chat, tetapi juga alat pemrograman seperti Cursor, panggilan API, dan agen AI. Berikut model chat yang umum:

- Internasional: ChatGPT, Gemini, Claude, Grok
- Tiongkok: DeepSeek, Tongyi Qianwen, ERNIE Bot, Doubao, Kimi, ChatGLM, iFlytek Spark, Tencent Yuanbao
- Platform API: OpenRouter, SiliconFlow, Groq

Daftar model lebih lengkap ada di [Memulai → Model AI Populer](./getting-started#model-ai-populer).

**Kompatibilitas lintas model**: prompt berbasis teks pada dasarnya tidak terikat pada model tertentu — untuk tugas umum seperti menulis, menerjemahkan, pemrograman, dan tanya jawab, prompt yang sama memberikan hasil efektif di model bahasa besar arus utama, dan setiap prompt AiShort secara default tidak terikat pada model tertentu. Satu-satunya pengecualian adalah prompt pembuatan gambar (Midjourney / Stable Diffusion / DALL·E) yang perlu disesuaikan dengan sintaksisnya masing-masing.

## Mengapa prompt dalam bahasa Inggris?

Model AI memahami bahasa Inggris dengan lebih presisi dan keluarannya lebih stabil. Prompt berbahasa Indonesia juga bisa dipakai, tetapi menjalankan prompt Indonesia yang sama berulang kali menghasilkan variasi yang lebih besar. Untuk keperluan penting, disarankan memakai bahasa Inggris.

> 💡 Ingin jawaban dalam bahasa Indonesia? Tambahkan `respond in Indonesian` di akhir prompt.

## Apakah prompt harus dimasukkan setiap kali?

**Panggilan API**: atur prompt sebagai `system prompt`, maka percakapan berikutnya otomatis mengikutinya.

**Versi web**: jika Anda tidak berganti percakapan, ChatGPT mengingat prompt saat ini. Jika jawaban mulai melenceng, berarti ia "lupa" — cukup tempel ulang.

**Tips kecil**: simpan percakapan yang sering dipakai sebagai bookmark browser, atau simpan prompt yang sering dipakai ke [Koleksi Saya](./my-collection) agar mudah dibuka lain kali.

## Bagaimana memilih prompt yang tepat?

Cari dari arah sebaliknya sesuai keluaran yang Anda inginkan: untuk menulis artikel gunakan tag [`write`](/?tags=write) atau [`article`](/?tags=article); untuk menulis kode gunakan [`code`](/?tags=code) atau [`interpreter`](/?tags=interpreter); untuk menerjemahkan gunakan [`language`](/?tags=language); untuk role-play gunakan [`games`](/?tags=games); jika belum familiar dengan tag, cari langsung dengan kata kunci atau klik "Lainnya" untuk melihat semua tag. Setiap kartu prompt menampilkan popularitas (jumlah salin) — yang lebih banyak disalin biasanya kualitasnya lebih stabil.

## Mengapa prompt yang relevan tidak ditemukan?

Cakupan pencarian beranda adalah **perpustakaan prompt pilihan**; setelah login, koleksi dan prompt kustom Anda juga ikut dicari. Jika tidak ditemukan di beranda, AiShort otomatis mencari lagi di [Prompt komunitas](./community) dan menandai sumber hasil komunitas; Anda juga dapat mencari langsung di halaman komunitas, di sana **tidak perlu login**.

Jika di kedua tempat tetap tidak ditemukan, coba kata kunci yang lebih pendek, atau hapus filter tag terlebih dahulu — tag yang dipilih membatasi cakupan pencarian pada tag tersebut.

## Apa yang harus dilakukan jika AI memberikan informasi palsu?

AI terkadang mengalami "halusinasi" dan mengeluarkan informasi yang tampak masuk akal tetapi sebenarnya salah. Cara menanganinya:

1. **Verifikasi informasi kunci**: terutama data, kutipan, dan kode
2. **Optimasi bertahap**: minta AI memeriksa dan menyempurnakan jawabannya lagi
3. **Verifikasi silang**: verifikasi kesimpulan penting dengan prompt atau model yang berbeda

Prompt yang tepat dapat mengurangi halusinasi AI.

## Bagaimana menyetel prompt yang hasilnya kurang memuaskan?

Jangan langsung mengganti prompt; coba perbaiki dari arah berikut:

1. **Isi variabel dengan lebih spesifik dulu** — lengkapi `[placeholder]` dalam prompt lewat "Isi variabel" di halaman detail, tambahkan detail seperti gaya, panjang, bidang, dan profil pembaca, lalu salin "Salin yang terisi"
2. **Minta AI menyempurnakan**: pada jawaban yang kurang memuaskan, minta "tolong ubah menjadi lebih X" atau "tolong tulis ulang dengan gaya Y"; AI biasanya mendekati tujuan dalam satu atau dua iterasi. Anda juga dapat meminta AI menilai jawabannya sendiri lalu memperbaikinya
3. **Bandingkan dengan model lain**: coba prompt yang sama di model lain (Claude / ChatGPT / Gemini / DeepSeek, dll); setiap model punya keunggulannya sendiri dan perbedaannya bisa cukup besar
4. **Coba komunitas**: di [Prompt komunitas](./community) mungkin ada versi yang lebih cocok — Anda juga dipersilakan membagikan prompt bagus Anda di sana
5. **Umpan balik**: ada masalah atau saran perbaikan? Silakan sampaikan lewat [Umpan Balik](https://www.aishort.top/ind/feedback)

## Bagaimana mencadangkan prompt saya?

1. Masuk ke "**Akun Saya**" → area "Manajemen Data"
2. Klik "**Ekspor Prompt**"; sistem otomatis membuat dan mengunduh file JSON

Ekspor mencakup prompt, koleksi, urutan, dan tag kustom. Untuk memulihkan, klik "Impor Prompt" di "Manajemen Data" atau seret file JSON ke sana (aturan penggabungan lihat [Prompt kustom → Impor Prompt](./user-prompts#mengimpor-prompt)).

> Di versi online, impor hanya memulihkan prompt dan koleksi; bidang urutan dan tag disimpan sebagai cadangan dan tidak menimpa urutan serta tag Anda saat ini.

## Apakah prompt di AiShort boleh dipakai untuk proyek komersial?

Boleh, tetapi bergantung pada lisensinya:

1. Konten dari [Awesome ChatGPT Prompts](https://github.com/f/awesome-chatgpt-prompts) mengikuti **domain publik CC0**, tanpa batasan apa pun
2. Konten yang dibuat AiShort dan kontribusi komunitas secara default memakai lisensi terbuka **CC BY-SA 4.0** — penggunaan komersial, redistribusi, dan adaptasi diizinkan, dengan syarat tetap mencantumkan atribusi AiShort / penulis asli dan membiarkan pihak hilir juga terbuka
3. Hak cipta **konten AI yang dihasilkan dari prompt** mengikuti ketentuan layanan penyedia AI yang Anda pakai (OpenAI / Anthropic / Google, dll.), dan dalam banyak kasus menjadi milik Anda
4. Pengecualiannya adalah sangat sedikit entri yang keterangan kartunya secara eksplisit menyatakan "hanya untuk penggunaan pribadi"

## Bagaimana level naik? Apa gunanya?

Level dihitung otomatis dari **jumlah prompt yang Anda bagikan secara publik ke komunitas**, total 10 level (L0–L9, ditampilkan di halaman sebagai L00–L09); ambangnya dari Penjelajah Pemula hingga Debu Bintang masing-masing 0 / 1 / 3 / 8 / 18 / 35 / 60 / 100 / 160 / 260 prompt.

- Lencana level di atas "Koleksi Saya" di beranda dan halaman [Akun Saya](./account#level-saya) menampilkan level saat ini dan progres naik level
- Level hanyalah tampilan pencapaian komunitas; tidak memengaruhi penggunaan, penyimpanan, atau ekspor prompt

## Apakah menyalin prompt dari AiShort membocorkan data saya?

Tidak. Prompt AiShort dikemas sebagai JSON statis dalam aset situs, dan **tindakan menyalin terjadi sepenuhnya di clipboard lokal browser Anda**.

**Isi yang Anda masukkan ke placeholder kurung siku dan jawaban yang diberikan AI kepada Anda** — semuanya dikirim langsung antara Anda dan platform AI pilihan Anda (ChatGPT / Claude / Gemini / DeepSeek, dll.); AiShort tidak dapat melihatnya.

Perlu dijelaskan: saat menyalin **prompt pilihan**, sebuah **peristiwa penghitungan anonim** (POST `/cards/<id>/copy`) dikirim ke backend, semata-mata untuk menghitung popularitas setiap prompt (angka "jumlah salin" pada kartu). **Hanya ID kartu yang dikirim**, tanpa isi yang Anda masukkan, tanpa informasi pribadi, dan tidak dikaitkan dengan identitas pengguna. Penyalinan prompt komunitas tidak dihitung.

**Setelah login**, hanya daftar koleksi, prompt kustom, dan kontribusi komunitas yang disinkronkan ke backend untuk sinkronisasi antar perangkat, dan dapat diekspor ke JSON kapan saja.

Situs online juga menghitung sumber kunjungan secara anonim (misalnya dari layanan AI mana) dan jumlah tampilan halaman untuk memperbaiki produk, bukan untuk mengidentifikasi individu. Ekstensi browser menyimpan preferensi dan status login di penyimpanan lokal ekstensi, dan tidak membaca konten halaman yang Anda kunjungi. Detail lebih lanjut di [Kebijakan Privasi](../privacy-policy).

## Dokumentasi Terkait

- [Memulai](./getting-started) - Penggunaan dasar
- [Koleksi Saya](./my-collection) - Manajemen koleksi dan tag
- [Prompt komunitas](./community) - Menemukan dan berbagi
- [Manajemen akun](./account) - Login, level, dan manajemen data
