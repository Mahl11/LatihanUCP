window.MP_UCP3_DATA = {
  nav: [
    { id: "mp-home", label: "🏠 Hub & Jadwal", href: "multiplatform.html" },
    { id: "mp-kasus", label: "💻 8 Studi Kasus + Quiz", href: "multiplatform-kasus.html" },
    { id: "mp-interview", label: "🎤 Interview (20)", href: "multiplatform-interview.html" },
    { id: "back-en", label: "📚 Academic Reading", href: "index.html" }
  ],

  rules: [
    "UCP 3 dikerjakan menggunakan Laptop pribadi di ruang ujian.",
    "Dilarang keras mencontek / kerja sama selama ujian berlangsung.",
    "WAJIB mengikuti Sesi Interview (demo aplikasi + tanya jawab kode langsung dengan penguji).",
    "Cheatsheet: TULIS TANGAN max 2 lembar Folio bolak-balik | JIKA PRINT hanya boleh 1 LEMBAR BOLAK-BALIK (= 2 halaman!). Lebih dari batas akan disita pengawas!",
    "Semua HP wajib dikumpulkan ke meja depan/meja dosen sebelum mulai (ditunggu 10 menit jika jumlah HP belum cocok).",
    "Jadwal mulai: Kelas Pagi 09:10 WIB | Kelas Siang 13:30 WIB.",
    "Di atas meja HANYA boleh ada Laptop dan Cheatsheet.",
    "Durasi pengerjaan ujian: 90 menit."
  ],

  roadmap: [
    {
      id: "blok1",
      time: "Blok 1 (30 mnt) • Sore Ini",
      title: "Print Cheatsheet + Bedah Alur Inti Flask & SQLite",
      items: [
        { id: "c1", text: "Print file CHEATSHEET_UCP3_SIAP_PRINT.pdf tepat 1 lembar bolak-balik (2 halaman saja!)." },
        { id: "c2", text: "Tes jalankan python -B app.py di folder FlaskSQLite_118 — pastikan server & browser terbuka tanpa error." },
        { id: "c3", text: "Pahami alur PRG: Browser GET /add -> Isi Form POST -> Validasi Python -> INSERT + commit() -> redirect(url_for('index'))." }
      ]
    },
    {
      id: "blok2",
      time: "Blok 2 (60 mnt) • Malam Sesi 1",
      title: "Latihan Coding Kasus Validasi + Klasifikasi Warna",
      items: [
        { id: "c4", text: "Buka Tab Kasus 2 (Klinik Kesehatan Mental) — ketik sendiri dari nol hanya sambil melirik cheatsheet kertas." },
        { id: "c5", text: "Uji input salah (NIM kosong, semester 20, jam tidur 0/25, stres desimal 5.5) -> pastikan ditolak & muncul pesan error di HTML." },
        { id: "c6", text: "Kerjakan Kasus 3 (Seleksi Beasiswa) + tambah filter status (?filter=Layak) di halaman utama." }
      ]
    },
    {
      id: "blok3",
      time: "Blok 3 (60 mnt) • Malam Sesi 2",
      title: "Latihan Coding Kasus Hitung Tarif + Update Status 1-Klik",
      items: [
        { id: "c7", text: "Kerjakan Kasus 4 (Laundry Express / Bengkel Servis): hitung total + diskon otomatis + tombol Selesai (/selesai/<id>)." },
        { id: "c8", text: "Kerjakan Kasus 1 (Perpustakaan Buku) atau Kasus 5 (Inventaris / Lost & Found) lengkap dengan Search (?q=... LIKE)." },
        { id: "c9", text: "Pastikan kamu hafal posisi blok /edit/<int:id>, value='{{ row.kolom }}', dan <select> 'selected' di cheatsheet." }
      ]
    },
    {
      id: "blok4",
      time: "Blok 4 (40 mnt) • Malam Akhir / Subuh",
      title: "Drill Quiz 28 Soal Jebakan Kode",
      items: [
        { id: "c10", text: "Selesaikan seluruh 32 soal quiz di halaman 8 Studi Kasus sampai skor minimal 28/32 benar." },
        { id: "c11", text: "Review semua error fatal: lupa commit(), lupa sqlite3.Row, koma (id,), methods=['GET','POST'], & name HTML." }
      ]
    },
    {
      id: "blok5",
      time: "Blok 5 (30 mnt) • Pagi Sebelum Berangkat",
      title: "Simulasi Interview + Kesiapan Perangkat",
      items: [
        { id: "c12", text: "Latih 20 pertanyaan di Simulator Interview sambil menjawab bersuara (minimal tandai 18+ pertanyaan 'Lancar')." },
        { id: "c13", text: "Siapkan folder kosong latihan siap pakai di VS Code, charger laptop penuh, & 1 lembar Cheatsheet di tas." }
      ]
    }
  ],

  cases: [
    {
      id: "klinik",
      badge: "PRIORITAS #1 • REMED UCP2",
      title: "Klinik Kesehatan Mental Kampus",
      source: "REMED UCP2 & KLINIK",
      color: "#dc2626",
      targetMin: 45,
      story: "Klinik kampus butuh aplikasi web Flask + SQLite untuk mencatat skrining stres mahasiswa, memvalidasi input secara ketat, menentukan kategori risiko + warna (Merah/Kuning/Hijau) dengan fungsi aturan bertingkat, serta menampilkan riwayat yang bisa dikelola konselor.",
      schema: "CREATE TABLE IF NOT EXISTS konseling (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama TEXT NOT NULL,\n    nim TEXT NOT NULL,\n    semester INTEGER NOT NULL,\n    jam_tidur REAL NOT NULL,\n    tingkat_stres INTEGER NOT NULL,\n    kecemasan TEXT NOT NULL,\n    hasil TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      reqs: [
        "Input form: Nama (tanpa angka), NIM (angka 5-15 digit), Semester (bulat 1-14), Jam Tidur (angka 1-24), Tingkat Stres (bulat 1-10), Status Kecemasan (<select>: Rendah/Sedang/Tinggi).",
        "Fungsi prediksi_risiko(tidur, stres, kecemasan) return 2 nilai (hasil, warna): stres >= 8 -> ('Risiko Tinggi', '#DC2626'), 5-7 -> ('Risiko Sedang', '#FACC15'), < 5 -> ('Risiko Rendah', '#16A34A').",
        "Jika validasi gagal, HENTIKAN INSERT dan tampilkan pesan error di halaman form.",
        "Halaman riwayat (/) tampilkan tabel + badge warna sesuai hasil, bar cari (?q= nama/NIM), serta tombol Edit & Hapus."
      ],
      appPy: [
        "import sqlite3",
        "from flask import Flask, render_template, request, redirect, url_for",
        "",
        "app = Flask(__name__)",
        "DB_NAME = 'klinik.db'",
        "",
        "def connectdb():",
        "    conn = sqlite3.connect(DB_NAME)",
        "    conn.row_factory = sqlite3.Row",
        "    return conn",
        "",
        "def init_db():",
        "    conn = connectdb()",
        "    conn.execute('''CREATE TABLE IF NOT EXISTS konseling (",
        "        id INTEGER PRIMARY KEY AUTOINCREMENT,",
        "        nama TEXT NOT NULL, nim TEXT NOT NULL, semester INTEGER NOT NULL,",
        "        jam_tidur REAL NOT NULL, tingkat_stres INTEGER NOT NULL,",
        "        kecemasan TEXT NOT NULL, hasil TEXT NOT NULL, warna TEXT NOT NULL)''')",
        "    conn.commit(); conn.close()",
        "",
        "def prediksi_risiko(jam_tidur, tingkat_stres, kecemasan):",
        "    if tingkat_stres >= 8:      return 'Risiko Tinggi', '#DC2626'",
        "    elif 5 <= tingkat_stres <= 7: return 'Risiko Sedang', '#FACC15'",
        "    else:                       return 'Risiko Rendah', '#16A34A'",
        "",
        "@app.route('/')",
        "def index():",
        "    q = request.args.get('q', '').strip()",
        "    conn = connectdb()",
        "    if q:",
        "        rows = conn.execute('SELECT * FROM konseling WHERE nama LIKE ? OR nim LIKE ?', (f'%{q}%', f'%{q}%')).fetchall()",
        "    else:",
        "        rows = conn.execute('SELECT * FROM konseling ORDER BY id DESC').fetchall()",
        "    conn.close()",
        "    return render_template('index.html', rows=rows, q=q)",
        "",
        "@app.route('/add', methods=['GET', 'POST'])",
        "def add():",
        "    if request.method == 'POST':",
        "        nama = request.form.get('nama', '').strip()",
        "        nim = request.form.get('nim', '').strip()",
        "        sem_s = request.form.get('semester', '').strip()",
        "        tidur_s = request.form.get('jam_tidur', '').strip().replace(',', '.')",
        "        stres_s = request.form.get('tingkat_stres', '').strip()",
        "        cemas = request.form.get('kecemasan', '').strip()",
        "        if not nama or any(c.isdigit() for c in nama):",
        "            return render_template('add.html', error='Nama wajib & tanpa angka!')",
        "        if not nim.isdigit() or not (5 <= len(nim) <= 15):",
        "            return render_template('add.html', error='NIM harus angka 5-15 digit!')",
        "        try:",
        "            sem = int(sem_s); tidur = float(tidur_s); stres = int(stres_s)",
        "            assert 1 <= sem <= 14 and 1 <= tidur <= 24 and 1 <= stres <= 10",
        "        except (ValueError, AssertionError):",
        "            return render_template('add.html', error='Semester 1-14, Tidur 1-24, Stres bulat 1-10!')",
        "        if cemas not in ('Rendah', 'Sedang', 'Tinggi'):",
        "            return render_template('add.html', error='Kecemasan wajib dipilih!')",
        "        hasil, warna = prediksi_risiko(tidur, stres, cemas)",
        "        conn = connectdb()",
        "        conn.execute('INSERT INTO konseling (nama,nim,semester,jam_tidur,tingkat_stres,kecemasan,hasil,warna) VALUES (?,?,?,?,?,?,?,?)',",
        "                     (nama, nim, sem, tidur, stres, cemas, hasil, warna))",
        "        conn.commit(); conn.close()",
        "        return redirect(url_for('index'))",
        "    return render_template('add.html')",
        "",
        "@app.route('/delete/<int:id>')",
        "def delete(id):",
        "    conn = connectdb()",
        "    conn.execute('DELETE FROM konseling WHERE id = ?', (id,))",
        "    conn.commit(); conn.close()",
        "    return redirect(url_for('index'))",
        "",
        "if __name__ == '__main__':",
        "    init_db()",
        "    app.run(debug=True)"
      ].join("\n"),
      htmlCode: [
        "<!-- Potongan Badge Warna di templates/index.html -->",
        "<td>",
        "  <span class='badge' style='background:{{ r.warna }};",
        "        color:{% if r.warna == \"#FACC15\" %}#000{% else %}#fff{% endif %};'>",
        "    {{ r.hasil }}",
        "  </span>",
        "</td>",
        "",
        "<!-- Potongan Form di templates/add.html -->",
        "{% if error %}<p class='error'>{{ error }}</p>{% endif %}",
        "<form method='post'>",
        "  <input type='text' name='nama' placeholder='Nama Mahasiswa' required>",
        "  <input type='text' name='nim' placeholder='NIM' required>",
        "  <input type='number' name='semester' min='1' max='14' required>",
        "  <input type='text' name='jam_tidur' placeholder='Jam Tidur (1-24)' required>",
        "  <input type='number' name='tingkat_stres' min='1' max='10' required>",
        "  <select name='kecemasan' required>",
        "    <option value=''>-- Pilih Kecemasan --</option>",
        "    <option value='Rendah'>Rendah</option>",
        "    <option value='Sedang'>Sedang</option>",
        "    <option value='Tinggi'>Tinggi</option>",
        "  </select>",
        "  <button type='submit'>Prediksi & Simpan</button>",
        "</form>"
      ].join("\n"),
      quizzes: [
        {
          q: "User menginput tingkat_stres = '5.5' dari browser (melewati min/max HTML). Apa yang terjadi saat Python menjalankan int('5.5')?",
          opts: [
            "Otomatis dibulatkan menjadi 5 oleh Python",
            "Melempar ValueError sehingga ditangkap blok except & penyimpanan dibatalkan",
            "Tersimpan ke SQLite sebagai teks '5.5'",
            "Flask me-redirect ke halaman / tanpa pesan"
          ],
          ans: 1,
          right: "int('5.5') langsung melempar ValueError di Python sehingga masuk blok except, mengembalikan pesan error ke form dan TIDAK menjalankan INSERT.",
          wrong: [
            "int() pada string desimal '5.5' selalu gagal dengan ValueError, bukan membulatkan.",
            "",
            "Eksekusi berhenti di int() sebelum mencapai conn.execute('INSERT...').",
            "Blok except me-render ulang add.html dengan variabel error, bukan redirect."
          ]
        },
        {
          q: "Mengapa pada badge warna '#FACC15' (kuning) kita memberi kondisi warna teks #000 (hitam) sedangkan merah/hijau memakai #fff (putih)?",
          opts: [
            "Karena Flask melarang teks putih pada elemen span",
            "Agar teks 'Risiko Sedang' tetap kontras & terbaca jelas di atas background kuning terang",
            "Karena SQLite tidak bisa menyimpan warna hitam",
            "Supaya Jinja2 tidak melempar SyntaxError"
          ],
          ans: 1,
          right: "Teks putih di atas kuning terang sulit dibaca; cek {% if r.warna == '#FACC15' %}#000{% else %}#fff{% endif %} menjaga kontras UI.",
          wrong: [
            "Flask tidak mengatur warna CSS.",
            "",
            "SQLite bisa menyimpan string hex apa saja.",
            "Jinja2 tidak punya aturan warna."
          ]
        },
        {
          q: "Jika di form HTML tertulis <input name='jam_tidur'> lalu di Flask kamu menulis request.form['tidur'], error apa yang muncul saat POST?",
          opts: [
            "404 Not Found",
            "405 Method Not Allowed",
            "400 Bad Request / KeyError karena key 'tidur' tidak ada di request.form",
            "sqlite3.OperationalError"
          ],
          ans: 2,
          right: "request.form[...] melempar KeyError (HTTP 400 Bad Request di Flask) jika atribut name='...' di HTML berbeda dengan key di Python.",
          wrong: [
            "404 berarti URL route tidak ditemukan.",
            "405 berarti method GET/POST tidak diizinkan pada decorator @app.route.",
            "",
            "Belum sampai query SQLite karena gagal saat membaca request.form."
          ]
        },
        {
          q: "Setelah fungsi prediksi_risiko(tidur, stres, cemas) mengembalikan ('Risiko Tinggi', '#DC2626'), kenapa kita memanggil return redirect(url_for('index')) alih-alih langsung return render_template('index.html')?",
          opts: [
            "Agar pola PRG (Post-Redirect-Get) mencegah data ter-INSERT dua kali jika browser di-refresh",
            "Karena render_template tidak bisa dipakai di fungsi add()",
            "Karena SQLite hanya menyimpan data setelah redirect dipanggil",
            "Supaya cookie session terhapus otomatis"
          ],
          ans: 0,
          right: "Pola PRG mengalihkan POST menjadi GET '/', sehingga ketika user menekan F5/Refresh browser hanya memuat ulang tabel, bukan mengirim ulang form INSERT.",
          wrong: [
            "",
            "render_template tetap bisa dipakai (misal saat validasi gagal), tapi untuk sukses POST wajib redirect.",
            "Data sudah tersimpan saat conn.commit() dijalankan.",
            "Redirect tidak berhubungan dengan penghapusan cookie."
          ]
        }
      ]
    },
    {
      id: "laundry",
      badge: "PRIORITAS #2 • LAUNDRY / BENGKEL",
      title: "Laundry Express / Servis Bengkel Motor",
      source: "Manajemen Laundry & Bengkel Motor (UCP 2)",
      color: "#0284c7",
      targetMin: 40,
      story: "Aplikasi web kasir/antrean sederhana untuk mencatat order laundry (atau servis motor). Sistem menghitung total biaya otomatis (plus diskon jika berat >= 5 kg), menyimpannya ke SQLite dengan status 'Proses', lalu menyediakan tombol cepat 1-klik 'Selesai' & Edit/Hapus.",
      schema: "CREATE TABLE IF NOT EXISTS laundry (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    pelanggan TEXT NOT NULL,\n    layanan TEXT NOT NULL,\n    berat REAL NOT NULL,\n    total INTEGER NOT NULL,\n    status TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      reqs: [
        "Input: Nama Pelanggan, Layanan (<select>: Reguler 6000/kg, Kilat 10000/kg), Berat (kg, angka > 0 dan <= 100).",
        "Hitung otomatis: subtotal = berat * tarif. Jika berat >= 5 kg, diskon 10% (total = int(subtotal * 0.9)).",
        "Status awal saat masuk = ('Proses', '#FACC15').",
        "Sediakan route @app.route('/selesai/<int:id>') untuk mengubah status menjadi 'Selesai' & warna '#16A34A' tanpa masuk halaman Edit!"
      ],
      appPy: [
        "import sqlite3",
        "from flask import Flask, render_template, request, redirect, url_for",
        "",
        "app = Flask(__name__)",
        "DB_NAME = 'laundry.db'",
        "TARIF = {'Reguler': 6000, 'Kilat': 10000}",
        "",
        "def connectdb():",
        "    conn = sqlite3.connect(DB_NAME)",
        "    conn.row_factory = sqlite3.Row",
        "    return conn",
        "",
        "def init_db():",
        "    conn = connectdb()",
        "    conn.execute('''CREATE TABLE IF NOT EXISTS laundry (",
        "        id INTEGER PRIMARY KEY AUTOINCREMENT, pelanggan TEXT NOT NULL,",
        "        layanan TEXT NOT NULL, berat REAL NOT NULL, total INTEGER NOT NULL,",
        "        status TEXT NOT NULL, warna TEXT NOT NULL)''')",
        "    conn.commit(); conn.close()",
        "",
        "def hitung_total(layanan, berat):",
        "    subtotal = berat * TARIF[layanan]",
        "    if berat >= 5:",
        "        subtotal = subtotal * 0.9",
        "    return int(round(subtotal))",
        "",
        "@app.route('/')",
        "def index():",
        "    conn = connectdb()",
        "    rows = conn.execute('SELECT * FROM laundry ORDER BY id DESC').fetchall()",
        "    conn.close()",
        "    return render_template('index.html', rows=rows)",
        "",
        "@app.route('/add', methods=['GET', 'POST'])",
        "def add():",
        "    if request.method == 'POST':",
        "        pelanggan = request.form.get('pelanggan', '').strip()",
        "        layanan = request.form.get('layanan', '').strip()",
        "        berat_s = request.form.get('berat', '').strip().replace(',', '.')",
        "        if not pelanggan or layanan not in TARIF:",
        "            return render_template('add.html', error='Pelanggan & layanan wajib diisi!')",
        "        try:",
        "            berat = float(berat_s)",
        "            assert 0 < berat <= 100",
        "        except (ValueError, AssertionError):",
        "            return render_template('add.html', error='Berat harus angka 0.1 - 100!')",
        "        total = hitung_total(layanan, berat)",
        "        conn = connectdb()",
        "        conn.execute('INSERT INTO laundry (pelanggan,layanan,berat,total,status,warna) VALUES (?,?,?,?,?,?)',",
        "                     (pelanggan, layanan, berat, total, 'Proses', '#FACC15'))",
        "        conn.commit(); conn.close()",
        "        return redirect(url_for('index'))",
        "    return render_template('add.html')",
        "",
        "@app.route('/selesai/<int:id>')",
        "def selesai(id):",
        "    conn = connectdb()",
        "    conn.execute(\"UPDATE laundry SET status='Selesai', warna='#16A34A' WHERE id=?\", (id,))",
        "    conn.commit(); conn.close()",
        "    return redirect(url_for('index'))",
        "",
        "@app.route('/delete/<int:id>')",
        "def delete(id):",
        "    conn = connectdb()",
        "    conn.execute('DELETE FROM laundry WHERE id = ?', (id,))",
        "    conn.commit(); conn.close()",
        "    return redirect(url_for('index'))",
        "",
        "if __name__ == '__main__':",
        "    init_db()",
        "    app.run(debug=True)"
      ].join("\n"),
      htmlCode: [
        "<!-- Di index.html untuk tombol aksi 1-klik Selesai & Format Rupiah -->",
        "<td>Rp {{ '{:,}'.format(r.total).replace(',', '.') }}</td>",
        "<td>",
        "  {% if r.status != 'Selesai' %}",
        "    <a href=\"{{ url_for('selesai', id=r.id) }}\" class='btn ok'>Selesai</a>",
        "  {% endif %}",
        "  <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger'>Hapus</a>",
        "</td>"
      ].join("\n"),
      quizzes: [
        {
          q: "Pada route /selesai/<int:id>, setelah menjalankan conn.execute(\"UPDATE laundry SET status='Selesai' WHERE id=?\", (id,)), perubahan status tidak pernah muncul saat kembali ke '/'. Apa penyebab utamanya?",
          opts: [
            "Tipe data status harus INTEGER bukan TEXT",
            "Lupa memanggil conn.commit() sebelum conn.close()",
            "Harus memakai method POST untuk UPDATE",
            "Harus memanggil init_db() ulang di dalam fungsi selesai()"
          ],
          ans: 1,
          right: "Tanpa conn.commit(), transaksi UPDATE di SQLite otomatis di-rollback saat koneksi ditutup (conn.close()).",
          wrong: [
            "Status 'Selesai' memang bertipe TEXT.",
            "",
            "GET link ke /selesai/<id> tetap bisa mengeksekusi SQL UPDATE selama commit() dipanggil.",
            "init_db() hanya membuat tabel jika belum ada."
          ]
        },
        {
          q: "Mengapa pada conn.execute('DELETE FROM laundry WHERE id=?', (id,)) wajib menuliskan koma setelah id di dalam kurung (id,)?",
          opts: [
            "Supaya SQLite menghapus lebih dari satu baris sekaligus",
            "Agar Python membacanya sebagai tuple 1-elemen, karena (id) saja hanya dianggap integer biasa dan memicu TypeError",
            "Karena Flask mewajibkan trailing comma di semua argumen",
            "Supaya id otomatis bertipe string"
          ],
          ans: 1,
          right: "conn.execute() mewajibkan argumen parameter berupa sequence/tuple. (5) adalah int, sedangkan (5,) adalah tuple berisi 1 int.",
          wrong: [
            "Tetap menghapus 1 baris sesuai WHERE id = ?.",
            "",
            "Hanya berlaku untuk syntax tuple 1-elemen di Python.",
            "id tetap integer sesuai <int:id>."
          ]
        },
        {
          q: "Pelanggan memilih layanan 'Kilat' (10.000/kg) dengan berat 5 kg. Berapa nilai 'total' yang tersimpan oleh fungsi hitung_total()?",
          opts: [
            "50000",
            "45000",
            "30000",
            "27000"
          ],
          ans: 1,
          right: "Subtotal = 5 * 10000 = 50000. Karena berat >= 5 memenuhi syarat diskon 10%, total = 50000 * 0.9 = 45000.",
          wrong: [
            "Lupa menghitung potongan diskon 10% untuk berat >= 5.",
            "",
            "Itu tarif Reguler tanpa diskon.",
            "Itu tarif Reguler (30000) dengan diskon 10%."
          ]
        },
        {
          q: "Apa fungsi tombol '{% if r.status != \"Selesai\" %}' sebelum menampilkan link /selesai/<id> di index.html?",
          opts: [
            "Menghapus baris transaksi yang sudah selesai dari database",
            "Menyembunyikan tombol Selesai pada baris yang statusnya sudah 'Selesai'",
            "Memaksa user masuk ke halaman /edit terlebih dahulu",
            "Mengubah warna seluruh halaman menjadi hijau"
          ],
          ans: 1,
          right: "Jinja2 {% if %} mengecek tiap baris: jika statusnya sudah 'Selesai', tombol 'Selesai' tidak perlu ditampilkan lagi di kolom Aksi.",
          wrong: [
            "Tidak menyentuh database; hanya mengontrol tampilan HTML.",
            "",
            "Tidak berhubungan dengan route /edit.",
            "Hanya mengontrol render tag <a>."
          ]
        }
      ]
    },
    {
      id: "buku",
      badge: "MODUL 15 + UCP 2",
      title: "Perpustakaan & Peminjaman Buku",
      source: "FlaskSQLite_118 & UCP 2 / PEMINJAMAN BUKU",
      color: "#15803d",
      targetMin: 40,
      story: "Gabungan persis antara Modul Praktikum 15 (FlaskSQLite_118: Daftar Buku + Card/Tabel + Add + Edit + Delete) dengan tambahan kasus UCP 2 (Peminjam, Durasi Pinjam -> Prioritas, Status Tersedia/Dipinjam, dan Tombol Kembalikan).",
      schema: "CREATE TABLE IF NOT EXISTS buku (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    judul TEXT NOT NULL,\n    penulis TEXT NOT NULL,\n    peminjam TEXT NOT NULL,\n    durasi INTEGER NOT NULL,\n    prioritas TEXT NOT NULL,\n    status TEXT NOT NULL\n);",
      reqs: [
        "Form tambah/edit: Judul, Penulis, Peminjam (atau '-' jika belum dipinjam), Durasi hari (integer >= 0).",
        "Aturan prioritas durasi: durasi >= 8 -> 'Prioritas Rendah', 5 <= durasi <= 7 -> 'Prioritas Sedang', < 5 -> 'Prioritas Tinggi'.",
        "Route /kembali/<int:id> mengubah status = 'Tersedia' dan peminjam = '-'.",
        "Halaman /edit/<int:id>: jika ID tidak ada di database, kembalikan 'Buku tidak ditemukan', 404."
      ],
      appPy: [
        "import sqlite3",
        "from flask import Flask, render_template, request, redirect, url_for",
        "",
        "app = Flask(__name__)",
        "DB_NAME = 'perpustakaan.db'",
        "",
        "def connectdb():",
        "    conn = sqlite3.connect(DB_NAME)",
        "    conn.row_factory = sqlite3.Row",
        "    return conn",
        "",
        "def init_db():",
        "    conn = connectdb()",
        "    conn.execute('''CREATE TABLE IF NOT EXISTS buku (",
        "        id INTEGER PRIMARY KEY AUTOINCREMENT, judul TEXT NOT NULL,",
        "        penulis TEXT NOT NULL, peminjam TEXT NOT NULL, durasi INTEGER NOT NULL,",
        "        prioritas TEXT NOT NULL, status TEXT NOT NULL)''')",
        "    conn.commit(); conn.close()",
        "",
        "def cek_prioritas(durasi):",
        "    if durasi >= 8: return 'Prioritas Rendah'",
        "    elif 5 <= durasi <= 7: return 'Prioritas Sedang'",
        "    return 'Prioritas Tinggi'",
        "",
        "@app.route('/')",
        "def index():",
        "    conn = connectdb()",
        "    books = conn.execute('SELECT * FROM buku ORDER BY id DESC').fetchall()",
        "    conn.close()",
        "    return render_template('index.html', books=books)",
        "",
        "@app.route('/add', methods=['GET', 'POST'])",
        "def add():",
        "    if request.method == 'POST':",
        "        judul = request.form.get('judul', '').strip()",
        "        penulis = request.form.get('penulis', '').strip()",
        "        peminjam = request.form.get('peminjam', '').strip() or '-'",
        "        durasi_s = request.form.get('durasi', '').strip()",
        "        if not judul or not penulis or not durasi_s.isdigit():",
        "            return render_template('add.html', error='Judul, penulis, & durasi angka wajib valid!')",
        "        durasi = int(durasi_s)",
        "        prio = cek_prioritas(durasi)",
        "        status = 'Tersedia' if peminjam == '-' else 'Dipinjam'",
        "        conn = connectdb()",
        "        conn.execute('INSERT INTO buku (judul,penulis,peminjam,durasi,prioritas,status) VALUES (?,?,?,?,?,?)',",
        "                     (judul, penulis, peminjam, durasi, prio, status))",
        "        conn.commit(); conn.close()",
        "        return redirect(url_for('index'))",
        "    return render_template('add.html')",
        "",
        "@app.route('/edit/<int:id>', methods=['GET', 'POST'])",
        "def edit(id):",
        "    conn = connectdb()",
        "    book = conn.execute('SELECT * FROM buku WHERE id = ?', (id,)).fetchone()",
        "    if not book:",
        "        conn.close(); return 'Buku tidak ditemukan', 404",
        "    if request.method == 'POST':",
        "        judul = request.form.get('judul', '').strip()",
        "        penulis = request.form.get('penulis', '').strip()",
        "        peminjam = request.form.get('peminjam', '').strip() or '-'",
        "        durasi_s = request.form.get('durasi', '').strip()",
        "        if not judul or not penulis or not durasi_s.isdigit():",
        "            conn.close(); return render_template('edit.html', book=book, error='Input invalid!')",
        "        durasi = int(durasi_s)",
        "        conn.execute('UPDATE buku SET judul=?,penulis=?,peminjam=?,durasi=?,prioritas=?,status=? WHERE id=?',",
        "                     (judul, penulis, peminjam, durasi, cek_prioritas(durasi), 'Tersedia' if peminjam=='-' else 'Dipinjam', id))",
        "        conn.commit(); conn.close()",
        "        return redirect(url_for('index'))",
        "    conn.close()",
        "    return render_template('edit.html', book=book)",
        "",
        "@app.route('/kembali/<int:id>')",
        "def kembali(id):",
        "    conn = connectdb()",
        "    conn.execute(\"UPDATE buku SET status='Tersedia', peminjam='-' WHERE id=?\", (id,))",
        "    conn.commit(); conn.close()",
        "    return redirect(url_for('index'))",
        "",
        "@app.route('/delete/<int:id>')",
        "def delete(id):",
        "    conn = connectdb()",
        "    conn.execute('DELETE FROM buku WHERE id = ?', (id,))",
        "    conn.commit(); conn.close()",
        "    return redirect(url_for('index'))",
        "",
        "if __name__ == '__main__':",
        "    init_db()",
        "    app.run(host='0.0.0.0', port=6001, debug=True)"
      ].join("\n"),
      htmlCode: [
        "<!-- Di templates/edit.html pastikan URL action atau method POST benar + value terisi -->",
        "<form method='post'>",
        "  <label>Judul:</label><input type='text' name='judul' value='{{ book.judul }}' required>",
        "  <label>Penulis:</label><input type='text' name='penulis' value='{{ book.penulis }}' required>",
        "  <label>Peminjam:</label><input type='text' name='peminjam' value='{{ book.peminjam }}'>",
        "  <label>Durasi:</label><input type='number' name='durasi' value='{{ book.durasi }}' required>",
        "  <button type='submit'>Update</button>",
        "</form>"
      ].join("\n"),
      quizzes: [
        {
          q: "Lihat bug klasik dari kode UCP 2 lama: `elif durasi <= 7 - 5:` padahal maksudnya rentang 5 sampai 7. Penulisan Python yang benar untuk rentang 5 sampai 7 adalah...",
          opts: [
            "elif durasi == 5 - 7:",
            "elif 5 <= durasi <= 7:",
            "elif durasi >= 5 or durasi <= 7:",
            "elif durasi in (5, 7):"
          ],
          ans: 1,
          right: "5 <= durasi <= 7 (atau durasi >= 5 and durasi <= 7) memeriksa angka 5, 6, 7 dengan benar.",
          wrong: [
            "5 - 7 dievaluasi menjadi -2.",
            "",
            "Operator 'or' membuat SEMUA angka bernilai True.",
            "(5, 7) hanya mengecek angka 5 dan 7 saja, melewati 6."
          ]
        },
        {
          q: "Pada fungsi edit(id), mengapa kita perlu `if not book: conn.close(); return 'Buku tidak ditemukan', 404`?",
          opts: [
            "Jika ID URL seperti /edit/999 tidak ada di DB, fetchone() mengembalikan None; tanpa pengecekan ini template edit.html akan crash AttributeError saat akses book.judul",
            "Supaya SQLite menghapus data buku yang kosong",
            "Karena Flask wajib mengembalikan kode 404 setelah UPDATE",
            "Agar browser berpindah ke route /add"
          ],
          ans: 0,
          right: "fetchone() menghasilkan None ketika baris tidak ditemukan. Guard 404 mencegah server crash saat merender {{ book.judul }}.",
          wrong: [
            "",
            "Query di sini adalah SELECT, tidak menghapus data.",
            "Setelah UPDATE kita melakukan redirect (302), bukan 404.",
            "Mengembalikan status HTTP 404 Not Found ke browser."
          ]
        },
        {
          q: "Pada FlaskSQLite_118 (Modul 15), jika user menjalankan `python app.py` dengan `host='0.0.0.0', port=6001`, apa artinya host='0.0.0.0'?",
          opts: [
            "Server mati dan tidak menerima koneksi",
            "Server mendengarkan di semua antarmuka jaringan (bisa diakses lewat localhost maupun IP LAN seperti 192.168.1.x:6001)",
            "Database books.db berubah menjadi online server MySQL",
            "Flask menonaktifkan validasi HTML"
          ],
          ans: 1,
          right: "host='0.0.0.0' membuat server Flask terbuka untuk localhost sekaligus perangkat lain di jaringan lokal (LAN/Raspberry Pi) pada port 6001.",
          wrong: [
            "Kebalikannya, 0.0.0.0 membuka akses ke semua network interface lokal.",
            "",
            "Tetap memakai database file lokal SQLite.",
            "Tidak berpengaruh pada HTML."
          ]
        },
        {
          q: "Di index.html tertulis <a href=\"{{ url_for('edit', id=b.id) }}\">. Apa yang dihasilkan Flask saat dirender untuk buku id=3?",
          opts: [
            "edit.html?id=3",
            "/edit/3",
            "/edit/<int:3>",
            "{{ edit/3 }}"
          ],
          ans: 1,
          right: "url_for('edit', id=b.id) otomatis membentuk URL path sesuai definisi @app.route('/edit/<int:id>'), yaitu '/edit/3'.",
          wrong: [
            "Parameter <int:id> masuk ke path URL, bukan query string.",
            "",
            "Placeholder <int:id> diganti nilainya menjadi /edit/3.",
            "Sintaks {{ }} dievaluasi di server menjadi string URL."
          ]
        }
      ]
    },
    {
      id: "beasiswa",
      badge: "KLASIFIKASI & FILTER",
      title: "Seleksi Beasiswa / Bantuan Sosial",
      source: "Pendataan Penerima Bantuan Sosial (UCP 2)",
      color: "#6d28d9",
      targetMin: 35,
      story: "Aplikasi web untuk menyeleksi kelayakan penerima bantuan/beasiswa berdasarkan penghasilan orang tua dan jumlah tanggungan, lengkap dengan filter tombol ('Semua', 'Layak', 'Tidak Layak') dan rekap total penerima layak.",
      schema: "CREATE TABLE IF NOT EXISTS penerima (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama TEXT NOT NULL,\n    penghasilan INTEGER NOT NULL,\n    tanggungan INTEGER NOT NULL,\n    hasil TEXT NOT NULL\n);",
      reqs: [
        "Input: Nama, Penghasilan per bulan (integer >= 0), Jumlah Tanggungan (integer >= 0).",
        "Aturan seleksi: 'Layak' jika penghasilan <= 3000000 AND tanggungan >= 2, selain itu 'Tidak Layak'.",
        "Halaman '/' mendukung filter GET ?filter=Layak atau ?filter=Tidak Layak, plus menampilkan angka total pendaftar & jumlah Layak."
      ],
      appPy: [
        "import sqlite3",
        "from flask import Flask, render_template, request, redirect, url_for",
        "",
        "app = Flask(__name__)",
        "DB_NAME = 'beasiswa.db'",
        "",
        "def connectdb():",
        "    conn = sqlite3.connect(DB_NAME)",
        "    conn.row_factory = sqlite3.Row",
        "    return conn",
        "",
        "def init_db():",
        "    conn = connectdb()",
        "    conn.execute('''CREATE TABLE IF NOT EXISTS penerima (",
        "        id INTEGER PRIMARY KEY AUTOINCREMENT, nama TEXT NOT NULL,",
        "        penghasilan INTEGER NOT NULL, tanggungan INTEGER NOT NULL, hasil TEXT NOT NULL)''')",
        "    conn.commit(); conn.close()",
        "",
        "@app.route('/')",
        "def index():",
        "    flt = request.args.get('filter', '').strip()",
        "    conn = connectdb()",
        "    if flt in ('Layak', 'Tidak Layak'):",
        "        rows = conn.execute('SELECT * FROM penerima WHERE hasil=? ORDER BY id DESC', (flt,)).fetchall()",
        "    else:",
        "        rows = conn.execute('SELECT * FROM penerima ORDER BY id DESC').fetchall()",
        "    jml_layak = conn.execute(\"SELECT COUNT(*) FROM penerima WHERE hasil='Layak'\").fetchone()[0]",
        "    conn.close()",
        "    return render_template('index.html', rows=rows, flt=flt, jml_layak=jml_layak)",
        "",
        "@app.route('/add', methods=['GET', 'POST'])",
        "def add():",
        "    if request.method == 'POST':",
        "        nama = request.form.get('nama', '').strip()",
        "        gaji_s = request.form.get('penghasilan', '').strip()",
        "        tgg_s = request.form.get('tanggungan', '').strip()",
        "        if not nama or not gaji_s.isdigit() or not tgg_s.isdigit():",
        "            return render_template('add.html', error='Nama, penghasilan & tanggungan angka wajib diisi!')",
        "        gaji = int(gaji_s); tgg = int(tgg_s)",
        "        hasil = 'Layak' if (gaji <= 3000000 and tgg >= 2) else 'Tidak Layak'",
        "        conn = connectdb()",
        "        conn.execute('INSERT INTO penerima (nama,penghasilan,tanggungan,hasil) VALUES (?,?,?,?)', (nama, gaji, tgg, hasil))",
        "        conn.commit(); conn.close()",
        "        return redirect(url_for('index'))",
        "    return render_template('add.html')",
        "",
        "@app.route('/delete/<int:id>')",
        "def delete(id):",
        "    conn = connectdb()",
        "    conn.execute('DELETE FROM penerima WHERE id = ?', (id,))",
        "    conn.commit(); conn.close()",
        "    return redirect(url_for('index'))",
        "",
        "if __name__ == '__main__':",
        "    init_db(); app.run(debug=True)"
      ].join("\n"),
      htmlCode: [
        "<!-- Filter link & Statistik di templates/index.html -->",
        "<p>Total Penerima Layak: <strong>{{ jml_layak }}</strong> orang</p>",
        "<div>",
        "  <a href=\"{{ url_for('index') }}\" class='btn'>Semua</a>",
        "  <a href=\"{{ url_for('index', filter='Layak') }}\" class='btn ok'>Layak</a>",
        "  <a href=\"{{ url_for('index', filter='Tidak Layak') }}\" class='btn danger'>Tidak Layak</a>",
        "</div>"
      ].join("\n"),
      quizzes: [
        {
          q: "Pendaftar A berpenghasilan 2.500.000 dengan 1 tanggungan. Bagaimana hasil seleksi dari aturan `(gaji <= 3000000 and tgg >= 2)`?",
          opts: [
            "Layak karena gaji di bawah 3 juta",
            "Tidak Layak karena syarat kedua (tanggungan >= 2) bernilai False dan memakai operator AND",
            "Error TypeError",
            "Layak jika pakai tombol Edit"
          ],
          ans: 1,
          right: "Operator AND mengharuskan KEDUA syarat bernilai True. True and False menghasilkan False -> 'Tidak Layak'.",
          wrong: [
            "Kondisi tanggungan >= 2 juga harus terpenuhi.",
            "",
            "Keduanya integer valid, tidak ada TypeError.",
            "Aturan Edit harus sama persis dengan Add."
          ]
        },
        {
          q: "Untuk membaca parameter URL `/ ?filter=Layak` di dalam fungsi `def index():`, objek Flask apa yang dipakai?",
          opts: [
            "request.form.get('filter')",
            "request.args.get('filter')",
            "request.url.get('filter')",
            "url_for('filter')"
          ],
          ans: 1,
          right: "Query string URL (?filter=...) pada request GET selalu dibaca dengan request.args.get(...), sedangkan request.form untuk body POST.",
          wrong: [
            "request.form membaca data body POST, bukan URL query string GET.",
            "",
            "request.url adalah string URL mentah.",
            "url_for() adalah fungsi pembuat URL, bukan pembaca input."
          ]
        },
        {
          q: "Mengapa pada baris `jml_layak = conn.execute(\"SELECT COUNT(*) ...\").fetchone()[0]` kita menambah `[0]`?",
          opts: [
            "Karena fetchone() mengembalikan baris (Row/tuple) berisi 1 kolom hasil COUNT(*), jadi [0] mengambil nilai angkanya",
            "Supaya SQLite menghapus baris index 0",
            "Untuk mengubah hasil menjadi float",
            "Agar menampilkan 'Layak' saja"
          ],
          ans: 0,
          right: "fetchone() mengembalikan object Row seperti (5,), sehingga [0] mengekstrak integer jumlah 5 untuk dicetak di HTML.",
          wrong: [
            "",
            "Index [0] hanya membaca elemen pertama dari hasil query.",
            "COUNT(*) sudah bertipe integer.",
            "Query COUNT hanya mengembalikan jumlah baris."
          ]
        },
        {
          q: "Pada input angka integer non-negatif seperti penghasilan '3000000', kelebihan apa jika memakai `.isdigit()` vs `int()` tanpa try-except?",
          opts: [
            "'-5000'.isdigit() bernilai False sehingga langsung menolak minus sekaligus huruf tanpa crash ValueError",
            "'.isdigit()' mengizinkan koma dan titik",
            "'.isdigit()' otomatis memanggil conn.commit()",
            "int('abc') lebih aman tanpa try-except"
          ],
          ans: 0,
          right: "string.isdigit() hanya True jika semua karakter angka 0-9; tanda '-', huruf, atau kosong langsung False tanpa melempar exception.",
          wrong: [
            "",
            "Untuk angka desimal (koma/titik) gunakan float() di dalam try-except ValueError.",
            "isdigit() murni method string Python.",
            "int('abc') tanpa try-except akan menyebabkan crash 500 Internal Server Error."
          ]
        }
      ]
    },
    {
      id: "inventaris",
      badge: "INVENTARIS / LOST & FOUND",
      title: "Inventaris Lab & Lost & Found Kampus",
      source: "LATIHAN UCP 2 & Lost & Found",
      color: "#c2410c",
      targetMin: 40,
      story: "Sistem pencatatan inventaris perangkat laboratorium atau barang temuan kampus. Saat data masuk, status otomatis diset 'Tersedia' / 'Belum Diambil' dan nama peminjam/pengambil diisi '-'. Konselor/admin dapat meminjamkan/menyerahkan barang ke mahasiswa lewat form kecil atau halaman aksi.",
      schema: "CREATE TABLE IF NOT EXISTS barang (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama_barang TEXT NOT NULL,\n    lokasi TEXT NOT NULL,\n    tanggal TEXT NOT NULL,\n    status TEXT NOT NULL,\n    pengambil TEXT NOT NULL\n);",
      reqs: [
        "Input tambah: Nama Barang, Lokasi Temu / Kategori, Tanggal (<input type='date'>).",
        "Otomatis saat INSERT: status = 'Belum Diambil', pengambil = '-'.",
        "Route POST /ambil/<int:id> menerima nama pengambil dari form mini di tabel, validasi tidak kosong, lalu UPDATE status='Sudah Diambil' & pengambil=nama."
      ],
      appPy: [
        "import sqlite3",
        "from flask import Flask, render_template, request, redirect, url_for",
        "",
        "app = Flask(__name__)",
        "DB_NAME = 'lost_found.db'",
        "",
        "def connectdb():",
        "    conn = sqlite3.connect(DB_NAME)",
        "    conn.row_factory = sqlite3.Row",
        "    return conn",
        "",
        "def init_db():",
        "    conn = connectdb()",
        "    conn.execute('''CREATE TABLE IF NOT EXISTS barang (",
        "        id INTEGER PRIMARY KEY AUTOINCREMENT, nama_barang TEXT NOT NULL,",
        "        lokasi TEXT NOT NULL, tanggal TEXT NOT NULL,",
        "        status TEXT NOT NULL, pengambil TEXT NOT NULL)''')",
        "    conn.commit(); conn.close()",
        "",
        "@app.route('/')",
        "def index():",
        "    conn = connectdb()",
        "    rows = conn.execute('SELECT * FROM barang ORDER BY id DESC').fetchall()",
        "    conn.close()",
        "    return render_template('index.html', rows=rows)",
        "",
        "@app.route('/add', methods=['GET', 'POST'])",
        "def add():",
        "    if request.method == 'POST':",
        "        nama = request.form.get('nama_barang', '').strip()",
        "        lokasi = request.form.get('lokasi', '').strip()",
        "        tgl = request.form.get('tanggal', '').strip()",
        "        if not nama or not lokasi or not tgl:",
        "            return render_template('add.html', error='Semua data barang wajib diisi!')",
        "        conn = connectdb()",
        "        conn.execute('INSERT INTO barang (nama_barang,lokasi,tanggal,status,pengambil) VALUES (?,?,?,?,?)',",
        "                     (nama, lokasi, tgl, 'Belum Diambil', '-'))",
        "        conn.commit(); conn.close()",
        "        return redirect(url_for('index'))",
        "    return render_template('add.html')",
        "",
        "@app.route('/ambil/<int:id>', methods=['POST'])",
        "def ambil(id):",
        "    pengambil = request.form.get('pengambil', '').strip()",
        "    if pengambil:",
        "        conn = connectdb()",
        "        conn.execute(\"UPDATE barang SET status='Sudah Diambil', pengambil=? WHERE id=?\", (pengambil, id))",
        "        conn.commit(); conn.close()",
        "    return redirect(url_for('index'))",
        "",
        "@app.route('/delete/<int:id>')",
        "def delete(id):",
        "    conn = connectdb()",
        "    conn.execute('DELETE FROM barang WHERE id = ?', (id,))",
        "    conn.commit(); conn.close()",
        "    return redirect(url_for('index'))",
        "",
        "if __name__ == '__main__':",
        "    init_db(); app.run(debug=True)"
      ].join("\n"),
      htmlCode: [
        "<!-- Form mini di dalam baris tabel index.html untuk serah terima barang -->",
        "<td>",
        "  {% if r.status == 'Belum Diambil' %}",
        "  <form method='post' action=\"{{ url_for('ambil', id=r.id) }}\" style='display:flex;gap:4px;'>",
        "    <input type='text' name='pengambil' placeholder='Nama pengambil' required>",
        "    <button type='submit' class='btn ok'>Ambil</button>",
        "  </form>",
        "  {% else %}",
        "    Diambil: <b>{{ r.pengambil }}</b>",
        "  {% endif %}",
        "</td>"
      ].join("\n"),
      quizzes: [
        {
          q: "Di index.html ada form mini `<form method='post' action=\"{{ url_for('ambil', id=r.id) }}\">`, sementara di app.py hanya tertulis `@app.route('/ambil/<int:id>')` tanpa `methods=['POST']`. Apa yang terjadi saat submit?",
          opts: [
            "Tetap berhasil menyimpan",
            "Muncul error 405 Method Not Allowed karena secara default @app.route hanya menerima GET",
            "Muncul error 404 Not Found",
            "HTML otomatis mengubah method jadi GET"
          ],
          ans: 1,
          right: "Default decorator @app.route hanya mengizinkan method GET. Form POST menuju route itu akan ditolak Flask dengan status 405 Method Not Allowed.",
          wrong: [
            "Pasti ditolak dengan kode HTTP 405.",
            "",
            "Route-nya ada (/ambil/1), hanya method-nya yang ditolak.",
            "Browser tetap mengirim POST sesuai atribut method='post'."
          ]
        },
        {
          q: "Mengapa saat menambah barang baru di /add, form tidak perlu input 'status' dan 'pengambil' dari user?",
          opts: [
            "Karena kolom tersebut opsional di SQLite meskipun tertulis NOT NULL",
            "Karena nilai default ('Belum Diambil', '-') diisi langsung oleh logika server Flask saat INSERT",
            "Karena HTML otomatis mengisi tanda '-'",
            "Karena SQLite mengisi string acak jika kosong"
          ],
          ans: 1,
          right: "Kolom punya constraint NOT NULL, sehingga server app.py langsung menetapkan status awal yang konsisten ('Belum Diambil', '-') saat INSERT.",
          wrong: [
            "NOT NULL mewajibkan ada nilai; kalau tidak dikirim Python akan terjadi sqlite3.IntegrityError.",
            "",
            "HTML tidak mengirim field yang tidak ada.",
            "SQLite akan melempar error jika NOT NULL tidak diisi."
          ]
        },
        {
          q: "Apa tipe input HTML bawaan paling rapi untuk mengisi kolom tanggal temuan barang tanpa mengetik format manual?",
          opts: [
            "<input type='text'>",
            "<input type='date'>",
            "<input type='datetime'>",
            "<select type='date'>"
          ],
          ans: 1,
          right: "<input type='date' name='tanggal' required> memunculkan date-picker kalender bawaan browser dan mengirim string 'YYYY-MM-DD'.",
          wrong: [
            "Harus ketik tanggal manual, rawan salah format.",
            "",
            "Bukan tipe input standar modern (biasanya date / datetime-local).",
            "<select> tidak memiliki atribut type='date'."
          ]
        },
        {
          q: "Jika database lost_found.db sudah pernah terlanjur dibuat dengan 4 kolom, lalu kamu mengedit CREATE TABLE di init_db() menambah kolom ke-5 'kategori', kenapa muncul OperationalError: table barang has no column named kategori?",
          opts: [
            "Karena CREATE TABLE IF NOT EXISTS tidak mengubah struktur tabel yang sudah terlanjur ada di file .db lama",
            "Karena SQLite hanya mendukung maksimal 4 kolom",
            "Karena kurang tanda koma setelah IF NOT EXISTS",
            "Karena port Flask bukan 6001"
          ],
          ans: 0,
          right: "CREATE TABLE IF NOT EXISTS dilewati jika tabel sudah ada! Solusi tercepat saat latihan/ujian: hapus file .db lama lalu jalankan python app.py ulang.",
          wrong: [
            "",
            "SQLite mendukung ratusan kolom.",
            "Sintaks IF NOT EXISTS tidak memakai koma.",
            "Port web tidak memengaruhi skema SQL."
          ]
        }
      ]
    },
    {
      id: "nilai",
      badge: "NILAI / TO-DO LIST",
      title: "Penilaian Mahasiswa & To-Do Tugas",
      source: "Manajemen Tugas Kuliah & Pola Nilai UCP",
      color: "#7c3aed",
      targetMin: 35,
      story: "Aplikasi web akademik untuk menghitung Nilai Akhir mahasiswa dari bobot (Tugas 30% + UTS 30% + UAS 40%) sekaligus menentukan Grade (A/B/C/D) & status Lulus/Tidak Lulus, atau daftar tugas dengan deadline & tombol Tandai Selesai.",
      schema: "CREATE TABLE IF NOT EXISTS nilai_mhs (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nim TEXT NOT NULL,\n    nama TEXT NOT NULL,\n    tugas REAL NOT NULL,\n    uts REAL NOT NULL,\n    uas REAL NOT NULL,\n    akhir REAL NOT NULL,\n    grade TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      reqs: [
        "Validasi: Tugas, UTS, UAS masing-masing angka 0 - 100.",
        "Hitung nilai akhir: round(0.3*tugas + 0.3*uts + 0.4*uas, 2).",
        "Grade: >=80 -> ('A', '#16A34A'), >=70 -> ('B', '#16A34A'), >=60 -> ('C', '#FACC15'), <60 -> ('D', '#DC2626').",
        "Tampilkan tabel rekap lengkap + edit nilai jika ada revisi."
      ],
      appPy: [
        "import sqlite3",
        "from flask import Flask, render_template, request, redirect, url_for",
        "",
        "app = Flask(__name__)",
        "DB_NAME = 'nilai.db'",
        "",
        "def connectdb():",
        "    conn = sqlite3.connect(DB_NAME)",
        "    conn.row_factory = sqlite3.Row",
        "    return conn",
        "",
        "def init_db():",
        "    conn = connectdb()",
        "    conn.execute('''CREATE TABLE IF NOT EXISTS nilai_mhs (",
        "        id INTEGER PRIMARY KEY AUTOINCREMENT, nim TEXT NOT NULL, nama TEXT NOT NULL,",
        "        tugas REAL NOT NULL, uts REAL NOT NULL, uas REAL NOT NULL,",
        "        akhir REAL NOT NULL, grade TEXT NOT NULL, warna TEXT NOT NULL)''')",
        "    conn.commit(); conn.close()",
        "",
        "def hitung_grade(tugas, uts, uas):",
        "    akhir = round(0.3 * tugas + 0.3 * uts + 0.4 * uas, 2)",
        "    if akhir >= 80:   return akhir, 'A (Lulus)', '#16A34A'",
        "    elif akhir >= 70: return akhir, 'B (Lulus)', '#16A34A'",
        "    elif akhir >= 60: return akhir, 'C (Lulus)', '#FACC15'",
        "    return akhir, 'D (Tidak Lulus)', '#DC2626'",
        "",
        "@app.route('/')",
        "def index():",
        "    conn = connectdb()",
        "    rows = conn.execute('SELECT * FROM nilai_mhs ORDER BY id DESC').fetchall()",
        "    conn.close()",
        "    return render_template('index.html', rows=rows)",
        "",
        "@app.route('/add', methods=['GET', 'POST'])",
        "def add():",
        "    if request.method == 'POST':",
        "        nim = request.form.get('nim', '').strip()",
        "        nama = request.form.get('nama', '').strip()",
        "        try:",
        "            t = float(request.form.get('tugas', '').strip())",
        "            m = float(request.form.get('uts', '').strip())",
        "            f = float(request.form.get('uas', '').strip())",
        "            assert nim and nama and all(0 <= x <= 100 for x in (t, m, f))",
        "        except (ValueError, AssertionError):",
        "            return render_template('add.html', error='NIM, Nama & Nilai 0-100 wajib valid!')",
        "        akhir, grade, warna = hitung_grade(t, m, f)",
        "        conn = connectdb()",
        "        conn.execute('INSERT INTO nilai_mhs (nim,nama,tugas,uts,uas,akhir,grade,warna) VALUES (?,?,?,?,?,?,?,?)',",
        "                     (nim, nama, t, m, f, akhir, grade, warna))",
        "        conn.commit(); conn.close()",
        "        return redirect(url_for('index'))",
        "    return render_template('add.html')",
        "",
        "@app.route('/delete/<int:id>')",
        "def delete(id):",
        "    conn = connectdb()",
        "    conn.execute('DELETE FROM nilai_mhs WHERE id = ?', (id,))",
        "    conn.commit(); conn.close()",
        "    return redirect(url_for('index'))",
        "",
        "if __name__ == '__main__':",
        "    init_db(); app.run(debug=True)"
      ].join("\n"),
      htmlCode: [
        "<!-- Cara menampilkan status kosong tabel di Jinja2 pakai {% else %} di dalam {% for %} -->",
        "{% for r in rows %}",
        "  <tr><td>{{ r.nim }}</td><td>{{ r.nama }}</td><td>{{ r.akhir }}</td><td>{{ r.grade }}</td></tr>",
        "{% else %}",
        "  <tr><td colspan='4' style='text-align:center'>Belum ada nilai tersimpan.</td></tr>",
        "{% endfor %}"
      ].join("\n"),
      quizzes: [
        {
          q: "Lihat baris validasi ringkas: `assert all(0 <= x <= 100 for x in (t, m, f))`. Apa arti fungsi Python `all(...)` di sini?",
          opts: [
            "Mengambil nilai tertinggi dari ketiganya",
            "Bernilai True hanya jika KETIGA nilai (tugas, uts, uas) semuanya berada dalam rentang 0 sampai 100",
            "Menjumlahkan ketiganya menjadi satu angka",
            "Menyimpan ketiganya ke list global"
          ],
          ans: 1,
          right: "all(...) mengembalikan True bila setiap kondisi di dalamnya True, dan False begitu ada minimal satu nilai di luar 0-100.",
          wrong: [
            "Itu fungsi max().",
            "",
            "Itu fungsi sum().",
            "Tidak menyimpan ke list."
          ]
        },
        {
          q: "Mengapa urutan cabang if-elif untuk Grade harus dari besar ke kecil (>= 80, >= 70, >= 60), bukan >= 60 ditaruh paling atas?",
          opts: [
            "Karena jika >= 60 ditaruh paling atas, nilai 90 pun cocok dengan >= 60 dan langsung dapat grade C!",
            "Karena Python melarang angka 60 di baris if pertama",
            "Karena elif tidak bisa membandingkan float",
            "Karena round() selalu membulatkan ke 60"
          ],
          ans: 0,
          right: "Python mengevaluasi if-elif dari atas ke bawah dan berhenti di cabang True pertama. Nilai 90 memenuhi >= 60 sehingga akan salah masuk C bila urutan terbalik.",
          wrong: [
            "",
            "Python membolehkan angka apa saja di if.",
            "elif mendukung float sepenuhnya.",
            "round(..., 2) membulatkan 2 desimal."
          ]
        },
        {
          q: "Pada template Jinja2, blok `{% else %}` di dalam `{% for r in rows %} ... {% endfor %}` akan dijalankan ketika...",
          opts: [
            "Terjadi error SQL di server",
            "List/hasil query `rows` kosong (belum ada data di database)",
            "User menekan tombol Delete",
            "Nilai akhir di bawah 60"
          ],
          ans: 1,
          right: "Fitur spesial Jinja2: {% else %} di dalam {% for %} otomatis dirender jika iterable (rows) kosong [].",
          wrong: [
            "Error SQL memicu exception di Python sebelum render_template.",
            "",
            "Hanya bergantung pada kosong-tidaknya rows.",
            "Logika nilai ada di Python, bukan loop {% for %}."
          ]
        },
        {
          q: "Pada saat mahasiswa melakukan Edit nilai UAS di /edit/<id>, hal penting apa yang harus dilakukan di Python sebelum UPDATE?",
          opts: [
            "Langsung UPDATE nilai UAS saja tanpa menghitung ulang akhir dan grade",
            "Memanggil ulang fungsi hitung_grade(t, m, f) agar kolom akhir, grade, dan warna ikut terupdate di SQLite",
            "Menghapus baris lama lalu buat tabel baru",
            "Mengosongkan kolom NIM"
          ],
          ans: 1,
          right: "Jika kolom turunan (akhir, grade, warna) disimpan di DB, /edit/<id> WAJIB menghitung ulang supaya data di tabel tetap sinkron!",
          wrong: [
            "Kalau tidak dihitung ulang, UAS berubah tapi Grade masih nilai lama!",
            "",
            "Cukup UPDATE WHERE id = ?.",
            "Data identitas tetap dipertahankan."
          ]
        }
      ]
    },
    {
      id: "routing",
      badge: "PERTEMUAN 13 & FLASKROUTING",
      title: "Single-Page Guestbook & Form Login Routing",
      source: "FirstFlask_0118, PERTEMUAN 13, FlaskRouting_118",
      color: "#0f766e",
      targetMin: 25,
      story: "Jika soal ujian besok menanyakan aplikasi 1-halaman (form & daftar di '/' seperti Guestbook Pertemuan 13) ATAU memindahkan halaman login HTML ke route Flask + redirect URL parameter (/success/<name> seperti FlaskRouting_118), inilah pola intinya.",
      schema: "CREATE TABLE IF NOT EXISTS messages (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL,\n    text TEXT NOT NULL\n);",
      reqs: [
        "Single route @app.route('/', methods=['GET', 'POST']) menangani GET tampil form + data, dan POST simpan lalu redirect kembali ke '/'.",
        "Atau pola login: POST memvalidasi username & password kosong -> jika valid redirect(url_for('success', name=username)).",
        "CSS dihubungkan dengan {{ url_for('static', filename='style.css') }}."
      ],
      appPy: [
        "from flask import Flask, render_template, request, redirect, url_for",
        "",
        "app = Flask(__name__)",
        "",
        "@app.route('/', methods=['GET', 'POST'])",
        "@app.route('/login', methods=['GET', 'POST'])",
        "def login():",
        "    if request.method == 'POST':",
        "        username = request.form.get('username', '').strip()",
        "        password = request.form.get('password', '').strip()",
        "        if not username or not password:",
        "            return render_template('login.html', error='Username dan password wajib diisi.')",
        "        return redirect(url_for('success', name=username))",
        "    return render_template('login.html')",
        "",
        "@app.route('/success/<name>')",
        "def success(name):",
        "    return render_template('login.html', message=f'Selamat datang, {name}!')",
        "",
        "if __name__ == '__main__':",
        "    app.run(debug=True)"
      ].join("\n"),
      htmlCode: [
        "<!-- templates/login.html (dari FlaskRouting_118) -->",
        "<form method='post'>",
        "  <input type='text' name='username' placeholder='Username' required>",
        "  <input type='password' name='password' placeholder='Password' required>",
        "  <button type='submit'>Login</button>",
        "</form>",
        "{% if error %}<p class='error'>{{ error }}</p>",
        "{% elif message %}<p class='message'>{{ message }}</p>{% endif %}"
      ].join("\n"),
      quizzes: [
        {
          q: "Lihat 2 decorator bertumpuk: `@app.route('/')` dan `@app.route('/login', methods=['GET', 'POST'])` di atas `def login():`. Apa maksudnya?",
          opts: [
            "Error karena satu fungsi tidak boleh punya 2 route",
            "Baik URL '/' maupun '/login' akan diarahkan ke fungsi login() yang sama",
            "Hanya '/login' yang bisa POST sedangkan '/' hanya menampilkan 404",
            "Server membuka 2 port berbeda sekaligus"
          ],
          ans: 1,
          right: "Flask mengizinkan multiple @app.route() menumpuk di atas 1 fungsi view agar beberapa path URL menjalankan logika yang sama.",
          wrong: [
            "Menumpuk beberapa decorator @app.route sangat sah di Flask.",
            "",
            "Decorator '/' masih valid untuk GET; biasanya disamakan methods=['GET', 'POST'].",
            "Tetap berjalan di 1 server/port yang sama."
          ]
        },
        {
          q: "Pada `@app.route('/success/<name>')`, nilai default tipe variabel `<name>` (tanpa prefiks `int:`) adalah...",
          opts: [
            "integer",
            "string",
            "boolean",
            "list"
          ],
          ans: 1,
          right: "Tanpa converter seperti <int:id>, parameter route di Flask otomatis bertipe string.",
          wrong: [
            "Untuk integer harus ditulis <int:id>.",
            "",
            "Tidak ada converter boolean bawaan.",
            "Parameter URL selalu scalar string/int/float/path."
          ]
        },
        {
          q: "Mengapa pemanggilan CSS di Flask wajib memakai `<link rel='stylesheet' href=\"{{ url_for('static', filename='style.css') }}\">` dan tidak disarankan hardcode `static/style.css`?",
          opts: [
            "url_for('static', ...) selalu menghasilkan path absolut dari root (/static/style.css), sehingga tidak rusak saat diakses dari sub-route seperti /edit/5 atau /success/budi",
            "Karena tag <link> biasa diblokir Python",
            "Karena url_for otomatis mengompres file CSS",
            "Karena Flask menyimpan CSS di dalam SQLite"
          ],
          ans: 0,
          right: "Jika ditulis relatif 'static/style.css', di halaman /edit/5 browser akan mencari /edit/static/style.css yang 404! url_for('static', ...) menjaga path tetap /static/style.css.",
          wrong: [
            "",
            "Browser tetap membaca <link>, hanya saja path relatif gagal di nested route.",
            "Tidak melakukan kompresi.",
            "CSS tetap berada di folder static/."
          ]
        },
        {
          q: "Jika folder `templates/` salah diberi nama menjadi `template/` (tanpa huruf s), apa pesan error yang langsung muncul saat browser membuka route?",
          opts: [
            "jinja2.exceptions.TemplateNotFound",
            "sqlite3.OperationalError",
            "IndentationError",
            "ModuleNotFoundError: No module named 'flask'"
          ],
          ans: 0,
          right: "Secara bawaan, Flask selalu mencari file HTML di folder bernama persis 'templates' (pakai 's') dan aset di 'static'.",
          wrong: [
            "",
            "Ini error database SQLite.",
            "Ini error spasi indentasi Python.",
            "Ini error jika Flask belum terinstall."
          ]
        }
      ]
    },
    {
      id: "kasir",
      badge: "LATIHAN EKSTRA • PARKIR / TOKO",
      title: "Sistem Parkir / Denda & Transaksi Kasir",
      source: "Pola Aturan Bertingkat + Perhitungan",
      color: "#b45309",
      targetMin: 35,
      story: "Studi kasus tambahan yang sangat sering muncul di ujian web: Sistem Parkir Kampus atau Peminjaman dengan Denda Terlambat. Jika lama > 2 jam atau hari > 7, tarif/denda dihitung bertingkat lalu dicatat statusnya ke SQLite.",
      schema: "CREATE TABLE IF NOT EXISTS parkir (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    plat TEXT NOT NULL,\n    jenis TEXT NOT NULL,\n    lama_jam INTEGER NOT NULL,\n    biaya INTEGER NOT NULL,\n    keterangan TEXT NOT NULL\n);",
      reqs: [
        "Input: Plat Nomor (di-.upper()), Jenis Kendaraan (<select>: Motor 2000/jam, Mobil 5000/jam), Lama Parkir (bulat 1-48 jam).",
        "Aturan tarif bertingkat: jika lama > 5 jam, beri catatan 'Parkir Lama' & biaya maksimal capped 20.000 (Motor) atau 50.000 (Mobil); selain itu normal.",
        "Tampilkan daftar + total keseluruhan pendapatan parkir di atas tabel."
      ],
      appPy: [
        "import sqlite3",
        "from flask import Flask, render_template, request, redirect, url_for",
        "",
        "app = Flask(__name__)",
        "DB_NAME = 'parkir.db'",
        "",
        "def connectdb():",
        "    conn = sqlite3.connect(DB_NAME)",
        "    conn.row_factory = sqlite3.Row",
        "    return conn",
        "",
        "def init_db():",
        "    conn = connectdb()",
        "    conn.execute('''CREATE TABLE IF NOT EXISTS parkir (",
        "        id INTEGER PRIMARY KEY AUTOINCREMENT, plat TEXT NOT NULL,",
        "        jenis TEXT NOT NULL, lama_jam INTEGER NOT NULL,",
        "        biaya INTEGER NOT NULL, keterangan TEXT NOT NULL)''')",
        "    conn.commit(); conn.close()",
        "",
        "def hitung_parkir(jenis, jam):",
        "    tarif = 2000 if jenis == 'Motor' else 5000",
        "    maks = 20000 if jenis == 'Motor' else 50000",
        "    biaya = min(jam * tarif, maks)",
        "    ket = 'Parkir Lama (Max)' if jam > 5 else 'Normal'",
        "    return biaya, ket",
        "",
        "@app.route('/')",
        "def index():",
        "    conn = connectdb()",
        "    rows = conn.execute('SELECT * FROM parkir ORDER BY id DESC').fetchall()",
        "    total_pendapatan = conn.execute('SELECT COALESCE(SUM(biaya), 0) FROM parkir').fetchone()[0]",
        "    conn.close()",
        "    return render_template('index.html', rows=rows, total=total_pendapatan)",
        "",
        "@app.route('/add', methods=['GET', 'POST'])",
        "def add():",
        "    if request.method == 'POST':",
        "        plat = request.form.get('plat', '').strip().upper()",
        "        jenis = request.form.get('jenis', '').strip()",
        "        jam_s = request.form.get('lama_jam', '').strip()",
        "        if not plat or jenis not in ('Motor', 'Mobil') or not jam_s.isdigit():",
        "            return render_template('add.html', error='Isi Plat, Jenis, dan Lama Jam valid!')",
        "        jam = int(jam_s)",
        "        if not (1 <= jam <= 48):",
        "            return render_template('add.html', error='Lama parkir harus 1-48 jam!')",
        "        biaya, ket = hitung_parkir(jenis, jam)",
        "        conn = connectdb()",
        "        conn.execute('INSERT INTO parkir (plat,jenis,lama_jam,biaya,keterangan) VALUES (?,?,?,?,?)',",
        "                     (plat, jenis, jam, biaya, ket))",
        "        conn.commit(); conn.close()",
        "        return redirect(url_for('index'))",
        "    return render_template('add.html')",
        "",
        "if __name__ == '__main__':",
        "    init_db(); app.run(debug=True)"
      ].join("\n"),
      htmlCode: [
        "<!-- Tampilkan agregat SUM di atas tabel -->",
        "<div class='summary'>Total Pendapatan Parkir: <b>Rp {{ total }}</b></div>"
      ].join("\n"),
      quizzes: [
        {
          q: "Apa fungsi `COALESCE(SUM(biaya), 0)` pada query `SELECT COALESCE(SUM(biaya), 0) FROM parkir` saat tabel masih kosong?",
          opts: [
            "Menghapus kolom biaya dari tabel",
            "Mengubah hasil NULL dari SUM() pada tabel kosong menjadi angka 0 agar aman ditampilkan di HTML",
            "Membulatkan biaya menjadi bilangan genap",
            "Menjumlahkan hanya baris pertama"
          ],
          ans: 1,
          right: "Di SQL, SUM() pada tabel kosong menghasilkan NULL (None di Python). COALESCE(..., 0) memastikan hasilnya selalu integer 0.",
          wrong: [
            "COALESCE tidak memodifikasi struktur/isi tabel.",
            "",
            "Tidak melakukan pembulatan.",
            "SUM() tetap menjumlahkan semua baris."
          ]
        },
        {
          q: "Pengendara Mobil parkir selama 15 jam. Menggunakan `min(15 * 5000, 50000)`, berapa biaya yang tercatat?",
          opts: [
            "75000",
            "50000",
            "20000",
            "15000"
          ],
          ans: 1,
          right: "15 * 5000 = 75.000, lalu min(75000, 50000) membatasinya ke batas maksimal 50.000.",
          wrong: [
            "Itu sebelum terkena batas maksimal min(..., 50000).",
            "",
            "20.000 adalah batas maksimal untuk Motor.",
            "Tidak sesuai rumus jam * tarif."
          ]
        },
        {
          q: "Apa efek `.upper()` pada `plat = request.form.get('plat', '').strip().upper()`?",
          opts: [
            "Mengubah input 'ab 1234 cd' menjadi huruf kapital semua 'AB 1234 CD'",
            "Mengurutkan daftar plat nomor dari Z ke A",
            "Menghapus spasi di tengah plat",
            "Mengecek apakah plat berupa angka"
          ],
          ans: 0,
          right: ".strip() membuang spasi di awal/akhir, lalu .upper() menormalisasi seluruh huruf plat nomor menjadi kapital.",
          wrong: [
            "",
            "Bukan fungsi sorting.",
            "Spasi di tengah tetap ada; .strip() hanya menghapus spasi pinggir.",
            "Itu fungsi .isdigit()."
          ]
        },
        {
          q: "Di app.py tidak ada error saat running, namun ketika halaman dibuka pertama kali setelah kamu lupa memanggil `init_db()` di `if __name__ == '__main__':`, error apa yang terjadi?",
          opts: [
            "sqlite3.OperationalError: no such table: parkir",
            "SyntaxError di HTML",
            "Port 5000 busy",
            "405 Method Not Allowed"
          ],
          ans: 0,
          right: "File .db terbuat saat sqlite3.connect(), tetapi tabelnya belum dibuat kalau init_db() lupa dipanggil -> OperationalError: no such table.",
          wrong: [
            "",
            "HTML tidak menyebabkan error tabel SQLite.",
            "Port bentrok terjadi sebelum server berhasil listening.",
            "405 hanya terkait mismatch HTTP GET/POST."
          ]
        }
      ]
    }
  ],

  interviews: [
    {
      cat: "Flask & Routing",
      q: "Jelaskan secara singkat apa peran Flask dalam aplikasi web yang kamu buat!",
      a: "Flask adalah microframework backend Python yang bertugas menangani URL routing (@app.route), memproses permintaan HTTP GET/POST dari browser, menjalankan logika & query SQLite, lalu merender template HTML via Jinja2.",
      pts: ["Microframework Python", "URL routing @app.route", "Proses GET/POST + render HTML + SQLite"]
    },
    {
      cat: "Flask & Routing",
      q: "Apa maksudnya @app.route('/edit/<int:id>', methods=['GET', 'POST'])?",
      a: "Artinya route tersebut menangkap angka dinamis 'id' dari URL sebagai integer untuk dikirim ke parameter fungsi edit(id), dan mengizinkan dua method sekaligus: GET untuk menampilkan form isi data lama, serta POST untuk menyimpan perubahannya.",
      pts: ["Dynamic route <int:id> bertipe integer", "GET menampilkan form", "POST menyimpan update"]
    },
    {
      cat: "Flask & Routing",
      q: "Apa perbedaan render_template() dan redirect(url_for('index'))?",
      a: "render_template() langsung memproses file HTML dari folder templates/ dan mengembalikannya sebagai respons. redirect(url_for('index')) menyuruh browser berpindah URL ke fungsi route 'index' lewat request GET baru.",
      pts: ["render_template -> tampilkan HTML", "redirect(url_for) -> pindah URL ke route tujuan"]
    },
    {
      cat: "Flask & Routing",
      q: "Kenapa di route /edit/<id> harus ada pengecekan `if not row: return ..., 404`?",
      a: "Untuk mencegah server error (AttributeError/TypeError) jika user mengetik ID yang tidak ada di database (misal /edit/999). fetchone() bernilai None, jadi kita hentikan lebih awal dengan status HTTP 404.",
      pts: ["fetchone() return None jika tidak ada", "Mencegah crash saat render {{ row.kolom }}", "Status 404 Not Found"]
    },
    {
      cat: "GET/POST & Validasi",
      q: "Apa perbedaan method GET dan POST pada web form Flask?",
      a: "GET mengirim parameter lewat URL (cocok untuk buka halaman atau fitur cari ?q=...) sehingga terlihat di address bar. POST mengirim data di body HTTP secara tersembunyi (wajib untuk tambah/ubah data agar aman dan tidak memenuhi URL).",
      pts: ["GET -> lewat URL / baca halaman / search", "POST -> lewat body request / kirim form ubah DB"]
    },
    {
      cat: "GET/POST & Validasi",
      q: "Kenapa setelah POST berhasil (INSERT/UPDATE) sebaiknya pakai redirect(url_for('index')), bukan langsung render_template('index.html')?",
      a: "Untuk menerapkan pola PRG (Post-Redirect-Get): agar ketika pengguna menekan Refresh (F5) di browser, browser mengulang GET '/' bukan mengirim ulang POST INSERT sehingga data tidak tersimpan ganda.",
      pts: ["Pola PRG (Post-Redirect-Get)", "Mencegah duplikasi data saat browser di-refresh"]
    },
    {
      cat: "GET/POST & Validasi",
      q: "Apa bedanya `request.form.get('nama')` dengan `request.args.get('q')`?",
      a: "request.form mengambil data dari formulir yang dikirim dengan method POST, sedangkan request.args mengambil query parameter dari URL pada method GET (contoh: /?q=buku).",
      pts: ["request.form -> body POST", "request.args -> URL query string GET"]
    },
    {
      cat: "GET/POST & Validasi",
      q: "Kenapa kamu tetap menulis validasi di Python (try-except, cek rentang) padahal di HTML sudah ada `required` dan `min`/`max`?",
      a: "Karena validasi HTML di sisi klien (browser) bisa dimodifikasi atau dilewati lewat Inspect Element. Validasi server-side di Python menjamin tidak ada data kosong, huruf, atau angka di luar batas yang masuk ke SQLite.",
      pts: ["HTML mudah di-bypass via Inspect Element", "Validasi server menjamin keamanan & integritas DB"]
    },
    {
      cat: "SQLite & CRUD",
      q: "Apa fungsi baris `conn.row_factory = sqlite3.Row`?",
      a: "Secara default hasil query SQLite berbentuk tuple angka biasa (misal row[1]), yang rawan salah urutan. Dengan sqlite3.Row, kita bisa memanggil data memakai nama kolomnya seperti row['judul'] atau di Jinja2 {{ row.judul }}.",
      pts: ["Mengakses kolom dengan nama bukan index angka", "Lebih mudah dibaca di Python dan Jinja2"]
    },
    {
      cat: "SQLite & CRUD",
      q: "Kenapa query INSERT, UPDATE, DELETE harus diikuti `conn.commit()`, sedangkan SELECT tidak?",
      a: "Karena SELECT hanya membaca data tanpa mengubah isi database. INSERT, UPDATE, dan DELETE memodifikasi isi tabel sehingga butuh commit() untuk menyimpan perubahan permanen ke file .db.",
      pts: ["SELECT hanya baca", "INSERT/UPDATE/DELETE ubah data -> wajib commit()"]
    },
    {
      cat: "SQLite & CRUD",
      q: "Mengapa di `conn.execute('SELECT * FROM item WHERE id = ?', (id,))` memakai tanda tanya `?` dan tanda koma setelah `id`?",
      a: "Tanda tanya `?` adalah parameterized query untuk mencegah serangan SQL Injection dengan memisahkan nilai input dari perintah SQL. Tanda koma pada `(id,)` wajib agar Python membacanya sebagai tuple 1 elemen, bukan integer biasa.",
      pts: ["? -> cegah SQL Injection", "(id,) -> koma wajib untuk tuple 1 elemen"]
    },
    {
      cat: "SQLite & CRUD",
      q: "Apa perbedaan `.fetchall()` dan `.fetchone()` saat mengambil data?",
      a: "fetchall() mengembalikan seluruh baris yang cocok dalam bentuk list (dipakai di halaman daftar/tabel). fetchone() hanya mengambil satu baris pertama atau None jika kosong (dipakai di /edit/<id> atau SELECT COUNT).",
      pts: ["fetchall() -> semua baris (list)", "fetchone() -> 1 baris atau None"]
    },
    {
      cat: "SQLite & CRUD",
      q: "Apa fungsi `CREATE TABLE IF NOT EXISTS` di dalam `init_db()`?",
      a: "Untuk membuat tabel SQLite otomatis saat aplikasi pertama kali jalan jika tabel belum ada, sekaligus mencegah error 'table already exists' ketika aplikasi dijalankan ulang.",
      pts: ["Otomatis buat tabel baru", "Aman dari error saat app dijalankan berulang kali"]
    },
    {
      cat: "Jinja2 & CSS",
      q: "Apa perbedaan sintaks `{{ ... }}` dan `{% ... %}` di template HTML Jinja2?",
      a: "Kurung kurawal ganda {{ ... }} dipakai untuk mencetak nilai variabel atau hasil fungsi seperti url_for(). Kurung persentase {% ... %} dipakai untuk struktur kontrol logika seperti {% for %}, {% if %}, dan {% else %}.",
      pts: ["{{ ... }} -> cetak output/variabel", "{% ... %} -> kontrol logika if / for"]
    },
    {
      cat: "Jinja2 & CSS",
      q: "Bagaimana cara menghubungkan file CSS di folder `static/` agar tetap terbaca dari route mana saja?",
      a: "Menggunakan `url_for('static', filename='style.css')` di dalam tag `<link rel='stylesheet'>`, supaya Flask menghasilkan path absolut `/static/style.css` yang selalu valid meski halaman diakses dari /edit/5.",
      pts: ["url_for('static', filename='style.css')", "Aman di semua nested route"]
    },
    {
      cat: "Jinja2 & CSS",
      q: "Bagaimana caramu menampilkan data lama di form `/edit/<id>` untuk `<input>` biasa dan `<select>` dropdown?",
      a: "Untuk `<input>`, tambahkan atribut `value=\"{{ row.kolom }}\"`. Untuk `<select>`, beri kondisi Jinja2 `{% if row.kategori == 'Opsi' %}selected{% endif %}` di dalam tag `<option>`-nya.",
      pts: ["value='{{ row.kolom }}' pada input", "{% if ... %}selected{% endif %} pada option"]
    },
    {
      cat: "Live-Edit Ujian",
      q: "Penguji minta langsung saat interview: 'Tambahkan fitur Pencarian (Search) berdasarkan nama di halaman utama!' Langkah apa saja yang kamu ubah?",
      a: "1) Di index.html, tambah <form method='get'> dengan <input name='q'>. 2) Di app.py fungsi index(), ambil q = request.args.get('q', '').strip(). 3) Jika q ada, jalankan SQL `WHERE nama LIKE ?` dengan parameter `(f'%{q}%',)`.",
      pts: ["Form GET name='q' di index.html", "request.args.get('q')", "SQL WHERE ... LIKE ? dengan %{q}%"]
    },
    {
      cat: "Live-Edit Ujian",
      q: "Penguji minta saat interview: 'Tambahkan 1 kolom baru (misal: catatan TEXT) ke database sekarang!' Apa yang harus diperhatikan?",
      a: "Tambahkan kolomnya di CREATE TABLE init_db(), INSERT, UPDATE, dan form HTML; lalu hapus dulu file .db yang lama (atau jalankan ALTER TABLE) supaya tabel terbentuk ulang dengan kolom baru karena IF NOT EXISTS tidak mengupdate tabel lama.",
      pts: ["Update init_db + INSERT/UPDATE + HTML", "Hapus file .db lama (atau ALTER TABLE)"]
    },
    {
      cat: "Live-Edit Ujian",
      q: "Penguji minta saat interview: 'Buat tombol 1-klik untuk ubah status tanpa masuk halaman Edit!' Bagaimana polanya?",
      a: "Buat route baru misal `@app.route('/selesai/<int:id>')`, di dalamnya jalankan `UPDATE tabel SET status='Selesai' WHERE id=?`, `commit()`, lalu `redirect(url_for('index'))`, dan pasang link tombolnya di tiap baris index.html.",
      pts: ["Route baru /selesai/<int:id>", "UPDATE status WHERE id=? + commit + redirect"]
    },
    {
      cat: "Live-Edit Ujian",
      q: "Kalau aturan logika klasifikasi diubah (misal batas nilai atau kategori warna), di file dan fungsi mana kamu melakukan perubahan?",
      a: "Cukup ubah fungsi aturan logika di app.py (misal `prediksi_risiko()`), dan pastikan pemanggilan fungsi tersebut dipakai baik di route `/add` maupun di route `/edit/<id>` agar hasilnya konsisten.",
      pts: ["Fungsi logika terpisah di app.py", "Dipanggil konsisten di /add dan /edit/<id>"]
    }
  ]
};
