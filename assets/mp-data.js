window.MP_UCP3_DATA = {
  nav: [
    { id: "mp-home", label: "🏠 Hub & Jadwal", href: "multiplatform.html" },
    { id: "mp-visual", label: "🎨 Visual & Refresh Dasar", href: "multiplatform-visual.html" },
    { id: "mp-kasus", label: "💻 8 Kasus + 95 Quiz", href: "multiplatform-kasus.html" },
    { id: "mp-interview", label: "🎤 Interview (21)", href: "multiplatform-interview.html" },
    { id: "portal", label: "⇄ Pilih Matkul", href: "index.html" }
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
      time: "Blok 1 (20 mnt) • Malam 21:45 WIB",
      title: "Refresh Fondasi + Pahami Visual Alur Flask & SQLite",
      items: [
        { id: "c1", text: "Buka tab 'Visual & Refresh Dasar' — pahami alur 5 langkah Browser -> Flask -> SQLite -> Jinja2." },
        { id: "c2", text: "Selesaikan 15 soal Quiz Konsep Dasar (apa itu Flask, SQLite, Jinja2, GET vs POST, row_factory)." },
        { id: "c3", text: "Siapkan file 'Cheatsheet UCP 3 Siap Print.pdf' di folder PERSIAPAN UCP 3 untuk dicetak 1 lembar bolak-balik." }
      ]
    },
    {
      id: "blok2",
      time: "Blok 2 (45 mnt) • Malam 22:05 WIB",
      title: "Coding Nyata Kasus #1: Klinik Kesehatan Mental (Folder 01)",
      items: [
        { id: "c4", text: "Buka folder '01 Klinik Kesehatan Mental Kampus' di VS Code, ketik app.py + templates/ dari nol sambil lirik cheatsheet." },
        { id: "c5", text: "Uji input salah (NIM kosong, semester 20, tidur 0/25, stres 5.5) -> pastikan INSERT berhenti & error tampil." },
        { id: "c6", text: "Selesaikan 10 soal Quiz Kasus #1 (Klinik) untuk cek pemahaman tiap baris kodenya." }
      ]
    },
    {
      id: "blok3",
      time: "Blok 3 (15 mnt) • Malam 22:50 WIB (Lalu Tidur!)",
      title: "Review Ringkas Error Fatal Sebelum Istirahat",
      items: [
        { id: "c7", text: "Uji 5 soal Quiz Acak + baca 5 jawaban Interview inti — lalu tidur cukup agar besok tidak blank!" }
      ]
    },
    {
      id: "blok4",
      time: "Blok 4 (45 mnt) • Besok Pagi 06:30 WIB",
      title: "Print Cheatsheet + Coding Kasus #2: Laundry Express (Folder 04)",
      items: [
        { id: "c8", text: "Print 'Cheatsheet UCP 3 Siap Print.pdf' TEPAT 1 lembar bolak-balik (2 halaman saja!)." },
        { id: "c9", text: "Buka folder '04 Laundry Express Mahasiswa' -> latih hitung tarif/diskon, tombol 1-klik /selesai/<id>, & search ?q=." },
        { id: "c10", text: "Cek juga Kasus #3 (Perpustakaan, Folder 06) & Kasus #4 (Beasiswa, Folder 03) lewat tab Tahapan & Quiz." }
      ]
    },
    {
      id: "blok5",
      time: "Blok 5 (30 mnt) • Pagi Sebelum Berangkat",
      title: "Drill Sisa Quiz + Simulator 21 Soal Interview",
      items: [
        { id: "c11", text: "Kerjakan quiz kasus tersisa (target >= 80/95 soal benar di web)." },
        { id: "c12", text: "Latih 21 pertanyaan di Simulator Interview bersuara sampai >= 18 ditandai 'Lancar'." },
        { id: "c13", text: "Cek baterai laptop, charger, dan 1 lembar Cheatsheet siap masuk tas." }
      ]
    }
  ],

  refreshCards: [
    {
      tag: "UCP 1 • Python (Otak & Aturan)",
      color: "#0284c7",
      title: "Apa itu Python, Validasi, & Fungsi 2 Nilai?",
      summary: "Python = otaknya aplikasi. Semua cek salah/benar dan rumus logika dihitung di sini sebelum masuk database.",
      analogy: "Python itu satpam + kalkulator di pintu masuk. Data dicek dulu (nggak boleh kosong/huruf nyasar), dihitung risikonya, baru boleh lewat.",
      points: [
        "str = teks ('Budi'), int = angka bulat (8), float = desimal (6.5).",
        ".strip() buang spasi pinggir | .replace(',', '.') ubah koma Indo ke titik desimal | .isdigit() cek angka bulat.",
        "try-except ValueError: nahan program biar nggak crash kalau user nekat ketik huruf di kolom angka.",
        "return 'Risiko Tinggi', '#DC2626' -> balikin 2 hasil sekaligus, ditangkap pakai hasil, warna = prediksi(...)."
      ],
      codeFile: "logika.py",
      codeHl: [2, 6],
      code: [
        "def prediksi_risiko(tidur, stres, cemas):",
        "    if stres >= 8: return 'Risiko Tinggi', '#DC2626'",
        "    elif 5 <= stres <= 7: return 'Risiko Sedang', '#FACC15'",
        "    return 'Risiko Rendah', '#16A34A'",
        "",
        "hasil, warna = prediksi_risiko(6.5, 8, 'Tinggi')"
      ]
    },
    {
      tag: "UCP 2 • SQLite (Penyimpanan Bawaan)",
      color: "#15803d",
      title: "Apa itu SQLite (sqlite3) & file .db?",
      summary: "SQLite = penyimpanan bawaan Python dalam 1 file lokal (.db), tanpa perlu install XAMPP atau server ribet.",
      analogy: "Variabel/list Python itu kayak RAM (aplikasi ditutup/restart = data hilang!). File .db SQLite itu kayak SSD/Harddisk di laptopmu — laptop dimatikan pun datanya tetap awet!",
      points: [
        "sqlite3.connect('books.db'): buka colokan ke file gudang .db (kalau belum ada, otomatis dibuatin).",
        "conn.row_factory = sqlite3.Row: kasih 'stiker nama' di kolom, jadi panggilnya r.judul (bukan nebak angka r[1]).",
        "CREATE TABLE IF NOT EXISTS: bikin tabel otomatis pas app jalan, nggak error walau dirun ulang.",
        "INTEGER PRIMARY KEY AUTOINCREMENT: nomor ID otomatis urut 1, 2, 3... nggak perlu diketik user.",
        "conn.commit(): TOMBOL SAVE! Tanpa ini, INSERT/UPDATE/DELETE cuma di RAM lalu hilang pas conn.close()."
      ],
      codeFile: "database.py",
      codeHl: [3, 6],
      code: [
        "def connectdb():",
        "    conn = sqlite3.connect('books.db')",
        "    conn.row_factory = sqlite3.Row",
        "    return conn",
        "# Wajib pencet 'Save' (commit) tiap ubah data:",
        "conn.execute('DELETE FROM books WHERE id=?', (id,)); conn.commit(); conn.close()"
      ]
    },
    {
      tag: "UCP 3 • Flask (Pelayan Web)",
      color: "#1d4ed8",
      title: "Apa itu Flask, @app.route, & GET vs POST?",
      summary: "Flask = jembatan penghubung antara browser (layar user) dengan kode Python + gudang SQLite.",
      analogy: "Flask itu pelayan restoran. Browser ngetuk pintu URL ('/add'), Flask dengerin pesanan di @app.route, minta dapur (Python/SQLite) masak, lalu nganterin piring HTML ke meja user.",
      points: [
        "@app.route('/'): papan nama pintu URL '/' — kalau dibuka browser, jalankan fungsi di bawahnya.",
        "@app.route('/edit/<int:id>'): pintu dinamis — angka di URL (/edit/5) otomatis masuk ke fungsi edit(5).",
        "GET vs POST: GET = cuma minta buka halaman / cari lewat URL (?q=...); POST = kirim isi form diam-diam ke server.",
        "redirect(url_for('index')): habis Simpan, suruh browser pindah balik ke '/' lewat GET — kalau F5/Refresh, data nggak kesimpan dobel!"
      ],
      codeFile: "app.py",
      codeHl: [1, 7],
      code: [
        "@app.route('/add', methods=['GET', 'POST'])",
        "def add():",
        "    if request.method == 'POST':",
        "        judul = request.form.get('judul', '').strip()",
        "        # ... validasi + INSERT + commit() ...",
        "        return redirect(url_for('index'))",
        "    return render_template('add.html')"
      ]
    },
    {
      tag: "UCP 3 • Jinja2 (Cetakan HTML) & CSS",
      color: "#c2410c",
      title: "Apa itu Jinja2 (templates/) & static/style.css?",
      summary: "Jinja2 = alat penempel otomatis data Python/SQLite ke dalam file HTML di folder templates/.",
      analogy: "HTML biasa itu papan tulis mati (tulisannya paten). Jinja2 kayak cetakan sertifikat punya slot {{ nama }} — Flask tinggal sodorin data SQLite, otomatis kecetak semua barisnya! CSS itu bajunya biar rapi.",
      points: [
        "{{ variabel }}: cetak isi teks atau alamat link url_for(...) ke halaman HTML.",
        "{% for r in rows %} ... {% else %} ... {% endfor %}: mesin fotokopi baris — bikin baris tabel otomatis sebanyak isi DB.",
        "{% if error %} ... {% endif %}: munculkan kotak pesan merah HANYA pas validasi satpam Python gagal.",
        "url_for('static', filename='style.css'): cari CSS di folder static/ supaya tetap kebaca walau URL lagi di /edit/5."
      ],
      codeFile: "templates/index.html",
      codeHl: [3, 4],
      code: [
        "<link rel='stylesheet' href=\"{{ url_for('static', filename='style.css') }}\">",
        "{% for b in books %}",
        "  <h3>{{ b.judul }}</h3>",
        "  <a href=\"{{ url_for('edit', id=b.id) }}\">Edit</a>",
        "{% else %}<p>Belum ada buku</p>{% endfor %}"
      ]
    }
  ],

  visualFlow: [
    {
      step: "Langkah 1",
      title: "Browser Buka '/' (GET)",
      who: "Browser → Pelayan Flask",
      desc: "User buka http://127.0.0.1:5000/. Browser kirim permintaan lihat halaman (GET) ke pintu @app.route('/').",
      codeHl: [1, 3],
      code: [
        "@app.route('/')",
        "def index():",
        "    conn = connectdb()",
        "    rows = conn.execute('SELECT * FROM item ORDER BY id DESC').fetchall()",
        "    conn.close()",
        "    return render_template('index.html', rows=rows)"
      ],
      explain: "Analogi: User masuk resto minta daftar menu. Flask buka harddisk SQLite, ambil semua baris pakai .fetchall(), lalu tempel ke cetakan index.html."
    },
    {
      step: "Langkah 2",
      title: "Buka Form Kosong (/add GET)",
      who: "Browser → add.html",
      desc: "User klik '+ Tambah Data'. Karena cuma buka halaman form, method-nya GET -> langsung tampil add.html.",
      codeHl: [2, 3],
      code: [
        "<form method='post'>",
        "  <input type='text' name='nama' required>",
        "  <select name='kategori'><option value='Tinggi'>Tinggi</option></select>",
        "  <button type='submit'>Simpan</button>",
        "</form>"
      ],
      explain: "Kuncinya di name='nama'. Anggap itu nama amplop — harus sama persis dengan request.form.get('nama') di Python."
    },
    {
      step: "Langkah 3",
      title: "Klik Simpan (POST) → Cek Satpam",
      who: "Satpam Python add()",
      desc: "User klik Simpan. Data dikirim diam-diam lewat POST. Python cek kosong/angka/rentang dulu sebelum menyentuh database.",
      codeHl: [3, 5, 7],
      code: [
        "if request.method == 'POST':",
        "    nama = request.form.get('nama', '').strip()",
        "    if not nama:",
        "        return render_template('add.html', error='Nama wajib diisi!')",
        "    stres = int(request.form.get('stres', ''))",
        "    hasil, warna = prediksi_risiko(tidur, stres, cemas)"
      ],
      explain: "Kalau input ngaco, satpam langsung stop di sini dan balikin pesan error ke add.html — file .db tetap bersih tanpa data sampah!"
    },
    {
      step: "Langkah 4",
      title: "Simpan ke Harddisk SQLite (.db)",
      who: "Flask → File .db",
      desc: "Data lolos cek + sudah ada hasil & warna, baru dimasukkan ke tabel .db memakai tanda '?'.",
      codeHl: [2, 4],
      code: [
        "conn = connectdb()",
        "conn.execute('INSERT INTO item (nama, stres, hasil, warna) VALUES (?, ?, ?, ?)',",
        "             (nama, stres, hasil, warna))",
        "conn.commit()",
        "conn.close()"
      ],
      explain: "conn.commit() = tombol Save! Tanpa ini, data cuma mampir di RAM lalu lenyap begitu conn.close() berjalan."
    },
    {
      step: "Langkah 5",
      title: "Balik ke '/' (Anti-Dobel Refresh)",
      who: "Flask → Browser (GET /)",
      desc: "Habis commit(), add() memanggil redirect(url_for('index')). Browser otomatis balik ke '/' dan menampilkan baris baru.",
      codeHl: [1, 3],
      code: [
        "return redirect(url_for('index'))",
        "# Di index.html, Jinja2 melakukan looping:",
        "{% for r in rows %}",
        "  <td>{{ r.nama }}</td><td>{{ r.hasil }}</td>",
        "{% endfor %}"
      ],
      explain: "Biar aman kalau user pencet Refresh (F5): browser cuma me-reload halaman '/', bukan mengirim ulang form dan bikin data kembar!"
    }
  ],

  visualGallery: [
    {
      title: "1. VS Code: Flask Full CRUD + Terminal Running (FlaskSQLite_118)",
      img: "assets/mp/gallery_flask_crud.png",
      caption: "Sidebar kiri menunjukkan struktur project Flask (static/, templates/, app.py, books.db). Terminal bawah menampilkan server aktif di port 6001 dan log HTTP GET / 200."
    },
    {
      title: "2. Browser: Hasil Render Daftar Buku + CSS (FlaskSQLite_118)",
      img: "assets/mp/gallery_browser_buku.png",
      caption: "Halaman '/' hasil render_template('index.html', books=books) dengan looping card dan tombol Edit serta Hapus yang memakai url_for()."
    },
    {
      title: "3. VS Code: Flask Routing + Preview Login (FlaskRouting_118)",
      img: "assets/mp/gallery_flask_routing.png",
      caption: "Menumpuk @app.route('/') & @app.route('/login', methods=['GET', 'POST']), lalu redirect(url_for('success', name=username))."
    },
    {
      title: "4. VS Code: Lapisan SQLite connect, init_db, commit, fetchall (UCP 2)",
      img: "assets/mp/gallery_sqlite_layer.png",
      caption: "Pola SQLite yang sama persis dipakai di Flask: CREATE TABLE IF NOT EXISTS, conn.commit(), conn.close(), dan SELECT ... fetchall()."
    }
  ],

  basicQuizzes: [
    {
      stage: "Konsep Dasar • Apa Itu Python & Flask",
      code: { file: "app.py", start: 1, hl: [1, 3], lines: [
        "from flask import Flask, render_template, request, redirect, url_for",
        "import sqlite3",
        "app = Flask(__name__)"
      ]},
      q: "Apa itu Flask dalam pengembangan web Python pada UCP 3 ini?",
      opts: [
        "Database berbasis file yang menggantikan Excel",
        "Microframework web Python untuk routing URL, memproses HTTP GET/POST, dan merender HTML ke browser",
        "Bahasa styling warna untuk mengatur ukuran tombol HTML",
        "Editor kode pengganti VS Code"
      ],
      ans: 1,
      right: "Flask itu pelayan restoran antara browser (layar user) dan kode Python/SQLite: menangkap URL, proses data, lalu mengembalikan halaman HTML.",
      wrong: [
        "Database berbasis file di sini adalah SQLite, bukan Flask.",
        "",
        "Styling diatur oleh CSS di folder static/style.css.",
        "VS Code adalah editor kodenya."
      ]
    },
    {
      stage: "Konsep Dasar • Apa Itu SQLite",
      img: "assets/mp/crop_sqlite_koneksi.png",
      q: "Perhatikan sorotan kode VS Code di atas (baris 38-64). Apa itu SQLite dalam aplikasi Python ini?",
      opts: [
        "Server cloud berbayar di internet yang wajib Wi-Fi",
        "Basis data relasional lokal berbasis 1 file (.db) yang langsung terpasang di Python tanpa perlu menjalankan server DB terpisah",
        "Library khusus untuk menggambar tombol desktop Tkinter",
        "Mesin template untuk menulis perulangan di HTML"
      ],
      ans: 1,
      right: "SQLite itu penyimpanan bawaan Python berupa 1 file lokal (.db) — mirip SSD/Harddisk laptop yang datanya tetap awet walau program ditutup (beda sama variabel RAM).",
      wrong: [
        "SQLite berjalan 100% lokal dari file tanpa butuh internet atau server terpisah.",
        "",
        "Tombol desktop diatur Tkinter; SQLite hanya menyimpan data.",
        "Mesin template HTML di Flask bernama Jinja2."
      ]
    },
    {
      stage: "Visual Kode Asli • Fungsi Flask CRUD",
      img: "assets/mp/crop_flask_connectdb.png",
      q: "Perhatikan sorotan kode VS Code (`FlaskSQLite_118/app.py`, baris 7-10) di atas. Apa kegunaan `conn.row_factory = sqlite3.Row` pada baris ke-9?",
      opts: [
        "Menghapus baris kosong di tabel books otomatis",
        "Membuat baris hasil query bisa diakses memakai nama kolom (book['judul'] atau book.judul), bukan index angka (book[1])",
        "Mengubah port server dari 5000 menjadi 6001",
        "Mengurutkan baris dari ID terbesar ke terkecil"
      ],
      ans: 1,
      right: "sqlite3.Row memberi 'label nama' pada setiap kolom sehingga enak dipanggil r.judul, bukan menebak nomor index r[1].",
      wrong: [
        "Tidak menghapus data apa pun.",
        "",
        "Port diatur di app.run(port=6001).",
        "Pengurutan diatur di SQL ORDER BY."
      ]
    },
    {
      stage: "Visual Kode Asli • Fungsi Primary Key",
      img: "assets/mp/crop_sqlite_initdb.png",
      q: "Lihat baris 52 pada sorotan kode VS Code di atas: `id INTEGER PRIMARY KEY AUTOINCREMENT`. Apa fungsi kata kunci ini?",
      opts: [
        "User wajib mengetik ID unik sendiri di form tambah",
        "Menjadikan kolom id sebagai pengenal unik setiap baris yang nilainya terisi otomatis bertambah 1 saat INSERT",
        "Mengizinkan dua baris memiliki ID yang sama",
        "Mengubah kolom id menjadi teks acak"
      ],
      ans: 1,
      right: "PRIMARY KEY AUTOINCREMENT membuat SQLite memberi nomor unik berurutan (1, 2, 3, ...) otomatis saat kita INSERT kolom lain.",
      wrong: [
        "Kita tidak perlu memasukkan id saat INSERT karena otomatis diisi SQLite.",
        "",
        "PRIMARY KEY melarang nilai id kembar.",
        "Tipe datanya INTEGER (bilangan bulat)."
      ]
    },
    {
      stage: "Visual Kode Asli • Terminal Server Flask",
      img: "assets/mp/crop_flask_terminal.png",
      q: "Lihat log Terminal VS Code di atas: `192.168.1.12 - - \"GET / HTTP/1.1\" 200 -`. Apa artinya?",
      opts: [
        "Server crash karena kode error 200",
        "Browser berhasil membuka halaman utama '/' menggunakan method GET dan menerima respons sukses (HTTP 200 OK)",
        "User baru saja mengirim formulir POST untuk menghapus buku",
        "Database books.db gagal terhubung"
      ],
      ans: 1,
      right: "Log Werkzeug menunjukkan browser mengirim HTTP GET ke path '/' dan server Flask merespons sukses dengan kode status 200.",
      wrong: [
        "Kode 200 artinya OK/Sukses, error biasanya 404/405/500.",
        "",
        "Method yang tercatat jelas adalah GET /, bukan POST.",
        "Jika gagal DB akan muncul traceback 500 Internal Server Error."
      ]
    },
    {
      stage: "Visual Kode Asli • Flask Routing & Redirect",
      code: { file: "FlaskRouting_118/app.py", start: 6, hl: [9, 14, 15], lines: [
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
        "    return render_template('login.html', message=f'Selamat datang, {name}!')"
      ]},
      q: "Perhatikan kode asli `FlaskRouting_118/app.py` di atas. Apa yang terjadi saat user mengisi username 'ilham' & password '123' lalu klik Login?",
      opts: [
        "Browser berhenti di halaman error 404",
        "Flask mengeksekusi redirect(url_for('success', name='ilham')) lalu membuka /success/ilham dan mencetak 'Selamat datang, ilham!'",
        "Username disimpan permanen ke tabel SQLite users",
        "Halaman tetap menampilkan pesan error merah"
      ],
      ans: 1,
      right: "Baris 14 me-redirect ke route @app.route('/success/<name>') sambil membawa name=username, sehingga login.html menerima message selamat datang.",
      wrong: [
        "Route /success/<name> sudah didefinisikan pada baris 18.",
        "",
        "FlaskRouting_118 tidak memakai SQLite (tanpa database).",
        "Error hanya muncul jika username atau password kosong."
      ]
    },
    {
      stage: "Konsep Dasar • Apa Itu Jinja2",
      code: { file: "templates/index.html", start: 1, hl: [2, 4], lines: [
        "<ul>",
        "{% for m in messages %}",
        "  <li>{{ m.name }}: {{ m.text }}</li>",
        "{% else %}<li>Belum ada pesan</li>{% endfor %}",
        "</ul>"
      ]},
      q: "Apa fungsi sintaks `{{ ... }}` dibanding `{% ... %}` pada template HTML Jinja2?",
      opts: [
        "{{ ... }} untuk menulis komentar rahasia; {% ... %} untuk CSS",
        "{{ ... }} untuk mencetak nilai variabel/ekspresi ke HTML; {% ... %} untuk blok logika/perulangan (for, if)",
        "Keduanya sama persis dan boleh ditukar sesuka hati",
        "{{ ... }} menjalankan perintah SQL langsung di browser"
      ],
      ans: 1,
      right: "Di Jinja2, {{ var }} merender nilai ke HTML, sedangkan {% for ... %} atau {% if ... %} mengatur alur logika tampilan.",
      wrong: [
        "Komentar Jinja2 memakai {# ... #}.",
        "",
        "Menukar {{ }} dengan {% %} langsung memicu TemplateSyntaxError.",
        "Browser tidak pernah menjalankan SQL."
      ]
    },
    {
      stage: "Visual Kode Asli • Fungsi Bisnis & Return 2 Nilai",
      img: "assets/mp/crop_logic_rules.png",
      q: "Perhatikan sorotan kode logika UCP 2 (`hitung_prediksi_risiko`) di atas. Jika di UCP 3 kita membuat `def prediksi(tidur, stres, cemas): return 'Risiko Tinggi', '#DC2626'`, bagaimana cara menerima kedua nilai itu di Flask?",
      opts: [
        "hasil = prediksi(tidur, stres, cemas)  # otomatis jadi string gabungan",
        "hasil, warna = prediksi(tidur, stres, cemas)",
        "hasil + warna = prediksi(tidur, stres, cemas)",
        "return prediksi[2]"
      ],
      ans: 1,
      right: "Mengembalikan dua nilai di Python membentuk tuple 2 elemen, yang langsung dipecah (unpacking) ke dua variabel `hasil, warna = prediksi(...)`.",
      wrong: [
        "Jika hanya 1 variabel, `hasil` berisi tuple ('Risiko Tinggi', '#DC2626'), bukan string.",
        "",
        "Sintaks invalid di sebelah kiri tanda =.",
        "Salah pemanggilan fungsi dan sintaks."
      ]
    },
    {
      stage: "Konsep Dasar • Apa Itu commit()",
      code: { file: "app.py", start: 1, hl: [3], lines: [
        "conn = connectdb()",
        "conn.execute('INSERT INTO books (judul, penulis) VALUES (?, ?)', (judul, penulis))",
        "conn.commit()",
        "conn.close()"
      ]},
      q: "Apa akibatnya jika baris 3 (`conn.commit()`) lupa ditulis setelah perintah `INSERT INTO`?",
      opts: [
        "Browser menampilkan halaman kosong putih",
        "Tidak ada error muncul, tetapi data buku TIDAK benar-benar tersimpan di file books.db saat koneksi ditutup",
        "Tabel books ikut terhapus seluruhnya",
        "Flask otomatis memanggil commit() saat redirect"
      ],
      ans: 1,
      right: "Anggap commit() itu tombol Save! Tanpa pencet commit(), perubahan INSERT/UPDATE/DELETE cuma nempel sementara di RAM lalu hilang saat koneksi ditutup.",
      wrong: [
        "Halaman tetap redirect ke '/' tanpa error, hanya saja datanya tidak ada!",
        "",
        "Tabel tidak terhapus, hanya transaksi baru yang tidak tersimpan.",
        "Flask tidak mengelola transaksi sqlite3.connect() secara otomatis."
      ]
    },
    {
      stage: "Konsep Dasar • Struktur Folder Wajib Flask",
      img: "assets/mp/crop_flask_folders.png",
      q: "Lihat sorotan struktur folder VS Code (`FlaskSQLite_118`) di atas. Mengapa file HTML harus ditaruh di folder `templates/` dan file CSS di `static/`?",
      opts: [
        "Hanya gaya kerapian pribadi mahasiswa, bebas dinamai 'halaman/' atau 'css/' tanpa ubah setting",
        "Aturan bawaan Flask: render_template() otomatis mencari folder 'templates/' dan url_for('static', ...) mencari folder 'static/'",
        "Karena SQLite tidak bisa berjalan jika HTML sejajar dengan app.py",
        "Agar VS Code otomatis menginstall Flask"
      ],
      ans: 1,
      right: "Secara default Flask memetakan `templates/` untuk file Jinja2 HTML dan `static/` untuk aset statis seperti style.css/gambar.",
      wrong: [
        "Jika folder salah nama (misal template/), langsung muncul TemplateNotFound.",
        "",
        "SQLite tidak peduli lokasi file HTML.",
        "Penamaan folder tidak menginstall package Python."
      ]
    },
    {
      stage: "Konsep Dasar • Beda request.form vs request.args",
      code: { file: "app.py", start: 1, hl: [2, 6], lines: [
        "@app.route('/')",
        "def index():",
        "    q = request.args.get('q', '').strip()",
        "",
        "@app.route('/add', methods=['POST'])",
        "def add():",
        "    nama = request.form.get('nama', '').strip()"
      ]},
      q: "Kapan kita memakai `request.args.get(...)` dan kapan memakai `request.form.get(...)`?",
      opts: [
        "request.args untuk mengambil data dari URL GET (?q=...), sedangkan request.form untuk mengambil data input form method POST",
        "request.args khusus angka integer; request.form khusus string",
        "Keduanya sama persis dan boleh ditukar antara GET dan POST",
        "request.form mengambil data langsung dari tabel SQLite"
      ],
      ans: 0,
      right: "Query string URL (?q=buku) pada GET dibaca lewat request.args, sedangkan body formulir HTML method='post' dibaca lewat request.form.",
      wrong: [
        "",
        "Keduanya sama-sama menghasilkan string.",
        "Jika form POST dibaca pakai request.args, hasilnya kosong None!",
        "Untuk SQLite kita memakai conn.execute()."
      ]
    },
    {
      stage: "Visual Kode Asli • HTML Form vs Python Key",
      code: { file: "templates/add.html", start: 1, hl: [2], lines: [
        "<form method='post'>",
        "  <input type='text' name='penulis_buku' required>",
        "  <button type='submit'>Simpan</button>",
        "</form>"
      ]},
      q: "Berdasarkan HTML di atas, perintah Python mana yang BENAR untuk menangkap isi kotak input tersebut di Flask?",
      opts: [
        "request.form.get('Penulis Buku')",
        "request.form.get('penulis_buku', '')",
        "request.form.get('input_text')",
        "request.args.get('penulis_buku')"
      ],
      ans: 1,
      right: "Key di request.form harus SAMA PERSIS dengan nilai atribut `name='penulis_buku'` pada tag HTML.",
      wrong: [
        "Huruf kapital & spasi tidak cocok dengan name='penulis_buku'.",
        "",
        "Tidak ada atribut name='input_text'.",
        "Form memakai method='post', bukan GET."
      ]
    },
    {
      stage: "Visual Kode Asli • Dynamic Browser UI",
      img: "assets/mp/crop_browser_card.png",
      q: "Lihat tombol merah 'Hapus' pada kartu buku 'AKSI MASSA' di atas. Route Flask mana yang dipanggil ketika tombol itu diklik?",
      opts: [
        "@app.route('/delete', methods=['POST'])",
        "@app.route('/delete/<int:id>')",
        "@app.route('/edit/<int:id>')",
        "@app.route('/add')"
      ],
      ans: 1,
      right: "Setiap kartu buku punya tombol <a href=\"{{ url_for('delete', id=b.id) }}\"> yang memanggil @app.route('/delete/<int:id>') untuk menghapus baris sesuai id kartu tersebut.",
      wrong: [
        "Tombol memakai tag <a> (method GET) dan membutuhkan parameter <int:id>.",
        "",
        "/edit/<int:id> adalah tombol abu-abu Edit.",
        "/add adalah tombol ungu '+ Tambah Buku'."
      ]
    },
    {
      stage: "Konsep Dasar • Kenapa Pakai Placeholder '?'",
      code: { file: "app.py", start: 1, hl: [2], lines: [
        "judul = request.form.get('judul', '')",
        "conn.execute('INSERT INTO books (judul, penulis) VALUES (?, ?)', (judul, penulis))"
      ]},
      q: "Mengapa di SQLite query kita wajib memakai tanda `?` dengan tuple `(judul, penulis)` dan TIDAK memakai f-string `VALUES ('{judul}', '{penulis}')`?",
      opts: [
        "Karena f-string tidak bisa dipakai di Python 3",
        "Untuk mencegah serangan SQL Injection sekaligus aman jika input user mengandung tanda kutip (misal buku: Jum'at)",
        "Karena SQLite hanya menerima maksimal 2 huruf tanpa tanda ?",
        "Supaya kode CSS menjadi biru"
      ],
      ans: 1,
      right: "Parameterized query (?, ?) memisahkan teks perintah SQL dan nilai input user sehingga aman dari SQL Injection maupun error karakter tanda kutip.",
      wrong: [
        "f-string valid di Python 3, tapi berbahaya bila digabung langsung ke query SQL.",
        "",
        "Tidak ada batasan 2 huruf.",
        "Tidak ada hubungannya dengan CSS."
      ]
    },
    {
      stage: "Konsep Dasar • Error 405 Method Not Allowed",
      code: { file: "app.py", start: 1, hl: [1], lines: [
        "@app.route('/add')",
        "def add():",
        "    if request.method == 'POST':",
        "        return redirect(url_for('index'))",
        "    return render_template('add.html')"
      ]},
      q: "Ketika form `<form method='post'>` di add.html disubmit ke route pada kode di atas, browser memunculkan **405 Method Not Allowed**. Kenapa?",
      opts: [
        "Karena port 5000 sedang dipakai aplikasi lain",
        "Karena @app.route('/add') lupa diberi methods=['GET', 'POST'] sehingga secara default Flask hanya mengizinkan GET",
        "Karena add.html belum memiliki tag </table>",
        "Karena lupa mengimport sqlite3"
      ],
      ans: 1,
      right: "Tambahkan `@app.route('/add', methods=['GET', 'POST'])` agar route mengizinkan tampilan form (GET) maupun pengiriman data (POST).",
      wrong: [
        "Port bentrok mencegah server start.",
        "",
        "Tag HTML tidak memicu 405.",
        "sqlite3 tidak berhubungan dengan status HTTP 405."
      ]
    }
  ],

  cases: [
    {
      id: "klinik",
      badge: "KASUS #1 • FOLDER 01 (PRIORITAS UTAMA)",
      folderHint: "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/01 Klinik Kesehatan Mental Kampus",
      title: "Klinik Kesehatan Mental Kampus",
      source: "REMED UCP2 & KLINIK",
      color: "#dc2626",
      targetMin: 45,
      story: "Klinik kampus butuh aplikasi web Flask + SQLite untuk mencatat skrining kesehatan mental mahasiswa, memvalidasi identitas & indikator harian secara ketat, menjalankan fungsi prediksi_risiko(tidur, stres, cemas) yang mengembalikan 2 nilai (teks + warna hex), serta menampilkan riwayat tabel yang bisa dicari, diedit, dan dihapus konselor.",
      schema: "CREATE TABLE IF NOT EXISTS konseling (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama TEXT NOT NULL,\n    nim TEXT NOT NULL,\n    semester INTEGER NOT NULL,\n    jam_tidur REAL NOT NULL,\n    tingkat_stres INTEGER NOT NULL,\n    kecemasan TEXT NOT NULL,\n    hasil TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      reqs: [
        "Form input: Nama (wajib tanpa angka), NIM (angka 5-15 digit), Semester (bulat 1-14), Jam Tidur (angka 1-24), Tingkat Stres (bulat 1-10), Status Kecemasan (<select>: Rendah/Sedang/Tinggi).",
        "Fungsi prediksi_risiko(tidur, stres, cemas) return 2 nilai (hasil, warna): >=8 ('Risiko Tinggi','#DC2626'), 5-7 ('Risiko Sedang','#FACC15'), <5 ('Risiko Rendah','#16A34A').",
        "Jika validasi gagal, hentikan simpan DB dan tampilkan pesan {% if error %} di halaman form.",
        "Halaman '/' tampilkan tabel + badge warna, bar cari (?q= nama/NIM), tombol Edit (/edit/<id>) & Hapus (/delete/<id>)."
      ],
      steps: [
        "Tahap 1 — Buat folder, file app.py + templates/ (index.html, add.html, edit.html) + static/style.css. Tulis connectdb() pakai row_factory=sqlite3.Row dan init_db() untuk 9 kolom tabel konseling.",
        "Tahap 2 — Buat fungsi prediksi_risiko(jam_tidur, tingkat_stres, kecemasan) yang mengembalikan 2 nilai tuple ('Risiko ...', '#HEX').",
        "Tahap 3 — Buat route '/' untuk menampilkan seluruh baris tabel + opsional search ?q= memakai request.args.get('q', '').",
        "Tahap 4 — Buat route '/add' (GET & POST): validasi nama tanpa angka, NIM digit 5-15, semester int 1-14, tidur float 1-24, stres int 1-10, kecemasan dipilih -> baru panggil prediksi & INSERT + commit() + redirect.",
        "Tahap 5 — Buat '/edit/<int:id>' (hitung ulang prediksi saat update!) dan '/delete/<int:id>', lalu uji dengan input salah (semester 20, stres 5.5) di browser."
      ],
      appPy: [
        "import sqlite3",
        "from flask import Flask, render_template, request, redirect, url_for",
        "",
        "app = Flask(__name__)",
        "DB_NAME = 'klinik_kampus.db'",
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
        "@app.route('/edit/<int:id>', methods=['GET', 'POST'])",
        "def edit(id):",
        "    conn = connectdb()",
        "    row = conn.execute('SELECT * FROM konseling WHERE id = ?', (id,)).fetchone()",
        "    if not row: conn.close(); return 'Data tidak ditemukan', 404",
        "    if request.method == 'POST':",
        "        nama = request.form.get('nama', '').strip()",
        "        nim = request.form.get('nim', '').strip()",
        "        sem_s = request.form.get('semester', '').strip()",
        "        tidur_s = request.form.get('jam_tidur', '').strip().replace(',', '.')",
        "        stres_s = request.form.get('tingkat_stres', '').strip()",
        "        cemas = request.form.get('kecemasan', '').strip()",
        "        try:",
        "            sem = int(sem_s); tidur = float(tidur_s); stres = int(stres_s)",
        "            assert nama and not any(c.isdigit() for c in nama) and nim.isdigit() and 5 <= len(nim) <= 15",
        "            assert 1 <= sem <= 14 and 1 <= tidur <= 24 and 1 <= stres <= 10 and cemas in ('Rendah','Sedang','Tinggi')",
        "        except (ValueError, AssertionError):",
        "            conn.close(); return render_template('edit.html', row=row, error='Periksa kembali input Anda!')",
        "        hasil, warna = prediksi_risiko(tidur, stres, cemas)",
        "        conn.execute('UPDATE konseling SET nama=?,nim=?,semester=?,jam_tidur=?,tingkat_stres=?,kecemasan=?,hasil=?,warna=? WHERE id=?',",
        "                     (nama, nim, sem, tidur, stres, cemas, hasil, warna, id))",
        "        conn.commit(); conn.close(); return redirect(url_for('index'))",
        "    conn.close(); return render_template('edit.html', row=row)",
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
        "<!-- Badge Warna Risiko di templates/index.html -->",
        "<td>",
        "  <span class='badge' style='background:{{ r.warna }};",
        "        color:{% if r.warna == \"#FACC15\" %}#000{% else %}#fff{% endif %};'>",
        "    {{ r.hasil }}",
        "  </span>",
        "</td>",
        "",
        "<!-- Form Input di templates/add.html -->",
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
          stage: "Tahap 1 • Konsep & SQLite",
          img: "assets/mp/crop_sqlite_initdb.png",
          q: "Perhatikan sorotan kode VS Code di atas (baris 43-64 `init_db()`). Kenapa kita menggunakan `CREATE TABLE IF NOT EXISTS ...` dan bukan hanya `CREATE TABLE ...`?",
          opts: [
            "Supaya tidak terjadi error OperationalError: table already exists ketika app.py dijalankan untuk kedua kalinya",
            "Agar tabel otomatis menghapus semua isi lama setiap kali server dinyalakan",
            "Karena SQLite melarang membuat tabel tanpa kata IF NOT EXISTS",
            "Untuk mempercepat proses CSS di browser"
          ],
          ans: 0,
          right: "IF NOT EXISTS aman membuat tabel di run pertama, dan melewati pembuatan tabel (tanpa menghapus data) pada run berikutnya.",
          wrong: ["", "Justru menjaga agar data lama tetap aman.", "Secara SQL valid tanpa IF NOT EXISTS, tetapi akan crash saat dijalankan ke-2 kalinya.", "Tidak terkait CSS."]
        },
        {
          stage: "Tahap 2 • Aturan Logika",
          code: { file: "app.py", start: 21, hl: [2, 3, 4], lines: [
            "def prediksi_risiko(jam_tidur, tingkat_stres, kecemasan):",
            "    if tingkat_stres >= 8:        return 'Risiko Tinggi', '#DC2626'",
            "    elif 5 <= tingkat_stres <= 7: return 'Risiko Sedang', '#FACC15'",
            "    else:                         return 'Risiko Rendah', '#16A34A'"
          ]},
          q: "Jika mahasiswa mengisi `jam_tidur = 4`, `tingkat_stres = 7`, `kecemasan = 'Tinggi'`, nilai apa yang dikembalikan fungsi di atas?",
          opts: [
            "('Risiko Tinggi', '#DC2626')",
            "('Risiko Sedang', '#FACC15')",
            "('Risiko Rendah', '#16A34A')",
            "Error karena jam_tidur & kecemasan tidak dipakai di if"
          ],
          ans: 1,
          right: "Sesuai aturan soal bertingkat, tingkat_stres = 7 masuk rentang 5 <= 7 <= 7 sehingga return ('Risiko Sedang', '#FACC15'). Parameter jam_tidur dan kecemasan tetap diterima agar signature sesuai ketentuan.",
          wrong: [">= 8 baru Risiko Tinggi.", "", "< 5 baru Risiko Rendah.", "Parameter tidak wajib dipakai di dalam blok if."]
        },
        {
          stage: "Tahap 3 • Validasi Nama",
          code: { file: "app.py", start: 40, hl: [3, 4], lines: [
            "nama = request.form.get('nama', '').strip()",
            "nim = request.form.get('nim', '').strip()",
            "if not nama or any(c.isdigit() for c in nama):",
            "    return render_template('add.html', error='Nama wajib & tanpa angka!')"
          ]},
          q: "Apa fungsi ekspresi `any(c.isdigit() for c in nama)` pada baris yang disorot?",
          opts: [
            "Menghitung jumlah huruf pada nama mahasiswa",
            "Mengecek apakah ada minimal 1 karakter angka di dalam nama (misal 'Budi123') agar langsung ditolak",
            "Mengubah semua huruf menjadi kapital",
            "Mengizinkan nama berisi angka saja"
          ],
          ans: 1,
          right: "any(...) bernilai True jika ada karakter c yang merupakan digit angka, sedangkan nama seperti 'M. Rizky' (ada titik & spasi) tetap diizinkan.",
          wrong: ["Itu len(nama).", "", "Itu .upper().", "Justru menolak jika ada angka."]
        },
        {
          stage: "Tahap 3 • Validasi Semester",
          code: { file: "app.py", start: 48, hl: [2, 3], lines: [
            "try:",
            "    sem = int(sem_s); tidur = float(tidur_s); stres = int(stres_s)",
            "    assert 1 <= sem <= 14 and 1 <= tidur <= 24 and 1 <= stres <= 10",
            "except (ValueError, AssertionError):",
            "    return render_template('add.html', error='Semester 1-14, Tidur 1-24, Stres bulat 1-10!')"
          ]},
          q: "Mahasiswa mengetik semester `'20'` atau jam tidur `'25'`. Exception apa yang muncul pada baris 50 sehingga ditangkap blok `except`?",
          opts: [
            "ValueError",
            "AssertionError",
            "KeyError",
            "ZeroDivisionError"
          ],
          ans: 1,
          right: "int('20') berhasil jadi angka 20, tetapi syarat `1 <= 20 <= 14` False sehingga `assert` melempar AssertionError!",
          wrong: ["ValueError terjadi jika input berupa huruf/desimal pada int('5.5').", "", "KeyError untuk key dict tidak ada.", "Tidak ada pembagian nol."]
        },
        {
          stage: "Tahap 3 • Validasi Stres Bulat",
          code: { file: "app.py", start: 48, hl: [2], lines: [
            "try:",
            "    sem = int(sem_s); tidur = float(tidur_s); stres = int(stres_s)",
            "    assert 1 <= sem <= 14 and 1 <= tidur <= 24 and 1 <= stres <= 10",
            "except (ValueError, AssertionError):",
            "    return render_template('add.html', error='Input invalid!')"
          ]},
          q: "Jika user menginput `jam_tidur = '6,5'` (koma) dan `tingkat_stres = '5.5'` (desimal), bagaimana hasilnya?",
          opts: [
            "Keduanya sukses disimpan",
            "jam_tidur lolos (karena replace(',', '.')), tetapi int('5.5') melempar ValueError karena tingkat_stres wajib bilangan bulat",
            "jam_tidur gagal, stres lolos",
            "Server crash dengan error 500"
          ],
          ans: 1,
          right: "tidur_s sudah di-.replace(',', '.') untuk float(), sementara stres memakai int() sehingga string desimal '5.5' ditolak dengan ValueError.",
          wrong: ["stres tidak boleh desimal sesuai syarat soal.", "", "Sebaliknya: tidur menerima float, stres hanya int.", "Ditangkap try-except sehingga aman tidak crash."]
        },
        {
          stage: "Tahap 3 • Validasi Combobox Dropdown",
          code: { file: "templates/add.html", start: 1, hl: [2], lines: [
            "<select name='kecemasan' required>",
            "  <option value=''>-- Pilih Kecemasan --</option>",
            "  <option value='Rendah'>Rendah</option>",
            "</select>"
          ]},
          q: "Mengapa opsi pertama `-- Pilih Kecemasan --` pada `<select>` wajib diberi `value=''` (string kosong)?",
          opts: [
            "Supaya user tidak langsung mensubmit '-- Pilih Kecemasan --' sebagai isi valid di database; HTML required & Python cek `if cemas not in (...)` langsung menahannya",
            "Karena tag <option> tidak boleh memiliki huruf kapital",
            "Supaya warnanya otomatis menjadi merah",
            "Agar Python tidak perlu memakai request.form"
          ],
          ans: 0,
          right: "Jika value='' tidak ditulis, browser akan mengirim teks '-- Pilih Kecemasan --' dan lolos atribut required! Dengan value='', validasi langsung menolaknya.",
          wrong: ["", "Huruf kapital bebas di dalam teks option.", "Warna diatur CSS.", "Tetap dibaca request.form."]
        },
        {
          stage: "Tahap 4 • Pencarian ?q= di SQLite",
          code: { file: "app.py", start: 26, hl: [3, 5], lines: [
            "@app.route('/')",
            "def index():",
            "    q = request.args.get('q', '').strip()",
            "    conn = connectdb()",
            "    if q:",
            "        rows = conn.execute('SELECT * FROM konseling WHERE nama LIKE ? OR nim LIKE ?', (f'%{q}%', f'%{q}%')).fetchall()"
          ]},
          q: "Fungsi karakter `%` pada `f'%{q}%'` di SQL `LIKE ?` adalah...",
          opts: [
            "Menghitung sisa bagi (modulo) kolom nama",
            "Wildcard pencarian agar kata yang dicari cocok meskipun berada di awal, tengah, atau akhir nama/NIM",
            "Membatasi hasil pencarian hanya 100 baris",
            "Menghapus spasi di dalam database"
          ],
          ans: 1,
          right: "Dalam SQL LIKE, `%budi%` cocok dengan 'Budi Santoso', 'Ahmad Budi', maupun 'Setiabudi'.",
          wrong: ["Di Python % di angka adalah modulo, tapi di string SQL LIKE % adalah wildcard.", "", "Itu LIMIT 100.", "Penghapusan spasi di Python adalah .strip()."]
        },
        {
          stage: "Tahap 4 • Sinkronisasi Saat Edit Data",
          code: { file: "app.py", start: 70, hl: [4, 5], lines: [
            "# Di dalam fungsi edit(id) saat request.method == 'POST':",
            "# ... setelah validasi sem, tidur, stres, cemas ...",
            "hasil, warna = prediksi_risiko(tidur, stres, cemas)",
            "conn.execute('UPDATE konseling SET nama=?,...,hasil=?,warna=? WHERE id=?',",
            "             (nama, ..., hasil, warna, id))"
          ]},
          q: "Mengapa di dalam `edit(id)` kita wajib memanggil ulang `prediksi_risiko(...)` sebelum `UPDATE`?",
          opts: [
            "Kalau konselor mengubah tingkat_stres dari 9 menjadi 3 saat Edit, kolom hasil & warna di SQLite ikut berubah jadi Risiko Rendah Hijau",
            "Karena UPDATE di SQLite akan error jika tidak memanggil fungsi Python lain",
            "Supaya ID baris berubah menjadi ID baru",
            "Untuk menghapus data lama di add.html"
          ],
          ans: 0,
          right: "Tanpa menghitung ulang, stres bisa berubah jadi 3 tapi tabel tetap menampilkan 'Risiko Tinggi' berwarna merah (data tidak sinkron).",
          wrong: ["", "SQLite tidak mengharuskan pemanggilan fungsi lain.", "ID tetap sama (WHERE id = ?).", "Tidak menyentuh add.html."]
        },
        {
          stage: "Tahap 5 • Badge Warna di HTML Jinja2",
          code: { file: "templates/index.html", start: 10, hl: [2, 3], lines: [
            "<td>",
            "  <span class='badge' style='background:{{ r.warna }};",
            "        color:{% if r.warna == \"#FACC15\" %}#000{% else %}#fff{% endif %};'>",
            "    {{ r.hasil }}",
            "  </span>",
            "</td>"
          ]},
          q: "Fungsi potongan kode Jinja2 yang disorot kuning pada baris 11-12 tersebut adalah...",
          opts: [
            "Menyembunyikan baris tabel jika warnanya kuning",
            "Memasang background badge sesuai kode_warna di database, dan memakai teks hitam (#000) khusus saat latar kuning agar tetap terbaca",
            "Mengirim nilai warna ke Python via POST",
            "Membuat tabel otomatis bisa diurutkan"
          ],
          ans: 1,
          right: "Inline style Jinja2 membaca r.warna dari database untuk background badge dan menyesuaikan warna teks demi kontras.",
          wrong: ["Semua baris tetap tampil.", "", "Ini tampilan HTML ke browser (output), bukan kirim input.", "Bukan fungsi sorting."]
        },
        {
          stage: "Tahap 5 • Hapus Data & PRG",
          code: { file: "app.py", start: 82, hl: [3, 4], lines: [
            "@app.route('/delete/<int:id>')",
            "def delete(id):",
            "    conn = connectdb()",
            "    conn.execute('DELETE FROM konseling WHERE id = ?', (id,))",
            "    conn.commit(); conn.close()",
            "    return redirect(url_for('index'))"
          ]},
          q: "Apa yang terjadi jika pada query `DELETE FROM konseling WHERE id = ?`, kita lupa menulis klausa `WHERE id = ?` (menjadi `DELETE FROM konseling`)?",
          opts: [
            "Flask menolak query tersebut dan menampilkan peringatan",
            "SELURUH isi data konseling di database terhapus habis sekaligus saat 1 tombol Hapus diklik!",
            "Hanya baris terakhir yang terhapus",
            "Terjadi SyntaxError SQL"
          ],
          ans: 1,
          right: "Secara SQL, DELETE tanpa WHERE adalah sintaks valid yang langsung mengosongkan SELURUH isi tabel!",
          wrong: ["SQLite menganggapnya valid tanpa peringatan.", "", "Semua baris, bukan hanya baris terakhir.", "Sintaks SQL tetap valid namun sangat berbahaya."]
        }
      ]
    },

    {
      id: "laundry",
      badge: "KASUS #2 • FOLDER 04 (HITUNG + STATUS)",
      folderHint: "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/04 Laundry Express Mahasiswa",
      title: "Laundry Express & Servis Bengkel",
      source: "Folder 04 Laundry & Folder 07 Bengkel (UCP 2)",
      color: "#0284c7",
      targetMin: 40,
      story: "Aplikasi web kasir/antrean laundry (atau servis motor) memakai Flask + SQLite. Menghitung total biaya + diskon 10% (jika berat >= 5 kg), menentukan kategori antrean 2 nilai warna, status awal 'Diproses', serta menyediakan tombol 1-klik /selesai/<id>.",
      schema: "CREATE TABLE IF NOT EXISTS transaksi_laundry (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    pelanggan TEXT NOT NULL,\n    hp TEXT NOT NULL,\n    paket TEXT NOT NULL,\n    berat REAL NOT NULL,\n    total INTEGER NOT NULL,\n    kategori TEXT NOT NULL,\n    warna TEXT NOT NULL,\n    status TEXT NOT NULL\n);",
      reqs: [
        "Input: Pelanggan, No HP (angka 10-15 digit), Paket (<select>: Reguler 6000, Kilat 10000, Dry Clean 15000), Berat (0.5 - 50.0 kg).",
        "Hitung otomatis: subtotal = berat * tarif; diskon 10% jika berat >= 5 kg. Status awal = 'Diproses'.",
        "Aturan kategori antrean: Kilat or berat >= 10 -> ('Prioritas Tinggi','#DC2626'), berat >= 5 -> ('Antrean Sedang','#FACC15'), else -> ('Antrean Reguler','#16A34A').",
        "Route /selesai/<int:id> ubah status jadi 'Selesai', plus total pemasukan di halaman '/'."
      ],
      steps: [
        "Tahap 1 — Siapkan kamus tarif TARIF = {'Reguler':6000, 'Kilat':10000, 'Dry Clean':15000} dan tabel SQLite transaksi_laundry.",
        "Tahap 2 — Buat fungsi hitung_pesanan(paket, berat) yang menghitung total (termasuk diskon 10% jika >= 5) sekaligus return (total, kategori, warna).",
        "Tahap 3 — Di /add (POST): validasi pelanggan tidak kosong, hp isdigit 10-15, paket ada di TARIF, berat float 0.5-50.0.",
        "Tahap 4 — Di '/', tampilkan tabel + query SUM(total) dengan COALESCE(..., 0), serta tombol Edit, Selesai, dan Hapus.",
        "Tahap 5 — Buat route '/selesai/<int:id>' yang menjalankan UPDATE status='Selesai' + commit + redirect ke index."
      ],
      appPy: [
        "import sqlite3",
        "from flask import Flask, render_template, request, redirect, url_for",
        "",
        "app = Flask(__name__)",
        "DB_NAME = 'laundry.db'",
        "TARIF = {'Reguler': 6000, 'Kilat': 10000, 'Dry Clean': 15000}",
        "",
        "def connectdb():",
        "    conn = sqlite3.connect(DB_NAME)",
        "    conn.row_factory = sqlite3.Row",
        "    return conn",
        "",
        "def init_db():",
        "    conn = connectdb()",
        "    conn.execute('''CREATE TABLE IF NOT EXISTS transaksi_laundry (",
        "        id INTEGER PRIMARY KEY AUTOINCREMENT, pelanggan TEXT NOT NULL, hp TEXT NOT NULL,",
        "        paket TEXT NOT NULL, berat REAL NOT NULL, total INTEGER NOT NULL,",
        "        kategori TEXT NOT NULL, warna TEXT NOT NULL, status TEXT NOT NULL)''')",
        "    conn.commit(); conn.close()",
        "",
        "def hitung_pesanan(paket, berat):",
        "    subtotal = berat * TARIF[paket]",
        "    if berat >= 5: subtotal *= 0.9",
        "    if paket == 'Kilat' or berat >= 10: kat, w = 'Prioritas Tinggi', '#DC2626'",
        "    elif berat >= 5:                    kat, w = 'Antrean Sedang', '#FACC15'",
        "    else:                               kat, w = 'Antrean Reguler', '#16A34A'",
        "    return int(round(subtotal)), kat, w",
        "",
        "@app.route('/')",
        "def index():",
        "    q = request.args.get('q', '').strip()",
        "    conn = connectdb()",
        "    rows = conn.execute('SELECT * FROM transaksi_laundry WHERE pelanggan LIKE ? ORDER BY id DESC', (f'%{q}%',)).fetchall() if q else conn.execute('SELECT * FROM transaksi_laundry ORDER BY id DESC').fetchall()",
        "    omzet = conn.execute('SELECT COALESCE(SUM(total), 0) FROM transaksi_laundry').fetchone()[0]",
        "    conn.close()",
        "    return render_template('index.html', rows=rows, q=q, omzet=omzet)",
        "",
        "@app.route('/add', methods=['GET', 'POST'])",
        "def add():",
        "    if request.method == 'POST':",
        "        pelanggan = request.form.get('pelanggan', '').strip()",
        "        hp = request.form.get('hp', '').strip()",
        "        paket = request.form.get('paket', '').strip()",
        "        berat_s = request.form.get('berat', '').strip().replace(',', '.')",
        "        if not pelanggan or not hp.isdigit() or not (10 <= len(hp) <= 15) or paket not in TARIF:",
        "            return render_template('add.html', error='Pelanggan, HP 10-15 digit, & Paket wajib valid!')",
        "        try:",
        "            berat = float(berat_s); assert 0.5 <= berat <= 50.0",
        "        except (ValueError, AssertionError):",
        "            return render_template('add.html', error='Berat harus angka 0.5 - 50 kg!')",
        "        total, kat, w = hitung_pesanan(paket, berat)",
        "        conn = connectdb()",
        "        conn.execute('INSERT INTO transaksi_laundry (pelanggan,hp,paket,berat,total,kategori,warna,status) VALUES (?,?,?,?,?,?,?,?)',",
        "                     (pelanggan, hp, paket, berat, total, kat, w, 'Diproses'))",
        "        conn.commit(); conn.close(); return redirect(url_for('index'))",
        "    return render_template('add.html')",
        "",
        "@app.route('/selesai/<int:id>')",
        "def selesai(id):",
        "    conn = connectdb()",
        "    conn.execute(\"UPDATE transaksi_laundry SET status='Selesai' WHERE id=?\", (id,))",
        "    conn.commit(); conn.close(); return redirect(url_for('index'))",
        "",
        "@app.route('/delete/<int:id>')",
        "def delete(id):",
        "    conn = connectdb()",
        "    conn.execute('DELETE FROM transaksi_laundry WHERE id=?', (id,))",
        "    conn.commit(); conn.close(); return redirect(url_for('index'))",
        "",
        "if __name__ == '__main__':",
        "    init_db(); app.run(debug=True)"
      ].join("\n"),
      htmlCode: [
        "<!-- Tampilan Total Rupiah + Tombol Selesai 1-klik di index.html -->",
        "<p>Total Omzet: <b>Rp {{ '{:,}'.format(omzet).replace(',', '.') }}</b></p>",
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
          stage: "Tahap 1 • Dictionary Tarif Python",
          code: { file: "app.py", start: 6, hl: [1, 3], lines: [
            "TARIF = {'Reguler': 6000, 'Kilat': 10000, 'Dry Clean': 15000}",
            "def hitung_pesanan(paket, berat):",
            "    subtotal = berat * TARIF[paket]"
          ]},
          q: "Apa tujuan menyimpan daftar harga paket dalam dictionary `TARIF = {...}` dibanding menulis 3 cabang if-elif untuk harga?",
          opts: [
            "Agar kode lebih ringkas, mudah dibaca, dan validasi `paket not in TARIF` bisa langsung memeriksa pilihan dropdown sekaligus",
            "Karena Flask melarang if-elif lebih dari dua kali",
            "Agar harga otomatis tersimpan tanpa SQLite",
            "Supaya HTML tidak perlu memakai <select>"
          ],
          ans: 0,
          right: "Dictionary memetakan key -> harga sekaligus memudahkan validasi whitelist `paket not in TARIF` dalam 1 baris.",
          wrong: ["", "if-elif boleh sebanyak apa pun.", "Hanya memetakan tarif di memori Python.", "HTML tetap memakai <select>."]
        },
        {
          stage: "Tahap 2 • Logika Diskon & Kategori",
          code: { file: "app.py", start: 21, hl: [3, 4], lines: [
            "def hitung_pesanan(paket, berat):",
            "    subtotal = berat * TARIF[paket]",
            "    if berat >= 5: subtotal *= 0.9",
            "    if paket == 'Kilat' or berat >= 10: kat, w = 'Prioritas Tinggi', '#DC2626'"
          ]},
          q: "Pelanggan memilih paket 'Kilat' (10.000/kg) seberat 5 kg. Berapa nilai `(total, kategori)` yang dihasilkan?",
          opts: [
            "(50000, 'Prioritas Tinggi')",
            "(45000, 'Prioritas Tinggi')",
            "(45000, 'Antrean Sedang')",
            "(30000, 'Antrean Sedang')"
          ],
          ans: 1,
          right: "5 * 10000 = 50000, diskon 10% (berat >= 5) -> 45000. Karena paket == 'Kilat', kategori masuk cabang pertama 'Prioritas Tinggi'.",
          wrong: ["Belum dipotong diskon 10%.", "", "Cabang if pertama mengecek paket == 'Kilat' dulu sebelum berat >= 5.", "30000 adalah tarif Reguler tanpa diskon."]
        },
        {
          stage: "Tahap 3 • Validasi Nomor HP & Berat",
          code: { file: "app.py", start: 42, hl: [1], lines: [
            "if not pelanggan or not hp.isdigit() or not (10 <= len(hp) <= 15) or paket not in TARIF:",
            "    return render_template('add.html', error='Pelanggan, HP 10-15 digit, & Paket wajib valid!')"
          ]},
          q: "Mengapa untuk No HP (`081234567890`) di database sebaiknya disimpan sebagai `TEXT` (bukan `INTEGER`) dan dicek memakai `.isdigit()`?",
          opts: [
            "Karena tipe INTEGER akan menghilangkan angka nol '0' di depan menjadi 81234567890!",
            "Karena SQLite tidak bisa menyimpan 10 digit angka di INTEGER",
            "Karena .isdigit() mengubah string menjadi float",
            "Supaya panjang nomor HP bertambah"
          ],
          ans: 0,
          right: "NIM, No HP, dan kode pos selalu disimpan sebagai TEXT/string agar nol di depan ('08...') tidak hilang, sementara .isdigit() memastikan isinya murni angka.",
          wrong: ["", "INTEGER SQLite bisa menampung hingga 64-bit, masalahnya hanya angka 0 di awal hilang.", ".isdigit() hanya mengembalikan True/False.", "Tidak mengubah panjang string."]
        },
        {
          stage: "Tahap 3 • Validasi Berat Desimal",
          code: { file: "app.py", start: 44, hl: [2], lines: [
            "try:",
            "    berat = float(berat_s); assert 0.5 <= berat <= 50.0",
            "except (ValueError, AssertionError):",
            "    return render_template('add.html', error='Berat harus angka 0.5 - 50 kg!')"
          ]},
          q: "Jika input berat adalah `'-3'` atau `'0'`, mengapa eksekusi berhenti di baris 45?",
          opts: [
            "int('-3') memicu NameError",
            "0.5 <= -3 bernilai False sehingga `assert` melempar AssertionError ke blok except",
            "float('-3') selalu menghasilkan 0",
            "SQLite menolak berat negatif"
          ],
          ans: 1,
          right: "float('-3') sukses menghasilkan -3.0, lalu `assert 0.5 <= -3.0 <= 50.0` gagal dan melempar AssertionError sebelum mencapai INSERT.",
          wrong: ["Tidak ada NameError.", "", "float('-3') bernilai -3.0.", "Dicegah di Python sebelum sampai ke SQLite."]
        },
        {
          stage: "Tahap 4 • SQLite Agregat Omzet",
          code: { file: "app.py", start: 33, hl: [1], lines: [
            "omzet = conn.execute('SELECT COALESCE(SUM(total), 0) FROM transaksi_laundry').fetchone()[0]",
            "conn.close()"
          ]},
          q: "Apa kegunaan `COALESCE(SUM(total), 0)` dan `[0]` di akhir baris tersebut?",
          opts: [
            "Menghitung rata-rata transaksi lalu mengambil item terakhir",
            "Menjumlahkan seluruh kolom total, mengubah NULL menjadi 0 jika tabel masih kosong, lalu [0] mengambil nilai integer-nya",
            "Menghapus data omzet lebih dari 0",
            "Mengembalikan seluruh list baris tabel"
          ],
          ans: 1,
          right: "SUM() pada tabel kosong mengembalikan NULL (None). COALESCE mengubah None menjadi 0, dan fetchone()[0] mengekstrak angka dari Row hasil.",
          wrong: ["Itu AVG(), bukan SUM().", "", "SELECT tidak menghapus data.", "Itu fetchall(), bukan fetchone()[0]."]
        },
        {
          stage: "Tahap 4 • Tombol Aksi Cepat /selesai/<id>",
          code: { file: "app.py", start: 54, hl: [1, 3], lines: [
            "@app.route('/selesai/<int:id>')",
            "def selesai(id):",
            "    conn = connectdb()",
            "    conn.execute(\"UPDATE transaksi_laundry SET status='Selesai' WHERE id=?\", (id,))",
            "    conn.commit(); conn.close(); return redirect(url_for('index'))"
          ]},
          q: "Baris 56 melakukan `UPDATE ... WHERE id=?`. Mengapa tidak perlu membuka halaman form edit terlebih dahulu?",
          opts: [
            "Karena nilai status yang baru ('Selesai') sudah tetap/pasti dan ID baris dikirim langsung lewat URL /selesai/4",
            "Karena SQLite melarang UPDATE di halaman edit",
            "Karena form edit hanya untuk DELETE",
            "Karena browser otomatis tahu biaya akhirnya"
          ],
          ans: 0,
          right: "Aksi 1-klik seperti Selesai / Kembalikan / Diambil cukup mengirim <int:id> di URL dan langsung menjalankan UPDATE + commit + redirect.",
          wrong: ["", "Halaman edit boleh melakukan UPDATE kolom apa pun.", "Edit memang untuk UPDATE.", "Tidak mengubah biaya, hanya status pengerjaan."]
        },
        {
          stage: "Tahap 4 • Lupa commit() di /selesai",
          img: "assets/mp/crop_flask_initdb.png",
          q: "Lihat baris 19-20 `conn.commit()` dan `conn.close()` pada sorotan kode Flask di atas. Jika di `/selesai/<int:id>` kamu lupa memanggil `conn.commit()`, apa gejalanya?",
          opts: [
            "Muncul layar error 500 merah di browser",
            "Halaman kembali ke '/' tanpa error, tetapi badge status di tabel tetap tertulis 'Diproses'",
            "Seluruh database terhapus",
            "Port 6001 langsung mati"
          ],
          ans: 1,
          right: "Ini jebakan nomor 1 di ujian: tanpa commit(), SQLite diam-diam membuang UPDATE saat koneksi ditutup tanpa memunculkan error apa pun.",
          wrong: ["Tidak menimbulkan exception/500.", "", "Data tetap utuh, hanya UPDATE gagal permanen.", "Server tetap menyala normal."]
        },
        {
          stage: "Tahap 5 • Format Ribuan Rupiah Jinja2",
          code: { file: "templates/index.html", start: 1, hl: [1], lines: [
            "<td>Rp {{ '{:,}'.format(r.total).replace(',', '.') }}</td>"
          ]},
          q: "Jika `r.total` bernilai integer `45000`, tampilan apa yang muncul di browser dari baris Jinja2 di atas?",
          opts: [
            "Rp 45000",
            "Rp 45,000",
            "Rp 45.000",
            "Rp 45.00"
          ],
          ans: 2,
          right: "'{:,}'.format(45000) menghasilkan '45,000', lalu .replace(',', '.') mengubah koma menjadi titik format Indonesia '45.000'.",
          wrong: ["Sudah diformat pemisah ribuan.", "Koma diganti titik oleh .replace(',', '.').", "", "Tidak ada desimal .00."]
        },
        {
          stage: "Tahap 5 • Menyembunyikan Tombol Saat Selesai",
          code: { file: "templates/index.html", start: 10, hl: [1, 3], lines: [
            "{% if r.status != 'Selesai' %}",
            "  <a href=\"{{ url_for('selesai', id=r.id) }}\" class='btn ok'>Selesai</a>",
            "{% endif %}"
          ]},
          q: "Apa fungsi blok `{% if r.status != 'Selesai' %}` pada kolom aksi tabel index.html?",
          opts: [
            "Menghapus baris yang sudah selesai dari database SQLite",
            "Menampilkan tombol 'Selesai' hanya untuk pesanan yang belum selesai, sehingga pesanan selesai tidak perlu diklik lagi",
            "Mengunci tombol Hapus",
            "Memaksa user mengetik password"
          ],
          ans: 1,
          right: "Kontrol tampilan Jinja2 membuat UI bersih: tombol aksi Selesai hanya muncul bila status transaksi belum 'Selesai'.",
          wrong: ["Jinja2 hanya mengatur HTML, tidak menghapus SQLite.", "", "Tombol Hapus ada di luar blok {% if %}.", "Tidak ada password."]
        },
        {
          stage: "Tahap 5 • Koneksi CSS di Semua Halaman",
          code: { file: "templates/add.html", start: 1, hl: [3], lines: [
            "<head>",
            "  <title>Tambah Transaksi</title>",
            "  <link rel='stylesheet' href=\"{{ url_for('static', filename='style.css') }}\">",
            "</head>"
          ]},
          q: "Di halaman `/` CSS tampil bagus, tetapi waktu kamu pindah ke `/edit/2` tampilannya mendadak polos berantakan karena di edit.html tertulis `href='static/style.css'`. Mengapa?",
          opts: [
            "Karena di route /edit/2 browser mencari path relatif ke /edit/static/style.css (404), bukan memakai url_for('static', ...)",
            "Karena CSS hanya mendukung 1 halaman saja",
            "Karena Flask menghapus static/style.css saat mode Edit",
            "Karena <form> menonaktifkan CSS"
          ],
          ans: 0,
          right: "Path relatif 'static/style.css' di URL bertingkat '/edit/2' akan diarahkan ke '/edit/static/style.css'. Selalu gunakan {{ url_for('static', filename='style.css') }}!",
          wrong: ["", "CSS berlaku di semua template yang me-link-nya.", "Tidak menghapus file CSS.", "Form tetap bisa di-style CSS."]
        }
      ]
    },

    {
      id: "buku",
      badge: "KASUS #3 • FOLDER 06 (MODUL 15 + UCP 2)",
      folderHint: "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/06 Peminjaman Buku Perpustakaan",
      title: "Perpustakaan & Peminjaman Buku",
      source: "FlaskSQLite_118 + Folder 06 & PEMINJAMAN BUKU",
      color: "#15803d",
      targetMin: 40,
      story: "Pengembangan langsung dari project Modul 15 (FlaskSQLite_118) ditambah komponen peminjaman UCP 2: mencatat judul buku, peminjam, NIM, durasi pinjam (1-30 hari), kondisi buku, evaluasi prioritas pantau bertingkat warna, dan tombol Kembalikan (/kembali/<id>).",
      schema: "CREATE TABLE IF NOT EXISTS peminjaman (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    judul TEXT NOT NULL,\n    peminjam TEXT NOT NULL,\n    nim TEXT NOT NULL,\n    durasi INTEGER NOT NULL,\n    kondisi TEXT NOT NULL,\n    prioritas TEXT NOT NULL,\n    warna TEXT NOT NULL,\n    status TEXT NOT NULL\n);",
      reqs: [
        "Input: Judul Buku, Nama Peminjam, NIM (angka 5-15 digit), Durasi Pinjam (bulat 1-30 hari), Kondisi (<select>: Baik, Sedikit Rusak, Koleksi Langka).",
        "Aturan bertingkat: durasi >= 14 or kondisi == 'Koleksi Langka' -> ('Prioritas Tinggi','#DC2626'), 7 <= durasi <= 13 -> ('Prioritas Sedang','#FACC15'), < 7 -> ('Prioritas Rendah','#16A34A').",
        "Route /edit/<int:id> cek 'if not book: return ..., 404'; route /kembali/<int:id> ubah status='Dikembalikan'.",
        "Search ?q= berdasarkan judul atau nama peminjam."
      ],
      steps: [
        "Tahap 1 — Buat init_db() tabel peminjaman (atau books.db dari modul) lengkap dengan connectdb() sqlite3.Row.",
        "Tahap 2 — Buat fungsi evaluasi_peminjaman(durasi, kondisi) mengembalikan 2 nilai (prioritas, warna).",
        "Tahap 3 — Buat route '/' dengan card-list atau tabel + pencarian ?q=.",
        "Tahap 4 — Buat route '/add' + validasi NIM 5-15 digit, durasi bulat 1-30, kondisi dropdown, status awal 'Dipinjam'.",
        "Tahap 5 — Buat '/edit/<int:id>' (isi value='{{ book.judul }}' + select selected), '/kembali/<int:id>', dan '/delete/<int:id>'."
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
        "    conn.execute('''CREATE TABLE IF NOT EXISTS peminjaman (",
        "        id INTEGER PRIMARY KEY AUTOINCREMENT, judul TEXT NOT NULL, peminjam TEXT NOT NULL,",
        "        nim TEXT NOT NULL, durasi INTEGER NOT NULL, kondisi TEXT NOT NULL,",
        "        prioritas TEXT NOT NULL, warna TEXT NOT NULL, status TEXT NOT NULL)''')",
        "    conn.commit(); conn.close()",
        "",
        "def evaluasi_peminjaman(durasi, kondisi):",
        "    if durasi >= 14 or kondisi == 'Koleksi Langka': return 'Prioritas Tinggi', '#DC2626'",
        "    elif 7 <= durasi <= 13:                         return 'Prioritas Sedang', '#FACC15'",
        "    return 'Prioritas Rendah', '#16A34A'",
        "",
        "@app.route('/')",
        "def index():",
        "    q = request.args.get('q', '').strip()",
        "    conn = connectdb()",
        "    if q:",
        "        books = conn.execute('SELECT * FROM peminjaman WHERE judul LIKE ? OR peminjam LIKE ?', (f'%{q}%', f'%{q}%')).fetchall()",
        "    else:",
        "        books = conn.execute('SELECT * FROM peminjaman ORDER BY id DESC').fetchall()",
        "    conn.close()",
        "    return render_template('index.html', books=books, q=q)",
        "",
        "@app.route('/add', methods=['GET', 'POST'])",
        "def add():",
        "    if request.method == 'POST':",
        "        judul = request.form.get('judul', '').strip()",
        "        peminjam = request.form.get('peminjam', '').strip()",
        "        nim = request.form.get('nim', '').strip()",
        "        dur_s = request.form.get('durasi', '').strip()",
        "        kondisi = request.form.get('kondisi', '').strip()",
        "        if not judul or not peminjam or not nim.isdigit() or not (5 <= len(nim) <= 15) or not dur_s.isdigit():",
        "            return render_template('add.html', error='Judul, Peminjam, NIM angka, & Durasi wajib valid!')",
        "        durasi = int(dur_s)",
        "        if not (1 <= durasi <= 30) or kondisi not in ('Baik', 'Sedikit Rusak', 'Koleksi Langka'):",
        "            return render_template('add.html', error='Durasi harus 1-30 hari & Kondisi wajib dipilih!')",
        "        prio, warna = evaluasi_peminjaman(durasi, kondisi)",
        "        conn = connectdb()",
        "        conn.execute('INSERT INTO peminjaman (judul,peminjam,nim,durasi,kondisi,prioritas,warna,status) VALUES (?,?,?,?,?,?,?,?)',",
        "                     (judul, peminjam, nim, durasi, kondisi, prio, warna, 'Dipinjam'))",
        "        conn.commit(); conn.close(); return redirect(url_for('index'))",
        "    return render_template('add.html')",
        "",
        "@app.route('/edit/<int:id>', methods=['GET', 'POST'])",
        "def edit(id):",
        "    conn = connectdb()",
        "    book = conn.execute('SELECT * FROM peminjaman WHERE id = ?', (id,)).fetchone()",
        "    if not book: conn.close(); return 'Buku tidak ditemukan', 404",
        "    if request.method == 'POST':",
        "        judul = request.form.get('judul', '').strip()",
        "        peminjam = request.form.get('peminjam', '').strip()",
        "        nim = request.form.get('nim', '').strip()",
        "        dur_s = request.form.get('durasi', '').strip()",
        "        kondisi = request.form.get('kondisi', '').strip()",
        "        if not judul or not peminjam or not nim.isdigit() or not dur_s.isdigit() or not (1 <= int(dur_s) <= 30):",
        "            conn.close(); return render_template('edit.html', book=book, error='Input edit invalid!')",
        "        durasi = int(dur_s)",
        "        prio, warna = evaluasi_peminjaman(durasi, kondisi)",
        "        conn.execute('UPDATE peminjaman SET judul=?,peminjam=?,nim=?,durasi=?,kondisi=?,prioritas=?,warna=? WHERE id=?',",
        "                     (judul, peminjam, nim, durasi, kondisi, prio, warna, id))",
        "        conn.commit(); conn.close(); return redirect(url_for('index'))",
        "    conn.close(); return render_template('edit.html', book=book)",
        "",
        "@app.route('/kembali/<int:id>')",
        "def kembali(id):",
        "    conn = connectdb()",
        "    conn.execute(\"UPDATE peminjaman SET status='Dikembalikan' WHERE id=?\", (id,))",
        "    conn.commit(); conn.close(); return redirect(url_for('index'))",
        "",
        "@app.route('/delete/<int:id>')",
        "def delete(id):",
        "    conn = connectdb()",
        "    conn.execute('DELETE FROM peminjaman WHERE id = ?', (id,))",
        "    conn.commit(); conn.close(); return redirect(url_for('index'))",
        "",
        "if __name__ == '__main__':",
        "    init_db(); app.run(host='0.0.0.0', port=6001, debug=True)"
      ].join("\n"),
      htmlCode: [
        "<!-- Cara isi nilai lama & opsi dropdown terpilih di templates/edit.html -->",
        "<form method='post'>",
        "  <input type='text' name='judul' value='{{ book.judul }}' required>",
        "  <select name='kondisi' required>",
        "    <option value='Baik' {% if book.kondisi == 'Baik' %}selected{% endif %}>Baik</option>",
        "    <option value='Sedikit Rusak' {% if book.kondisi == 'Sedikit Rusak' %}selected{% endif %}>Sedikit Rusak</option>",
        "    <option value='Koleksi Langka' {% if book.kondisi == 'Koleksi Langka' %}selected{% endif %}>Koleksi Langka</option>",
        "  </select>",
        "  <button type='submit'>Update</button>",
        "</form>"
      ].join("\n"),
      quizzes: [
        {
          stage: "Tahap 1 • Host & Port Flask",
          code: { file: "FlaskSQLite_118/app.py", start: 68, hl: [3], lines: [
            "if __name__ == '__main__':",
            "    init_db()",
            "    app.run(host='0.0.0.0', port=6001, debug=True)"
          ]},
          q: "Lihat baris 70 pada kode asli `FlaskSQLite_118/app.py` di atas: `app.run(host='0.0.0.0', port=6001, debug=True)`. Apa fungsi parameter `debug=True` saat kamu mengerjakan ujian 90 menit?",
          opts: [
            "Menghapus database setiap 5 menit",
            "Server otomatis restart saat kamu Save kode di VS Code & menampilkan pesan detail error jika terjadi kesalahan Python",
            "Memaksa browser membuka port 80",
            "Mengunci database agar tidak bisa di-edit"
          ],
          ans: 1,
          right: "debug=True memberikan fitur auto-reload tiap kali file .py disimpan dan menampilkan interactive traceback di browser saat ada bug.",
          wrong: ["", "", "Port tetap sesuai argumen port=6001.", "Tidak mengunci database."]
        },
        {
          stage: "Tahap 2 • Evaluasi Dua Parameter",
          code: { file: "app.py", start: 20, hl: [2], lines: [
            "def evaluasi_peminjaman(durasi, kondisi):",
            "    if durasi >= 14 or kondisi == 'Koleksi Langka': return 'Prioritas Tinggi', '#DC2626'",
            "    elif 7 <= durasi <= 13:                         return 'Prioritas Sedang', '#FACC15'",
            "    return 'Prioritas Rendah', '#16A34A'"
          ]},
          q: "Mahasiswa meminjam buku selama `3 hari` saja, tetapi kondisinya `'Koleksi Langka'`. Apa hasil fungsi di atas?",
          opts: [
            "('Prioritas Tinggi', '#DC2626')",
            "('Prioritas Sedang', '#FACC15')",
            "('Prioritas Rendah', '#16A34A')",
            "Error TypeError"
          ],
          ans: 0,
          right: "Operator `or` bernilai True bila salah satu syarat benar: kondisi == 'Koleksi Langka' True -> langsung masuk cabang 1 ('Prioritas Tinggi', '#DC2626').",
          wrong: ["", "3 hari tidak masuk 7-13, dan kondisi sudah memenuhi cabang 1.", "Koleksi Langka diprioritaskan meski durasinya singkat.", "Kedua parameter bertipe valid."]
        },
        {
          stage: "Tahap 2 • Perbandingan Rentang Python",
          code: { file: "app.py", start: 21, hl: [2], lines: [
            "if durasi >= 14 or kondisi == 'Koleksi Langka': return 'Prioritas Tinggi', '#DC2626'",
            "elif 7 <= durasi <= 13:                         return 'Prioritas Sedang', '#FACC15'"
          ]},
          q: "Di file UCP 2 lama sempat ada jebakan salah ketik `elif durasi <= 7 - 5:`. Mengapa cara benar untuk rentang 7 sampai 13 adalah `7 <= durasi <= 13`?",
          opts: [
            "Karena 7 - 5 dianggap pengurangan angka menjadi 2, sedangkan chained comparison `7 <= durasi <= 13` mengecek >= 7 dan <= 13 sekaligus",
            "Karena tanda <= hanya boleh dipakai sekali di HTML",
            "Karena durasi bertipe float",
            "Supaya angka 14 ikut termasuk"
          ],
          ans: 0,
          right: "Di Python, tanda '-' adalah operator aritmatika kurang! Rentang angka wajib ditulis `7 <= durasi <= 13` (atau `durasi >= 7 and durasi <= 13`).",
          wrong: ["", "Ini kode Python, boleh dipakai beruntun.", "durasi di sini integer.", "Angka 14 masuk cabang pertama (>= 14)."]
        },
        {
          stage: "Tahap 4 • Guard 404 pada Edit",
          code: { file: "app.py", start: 55, hl: [3], lines: [
            "@app.route('/edit/<int:id>', methods=['GET', 'POST'])",
            "def edit(id):",
            "    conn = connectdb()",
            "    book = conn.execute('SELECT * FROM peminjaman WHERE id = ?', (id,)).fetchone()",
            "    if not book: conn.close(); return 'Buku tidak ditemukan', 404"
          ]},
          q: "Baris 59 (`if not book: conn.close(); return 'Buku tidak ditemukan', 404`) fungsinya untuk apa?",
          opts: [
            "Jika user mengakses /edit/999 yang ID-nya tidak ada, fetchone() bernilai None -> hentikan dengan pesan 404 sebelum crash di template edit.html",
            "Menghapus buku jika tidak ditemukan",
            "Memaksa pindah ke /add",
            "Mengubah buku menjadi Koleksi Langka"
          ],
          ans: 0,
          right: "Mencegah error `AttributeError / UndefinedError` pada {{ book.judul }} ketika hasil query fetchone() bernilai None.",
          wrong: ["", "Query hanya SELECT, tidak menghapus apa pun.", "Mengembalikan respon HTTP 404 langsung.", "Tidak mengubah isi database."]
        },
        {
          stage: "Tahap 4 • Tombol Kembalikan",
          code: { file: "app.py", start: 75, hl: [2], lines: [
            "@app.route('/kembali/<int:id>')",
            "def kembali(id):",
            "    conn = connectdb()",
            "    conn.execute(\"UPDATE peminjaman SET status='Dikembalikan' WHERE id=?\", (id,))",
            "    conn.commit(); conn.close(); return redirect(url_for('index'))"
          ]},
          q: "Kenapa `conn.execute(...)` pada baris 77 memakai kutip ganda di luar dan kutip tunggal untuk `'Dikembalikan'` di dalam?",
          opts: [
            "Karena di SQL string teks wajib diapit kutip tunggal `'Dikembalikan'`, sedangkan di Python pembungkus luarnya memakai kutip ganda agar tidak bentrok",
            "Karena Flask mewajibkan kutip ganda di semua route",
            "Agar SQL menganggapnya kolom baru",
            "Karena Python tidak mendukung kutip tunggal"
          ],
          ans: 0,
          right: "Jika luar dan dalam sama-sama kutip tunggal, string Python akan terpotong di tengah dan menimbulkan SyntaxError.",
          wrong: ["", "Python mendukung kutip tunggal maupun ganda.", "Teks di dalam '...' di SQL adalah nilai string.", "Python mendukung keduanya."]
        },
        {
          stage: "Tahap 5 • Pre-fill Edit Input",
          code: { file: "templates/edit.html", start: 1, hl: [2], lines: [
            "<form method='post'>",
            "  <input type='text' name='judul' value='{{ book.judul }}' required>",
            "  <button type='submit'>Update</button>",
            "</form>"
          ]},
          q: "Jika pada form edit.html kamu lupa menulis `value='{{ book.judul }}'`, apa yang dilihat user saat membuka halaman Edit?",
          opts: [
            "Kotak input muncul kosong sehingga user harus mengetik ulang judul buku dari awal",
            "Server error 500",
            "Judul buku otomatis terhapus dari database",
            "Tombol Update tidak bisa diklik"
          ],
          ans: 0,
          right: "Atribut value='{{ book.judul }}' mengisi teks lama ke dalam kotak input saat halaman Edit dibuka via GET.",
          wrong: ["", "Tidak menimbulkan error, hanya UX form jadi kosong.", "DB baru berubah saat POST Update.", "Tombol tetap bisa diklik."]
        },
        {
          stage: "Tahap 5 • Selected pada Dropdown Edit",
          code: { file: "templates/edit.html", start: 4, hl: [2], lines: [
            "<select name='kondisi' required>",
            "  <option value='Sedikit Rusak' {% if book.kondisi == 'Sedikit Rusak' %}selected{% endif %}>Sedikit Rusak</option>",
            "</select>"
          ]},
          q: "Apa kegunaan potongan Jinja2 `{% if book.kondisi == 'Sedikit Rusak' %}selected{% endif %}` di dalam `<option>`?",
          opts: [
            "Mengunci dropdown agar tidak bisa diganti lagi",
            "Menampilkan pilihan dropdown yang sebelumnya tersimpan di database sudah langsung terpilih saat form Edit dibuka",
            "Menghapus opsi selain 'Sedikit Rusak'",
            "Mengirim nilai ke GET URL"
          ],
          ans: 1,
          right: "Berbeda dengan <input value='...'>, elemen <select> menentukan nilai terpilih lewat atribut `selected` pada tag <option> yang cocok.",
          wrong: ["User tetap bisa memilih opsi lain sebelum klik Update.", "", "Opsi lain tetap ada.", "Form tetap memakai POST."]
        },
        {
          stage: "Tahap 5 • Tampilan Browser Card",
          img: "assets/mp/crop_browser_card.png",
          q: "Pada tampilan kartu Daftar Buku (`FlaskSQLite_118`) di atas, ketika tombol '+ Tambah Buku' ditekan, apa method HTTP yang dikirim browser dan fungsi apa yang merespons?",
          opts: [
            "HTTP POST -> delete()",
            "HTTP GET -> add() mengembalikan render_template('add.html')",
            "HTTP GET -> index()",
            "HTTP POST -> edit()"
          ],
          ans: 1,
          right: "Klik link <a href=\"{{ url_for('add') }}\"> mengirim HTTP GET ke /add, sehingga add() menjalankan `return render_template('add.html')`.",
          wrong: ["Klik link HTML <a> selalu mengirim GET.", "", "url_for('add') mengarah ke /add, bukan /.", "Edit dipanggil dari tombol Edit."]
        },
        {
          stage: "Tahap 4 • Cek Error Saat Edit",
          code: { file: "app.py", start: 63, hl: [2], lines: [
            "if not judul or not peminjam or not nim.isdigit() or not dur_s.isdigit() or not (1 <= int(dur_s) <= 30):",
            "    conn.close(); return render_template('edit.html', book=book, error='Input edit invalid!')"
          ]},
          q: "Mengapa saat validasi di edit() gagal, kita tetap wajib mengirim `book=book` ke `render_template('edit.html', ...)`?",
          opts: [
            "Karena di dalam file edit.html terdapat {{ book.judul }} dll; jika lupa kirim book=book akan muncul UndefinedError!",
            "Agar SQLite menghapus data buku lama",
            "Supaya pesan error berwarna hijau",
            "Untuk mengalihkan browser ke halaman lain"
          ],
          ans: 0,
          right: "Template edit.html mengakses variabel `book` untuk mengisi nilai awal form, jadi setiap render edit.html harus menyertakan book=book.",
          wrong: ["", "Tidak menyentuh DELETE.", "Warna error diatur CSS.", "render_template tidak mengalihkan URL."]
        },
        {
          stage: "Tahap 5 • Konfirmasi Hapus JavaScript",
          code: { file: "templates/index.html", start: 1, hl: [2], lines: [
            "<a href=\"{{ url_for('delete', id=book.id) }}\"",
            "   onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a>"
          ]},
          q: "Apa yang terjadi jika konselor menekan tombol `Cancel` pada popup `confirm('Yakin hapus data ini?')`?",
          opts: [
            "confirm() mengembalikan False sehingga aksi link `href` dibatalkan & data TIDAK terhapus",
            "Tetap menghapus data lalu kembali ke index",
            "Membuka halaman Edit",
            "Menutup tab browser"
          ],
          ans: 0,
          right: "`return confirm(...)` mengembalikan True jika OK (link jalan ke /delete/id) dan False jika Cancel (browser membatalkan navigasi link).",
          wrong: ["", "Jika False browser membatalkan perpindahan ke /delete/id.", "Tidak mengarah ke Edit.", "Tidak menutup tab."]
        }
      ]
    },

    {
      id: "beasiswa",
      badge: "KASUS #4 • FOLDER 03 (FILTER & MULTI-SYARAT)",
      folderHint: "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/03 Seleksi Beasiswa Mahasiswa",
      title: "Seleksi Beasiswa & Bantuan UKT",
      source: "Folder 03 & Pendataan Bantuan Sosial (UCP 2)",
      color: "#6d28d9",
      targetMin: 35,
      story: "Bagian kemahasiswaan membutuhkan aplikasi web Flask + SQLite untuk menyeleksi pendaftar beasiswa UKT berdasarkan IPK (0.00-4.00), penghasilan orang tua, tanggungan, dan jalur pendaftaran, disertai filter status di halaman utama.",
      schema: "CREATE TABLE IF NOT EXISTS pendaftar (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama TEXT NOT NULL,\n    nim TEXT NOT NULL,\n    ipk REAL NOT NULL,\n    penghasilan INTEGER NOT NULL,\n    tanggungan INTEGER NOT NULL,\n    jalur TEXT NOT NULL,\n    hasil TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      reqs: [
        "Input: Nama (tanpa angka), NIM (5-15 digit), IPK (float 0.0-4.0), Penghasilan (int >=0), Tanggungan (int 1-15), Jalur (<select>).",
        "Aturan seleksi bertingkat: (ipk >= 3.25 and penghasilan <= 3000000 and tanggungan >= 2) -> ('Prioritas Layak','#16A34A'); (ipk >= 2.75 and penghasilan <= 5000000) -> ('Perlu Verifikasi','#FACC15'); else -> ('Tidak Memenuhi','#DC2626').",
        "Halaman '/' punya link filter ?filter=Prioritas Layak dll + tampil total jumlah Prioritas Layak."
      ],
      steps: [
        "Tahap 1 — Init DB tabel pendaftar dengan kolom ipk REAL dan penghasilan INTEGER.",
        "Tahap 2 — Buat fungsi cek_kelayakan(ipk, penghasilan, tanggungan) return (hasil, warna).",
        "Tahap 3 — Di route '/', cek request.args.get('filter', '') untuk menyaring WHERE hasil = ? + hitung COUNT(*) yang Layak.",
        "Tahap 4 — Di route '/add', validasi IPK float 0-4.0, penghasilan >= 0, tanggungan 1-15, dan dropdown jalur.",
        "Tahap 5 — Buat '/edit/<int:id>' + '/delete/<int:id>' dan tombol filter HTML."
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
        "    conn.execute('''CREATE TABLE IF NOT EXISTS pendaftar (",
        "        id INTEGER PRIMARY KEY AUTOINCREMENT, nama TEXT NOT NULL, nim TEXT NOT NULL,",
        "        ipk REAL NOT NULL, penghasilan INTEGER NOT NULL, tanggungan INTEGER NOT NULL,",
        "        jalur TEXT NOT NULL, hasil TEXT NOT NULL, warna TEXT NOT NULL)''')",
        "    conn.commit(); conn.close()",
        "",
        "def cek_kelayakan(ipk, penghasilan, tanggungan):",
        "    if ipk >= 3.25 and penghasilan <= 3000000 and tanggungan >= 2:",
        "        return 'Prioritas Layak', '#16A34A'",
        "    elif ipk >= 2.75 and penghasilan <= 5000000:",
        "        return 'Perlu Verifikasi', '#FACC15'",
        "    return 'Tidak Memenuhi', '#DC2626'",
        "",
        "@app.route('/')",
        "def index():",
        "    flt = request.args.get('filter', '').strip()",
        "    conn = connectdb()",
        "    if flt in ('Prioritas Layak', 'Perlu Verifikasi', 'Tidak Memenuhi'):",
        "        rows = conn.execute('SELECT * FROM pendaftar WHERE hasil=? ORDER BY id DESC', (flt,)).fetchall()",
        "    else:",
        "        rows = conn.execute('SELECT * FROM pendaftar ORDER BY id DESC').fetchall()",
        "    jml_layak = conn.execute(\"SELECT COUNT(*) FROM pendaftar WHERE hasil='Prioritas Layak'\").fetchone()[0]",
        "    conn.close()",
        "    return render_template('index.html', rows=rows, flt=flt, jml_layak=jml_layak)",
        "",
        "@app.route('/add', methods=['GET', 'POST'])",
        "def add():",
        "    if request.method == 'POST':",
        "        nama = request.form.get('nama', '').strip()",
        "        nim = request.form.get('nim', '').strip()",
        "        ipk_s = request.form.get('ipk', '').strip().replace(',', '.')",
        "        gaji_s = request.form.get('penghasilan', '').strip()",
        "        tgg_s = request.form.get('tanggungan', '').strip()",
        "        jalur = request.form.get('jalur', '').strip()",
        "        if not nama or any(c.isdigit() for c in nama) or not nim.isdigit() or not (5 <= len(nim) <= 15):",
        "            return render_template('add.html', error='Nama tanpa angka & NIM angka 5-15 digit wajib valid!')",
        "        try:",
        "            ipk = float(ipk_s); gaji = int(gaji_s); tgg = int(tgg_s)",
        "            assert 0.0 <= ipk <= 4.0 and gaji >= 0 and 1 <= tgg <= 15",
        "        except (ValueError, AssertionError):",
        "            return render_template('add.html', error='IPK 0-4.0, Penghasilan >=0, Tanggungan 1-15!')",
        "        if jalur not in ('KIP-Kuliah', 'Prestasi', 'Bantuan UKT'):",
        "            return render_template('add.html', error='Jalur wajib dipilih!')",
        "        hasil, warna = cek_kelayakan(ipk, gaji, tgg)",
        "        conn = connectdb()",
        "        conn.execute('INSERT INTO pendaftar (nama,nim,ipk,penghasilan,tanggungan,jalur,hasil,warna) VALUES (?,?,?,?,?,?,?,?)',",
        "                     (nama, nim, ipk, gaji, tgg, jalur, hasil, warna))",
        "        conn.commit(); conn.close(); return redirect(url_for('index'))",
        "    return render_template('add.html')",
        "",
        "@app.route('/delete/<int:id>')",
        "def delete(id):",
        "    conn = connectdb()",
        "    conn.execute('DELETE FROM pendaftar WHERE id = ?', (id,))",
        "    conn.commit(); conn.close(); return redirect(url_for('index'))",
        "",
        "if __name__ == '__main__':",
        "    init_db(); app.run(debug=True)"
      ].join("\n"),
      htmlCode: [
        "<!-- Filter status + total penerima layak -->",
        "<p>Total Prioritas Layak: <b>{{ jml_layak }}</b></p>",
        "<div class='filters'>",
        "  <a href=\"{{ url_for('index') }}\" class='btn'>Semua</a>",
        "  <a href=\"{{ url_for('index', filter='Prioritas Layak') }}\" class='btn ok'>Layak</a>",
        "  <a href=\"{{ url_for('index', filter='Perlu Verifikasi') }}\" class='btn'>Verifikasi</a>",
        "  <a href=\"{{ url_for('index', filter='Tidak Memenuhi') }}\" class='btn danger'>Tidak</a>",
        "</div>"
      ].join("\n"),
      quizzes: [
        {
          stage: "Tahap 2 • Evaluasi Multi-Syarat AND",
          code: { file: "app.py", start: 20, hl: [2, 3, 4], lines: [
            "def cek_kelayakan(ipk, penghasilan, tanggungan):",
            "    if ipk >= 3.25 and penghasilan <= 3000000 and tanggungan >= 2:",
            "        return 'Prioritas Layak', '#16A34A'",
            "    elif ipk >= 2.75 and penghasilan <= 5000000:",
            "        return 'Perlu Verifikasi', '#FACC15'",
            "    return 'Tidak Memenuhi', '#DC2626'"
          ]},
          q: "Mahasiswa punya `ipk = 3.80`, `penghasilan = 2500000`, tetapi `tanggungan = 1`. Hasil seleksi apa yang keluar?",
          opts: [
            "'Prioritas Layak' (#16A34A)",
            "'Perlu Verifikasi' (#FACC15)",
            "'Tidak Memenuhi' (#DC2626)",
            "Error TypeError"
          ],
          ans: 1,
          right: "Cabang 1 False karena tanggungan = 1 (< 2). Lalu Python mengecek elif: ipk 3.80 >= 2.75 (True) AND penghasilan 2.5jt <= 5jt (True) -> 'Perlu Verifikasi'!",
          wrong: ["Syarat tanggungan >= 2 di cabang 1 gagal.", "", "Memenuhi syarat cabang 2 (elif).", "Semua argumen angka valid."]
        },
        {
          stage: "Tahap 2 • Uji Batas Atas IPK",
          code: { file: "app.py", start: 47, hl: [3], lines: [
            "try:",
            "    ipk = float(ipk_s); gaji = int(gaji_s); tgg = int(tgg_s)",
            "    assert 0.0 <= ipk <= 4.0 and gaji >= 0 and 1 <= tgg <= 15",
            "except (ValueError, AssertionError):"
          ]},
          q: "Mengapa kita perlu membatasi `0.0 <= ipk <= 4.0` dan `gaji >= 0` di dalam validasi server?",
          opts: [
            "Supaya tidak ada pendaftar memasukkan IPK tidak wajar seperti 4.9 atau penghasilan negatif -1000000",
            "Karena float di Python maksimal 4.0",
            "Karena SQLite tidak mengenal angka di atas 4",
            "Agar semua pendaftar otomatis Layak"
          ],
          ans: 0,
          right: "Validasi batas masuk akal menjaga agar data sampah (IPK 99 atau gaji negatif) tidak bisa diakali lewat form agar lolos kriteria.",
          wrong: ["", "Float Python bisa jauh lebih besar.", "SQLite bisa menyimpan angka besar.", "Justru menyaring input palsu."]
        },
        {
          stage: "Tahap 3 • Filter via url_for",
          code: { file: "templates/index.html", start: 1, hl: [2], lines: [
            "<a href=\"{{ url_for('index') }}\" class='btn'>Semua</a>",
            "<a href=\"{{ url_for('index', filter='Prioritas Layak') }}\" class='btn ok'>Layak</a>"
          ]},
          q: "Apa URL akhir yang dihasilkan oleh `url_for('index', filter='Prioritas Layak')` pada baris yang disorot?",
          opts: [
            "/index/Prioritas Layak",
            "/?filter=Prioritas+Layak",
            "/add?filter=Layak",
            "/delete/Prioritas"
          ],
          ans: 1,
          right: "Argumen ekstra pada url_for('index', filter=...) yang tidak ada di path route `/` otomatis ditempel menjadi query string `/?filter=...`!",
          wrong: ["Route '/' tidak memiliki placeholder <filter>.", "", "Fungsi target adalah 'index', bukan 'add'.", "Targetnya 'index'."]
        },
        {
          stage: "Tahap 3 • Whitelist Filter SQL",
          code: { file: "app.py", start: 29, hl: [2, 3], lines: [
            "flt = request.args.get('filter', '').strip()",
            "if flt in ('Prioritas Layak', 'Perlu Verifikasi', 'Tidak Memenuhi'):",
            "    rows = conn.execute('SELECT * FROM pendaftar WHERE hasil=? ORDER BY id DESC', (flt,)).fetchall()",
            "else:",
            "    rows = conn.execute('SELECT * FROM pendaftar ORDER BY id DESC').fetchall()"
          ]},
          q: "Mengapa baris `if flt in ('Prioritas Layak', ...)` mengecek daftar tuple kategori, alih-alih sekadar `if flt:`?",
          opts: [
            "Jika user iseng mengisi URL /?filter=asal, kode masuk ke `else` menampilkan semua data alih-alih menampilkan tabel kosong",
            "Karena `if flt:` tidak diizinkan di Flask",
            "Untuk menghapus spasi dari database",
            "Agar SQLite bisa menjalankan COUNT(*)"
          ],
          ans: 0,
          right: "Whitelist menjaga filter tetap aman dan rapi: jika nilai URL bukan salah satu dari 3 kategori valid, dianggap tampilkan semua.",
          wrong: ["", "`if flt:` valid, hanya saja tidak menyaring typo parameter URL.", "Itu tugas .strip().", "Tidak terkait COUNT(*)."]
        },
        {
          stage: "Tahap 3 • Hitung Statistik Jumlah Layak",
          code: { file: "app.py", start: 35, hl: [1], lines: [
            "jml_layak = conn.execute(\"SELECT COUNT(*) FROM pendaftar WHERE hasil='Prioritas Layak'\").fetchone()[0]"
          ]},
          q: "Apa yang ditampilkan ke variabel `jml_layak` pada baris di atas?",
          opts: [
            "Daftar list nama semua pendaftar",
            "Jumlah angka berapa banyak pendaftar di DB yang statusnya 'Prioritas Layak'",
            "Rata-rata IPK pendaftar",
            "ID pendaftar paling awal"
          ],
          ans: 1,
          right: "COUNT(*) menghitung total baris yang cocok dengan WHERE hasil='Prioritas Layak', lalu fetchone()[0] mengambil integer hasil hitungannya.",
          wrong: ["List semua pendaftar diambil dengan SELECT * ... fetchall().", "", "Rata-rata adalah AVG(ipk).", "ID awal adalah MIN(id)."]
        },
        {
          stage: "Tahap 4 • Input Desimal Koma vs Titik",
          code: { file: "app.py", start: 44, hl: [1], lines: [
            "ipk_s = request.form.get('ipk', '').strip().replace(',', '.')",
            "ipk = float(ipk_s)"
          ]},
          q: "Di Indonesia user sering mengetik IPK dengan tanda koma `'3,75'`. Apa fungsi `.replace(',', '.')` pada baris di atas?",
          opts: [
            "Mengubah '3,75' menjadi '3.75' agar float() tidak melempar ValueError",
            "Menghapus angka di belakang koma menjadi 3",
            "Membulatkan IPK menjadi 4.0",
            "Menukar koma menjadi spasi"
          ],
          ans: 0,
          right: "Python float() hanya menerima titik ('.') sebagai pemisah desimal; .replace(',', '.') membuat input '3,75' tetap terbaca 3.75.",
          wrong: ["", "Tidak menghapus angka desimal.", "Tidak membulatkan.", "Diganti dengan titik '.'."]
        },
        {
          stage: "Tahap 4 • Urutan Cabang Seleksi",
          code: { file: "app.py", start: 20, hl: [1, 3], lines: [
            "def cek_kelayakan(ipk, penghasilan, tanggungan):",
            "    if ipk >= 3.25 and penghasilan <= 3000000 and tanggungan >= 2:",
            "        return 'Prioritas Layak', '#16A34A'",
            "    elif ipk >= 2.75 and penghasilan <= 5000000:",
            "        return 'Perlu Verifikasi', '#FACC15'"
          ]},
          q: "Apa yang terjadi jika cabang `elif ipk >= 2.75 and penghasilan <= 5000000:` dipindah ke PALING ATAS sebagai `if` pertama?",
          opts: [
            "Tidak ada perubahan apa pun",
            "Pendaftar IPK 3.90 & gaji 1 juta ikut masuk syarat >= 2.75 di atas sehingga TIDAK PERNAH mendapat status 'Prioritas Layak'!",
            "Semua pendaftar gagal validasi",
            "Python memunculkan IndentationError"
          ],
          ans: 1,
          right: "Karena kondisi yang lebih longgar (IPK >= 2.75) juga dipenuhi oleh pendaftar ber-IPK 3.90, kondisi paling ketat wajib selalu dicek paling atas!",
          wrong: ["Urutan sangat menentukan hasil if-elif.", "", "Validasi berjalan sebelum fungsi ini dipanggil.", "Tidak menyebabkan IndentationError selama indentasi benar."]
        },
        {
          stage: "Tahap 3 • Jenis Data Kolom DB",
          code: { file: "app.py", start: 13, hl: [2], lines: [
            "CREATE TABLE IF NOT EXISTS pendaftar (",
            "    id INTEGER PRIMARY KEY AUTOINCREMENT, nama TEXT NOT NULL, nim TEXT NOT NULL,",
            "    ipk REAL NOT NULL, penghasilan INTEGER NOT NULL, tanggungan INTEGER NOT NULL)"
          ]},
          q: "Mengapa kolom `ipk` didefinisikan bertipe `REAL` di SQLite, sedangkan `penghasilan` dan `tanggungan` memakai `INTEGER`?",
          opts: [
            "Karena IPK memiliki nilai pecahan/desimal (3.75), sedangkan jumlah tanggungan/rupiah berbentuk bilangan bulat",
            "Karena REAL artinya teks rahasia",
            "Karena SQLite melarang 2 kolom INTEGER sekaligus",
            "Agar IPK otomatis dikali 10"
          ],
          ans: 0,
          right: "REAL di SQLite menyimpan angka floating-point desimal (3.75), sedangkan INTEGER untuk bilangan bulat.",
          wrong: ["", "Teks adalah TEXT/VARCHAR.", "Boleh memiliki banyak kolom INTEGER.", "Tidak ada perkalian otomatis."]
        },
        {
          stage: "Tahap 4 • Cek Jalur Dropdown",
          code: { file: "app.py", start: 51, hl: [1], lines: [
            "if jalur not in ('KIP-Kuliah', 'Prestasi', 'Bantuan UKT'):",
            "    return render_template('add.html', error='Jalur wajib dipilih!')"
          ]},
          q: "Apa keunggulan memeriksa `if jalur not in ('KIP-Kuliah', ...)` dibanding hanya `if not jalur:`?",
          opts: [
            "Menolak nilai kosong sekaligus menolak nilai palsu jika ada yang memanipulasi opsi dropdown dari Inspect Element browser",
            "Memaksa user memilih ketiga jalur sekaligus",
            "Menghapus kolom jalur dari form",
            "Mengurutkan daftar jalur secara abjad"
          ],
          ans: 0,
          right: "Whitelist tuple memverifikasi bahwa nilai yang dikirim benar-benar termasuk opsi resmi yang valid.",
          wrong: ["", "User cukup memilih 1 jalur.", "Tidak menghapus kolom.", "Bukan fungsi sorting."]
        },
        {
          stage: "Tahap 5 • Visual Kode Real Validasi",
          img: "assets/mp/crop_logic_rules.png",
          q: "Mirip sorotan fungsi bertingkat `hitung_prediksi_risiko` di atas: jika pendaftar Beasiswa menginput IPK `2.50` dan gaji `1000000`, mana cabang yang dieksekusi di `cek_kelayakan`?",
          opts: [
            "Prioritas Layak (#16A34A)",
            "Perlu Verifikasi (#FACC15)",
            "Tidak Memenuhi (#DC2626)",
            "Semua cabang dijalankan berurutan"
          ],
          ans: 2,
          right: "IPK 2.50 < 2.75 sehingga tidak memenuhi cabang 1 maupun cabang 2, otomatis masuk return terakhir `'Tidak Memenuhi', '#DC2626'`.",
          wrong: ["Minimal IPK 3.25.", "Minimal IPK 2.75.", "", "if-elif hanya menjalankan 1 cabang pertama yang cocok."]
        }
      ]
    },

    {
      id: "inventaris",
      badge: "KASUS #5 • FOLDER 10 / 13 (LOST & FOUND / LAB)",
      folderHint: "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/10 Lost and Found Barang Kampus",
      title: "Inventaris Lab & Lost and Found",
      source: "Folder 10 Lost & Found & Folder 13 Inventaris Lab",
      color: "#c2410c",
      targetMin: 40,
      story: "Pusat layanan kampus (atau Admin Lab) mengelola barang temuan atau perangkat lab: menentukan prioritas/kelayakan 2 nilai warna dari urgensi (1-10) atau kondisi/tahun beli, status awal otomatis 'Belum Diambil' + pengambil '-', serta form serah-terima POST /ambil/<id>.",
      schema: "CREATE TABLE IF NOT EXISTS barang_temuan (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama_barang TEXT NOT NULL,\n    lokasi TEXT NOT NULL,\n    tanggal TEXT NOT NULL,\n    urgensi INTEGER NOT NULL,\n    prioritas TEXT NOT NULL,\n    warna TEXT NOT NULL,\n    status TEXT NOT NULL,\n    pengambil TEXT NOT NULL\n);",
      reqs: [
        "Input tambah: Nama Barang, Lokasi (<select>), Tanggal (<input type='date'>), Tingkat Urgensi (bulat 1-10).",
        "Aturan bertingkat: urgensi >= 8 -> ('Sangat Penting','#DC2626'), 5-7 -> ('Prioritas Sedang','#FACC15'), < 5 -> ('Umum','#16A34A').",
        "Saat INSERT baru: otomatis isi status='Belum Diambil' dan pengambil='-'.",
        "Form mini POST /ambil/<int:id> memvalidasi nama pengambil tidak kosong lalu UPDATE status='Sudah Diambil', pengambil=?."
      ],
      steps: [
        "Tahap 1 — Buat init_db() tabel barang_temuan dengan kolom default status & pengambil bertipe TEXT NOT NULL.",
        "Tahap 2 — Buat fungsi prioritas_temuan(urgensi, lokasi) return (label, warna).",
        "Tahap 3 — Buat /add (GET & POST): validasi nama barang, lokasi dropdown, tanggal tidak kosong, urgensi bulat 1-10; INSERT dengan status='Belum Diambil', pengambil='-'.",
        "Tahap 4 — Di '/', tampilkan tabel + search nama barang + jika status == 'Belum Diambil' munculkan form mini input pengambil menuju /ambil/<id>.",
        "Tahap 5 — Buat route @app.route('/ambil/<int:id>', methods=['POST']) dan '/delete/<int:id>'."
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
        "    conn.execute('''CREATE TABLE IF NOT EXISTS barang_temuan (",
        "        id INTEGER PRIMARY KEY AUTOINCREMENT, nama_barang TEXT NOT NULL,",
        "        lokasi TEXT NOT NULL, tanggal TEXT NOT NULL, urgensi INTEGER NOT NULL,",
        "        prioritas TEXT NOT NULL, warna TEXT NOT NULL, status TEXT NOT NULL, pengambil TEXT NOT NULL)''')",
        "    conn.commit(); conn.close()",
        "",
        "def prioritas_temuan(urgensi, lokasi):",
        "    if urgensi >= 8:      return 'Sangat Penting', '#DC2626'",
        "    elif 5 <= urgensi <= 7: return 'Prioritas Sedang', '#FACC15'",
        "    return 'Umum', '#16A34A'",
        "",
        "@app.route('/')",
        "def index():",
        "    conn = connectdb()",
        "    rows = conn.execute('SELECT * FROM barang_temuan ORDER BY id DESC').fetchall()",
        "    conn.close()",
        "    return render_template('index.html', rows=rows)",
        "",
        "@app.route('/add', methods=['GET', 'POST'])",
        "def add():",
        "    if request.method == 'POST':",
        "        barang = request.form.get('nama_barang', '').strip()",
        "        lokasi = request.form.get('lokasi', '').strip()",
        "        tgl = request.form.get('tanggal', '').strip()",
        "        urg_s = request.form.get('urgensi', '').strip()",
        "        if not barang or not lokasi or not tgl or not urg_s.isdigit() or not (1 <= int(urg_s) <= 10):",
        "            return render_template('add.html', error='Semua data & urgensi bulat 1-10 wajib diisi!')",
        "        prio, w = prioritas_temuan(int(urg_s), lokasi)",
        "        conn = connectdb()",
        "        conn.execute('INSERT INTO barang_temuan (nama_barang,lokasi,tanggal,urgensi,prioritas,warna,status,pengambil) VALUES (?,?,?,?,?,?,?,?)',",
        "                     (barang, lokasi, tgl, int(urg_s), prio, w, 'Belum Diambil', '-'))",
        "        conn.commit(); conn.close(); return redirect(url_for('index'))",
        "    return render_template('add.html')",
        "",
        "@app.route('/ambil/<int:id>', methods=['POST'])",
        "def ambil(id):",
        "    pengambil = request.form.get('pengambil', '').strip()",
        "    if pengambil:",
        "        conn = connectdb()",
        "        conn.execute(\"UPDATE barang_temuan SET status='Sudah Diambil', pengambil=? WHERE id=?\", (pengambil, id))",
        "        conn.commit(); conn.close()",
        "    return redirect(url_for('index'))",
        "",
        "@app.route('/delete/<int:id>')",
        "def delete(id):",
        "    conn = connectdb()",
        "    conn.execute('DELETE FROM barang_temuan WHERE id = ?', (id,))",
        "    conn.commit(); conn.close(); return redirect(url_for('index'))",
        "",
        "if __name__ == '__main__':",
        "    init_db(); app.run(debug=True)"
      ].join("\n"),
      htmlCode: [
        "<!-- Form serah terima inline pada tiap baris di templates/index.html -->",
        "<td>",
        "  {% if r.status == 'Belum Diambil' %}",
        "    <form method='post' action=\"{{ url_for('ambil', id=r.id) }}\" style='display:flex;gap:4px;'>",
        "      <input type='text' name='pengambil' placeholder='Nama pengambil' required>",
        "      <button type='submit' class='btn ok'>Ambil</button>",
        "    </form>",
        "  {% else %}",
        "    Diambil oleh: <b>{{ r.pengambil }}</b>",
        "  {% endif %}",
        "</td>"
      ].join("\n"),
      quizzes: [
        {
          stage: "Tahap 3 • Nilai Default Server Saat INSERT",
          code: { file: "app.py", start: 41, hl: [2], lines: [
            "conn.execute('INSERT INTO barang_temuan (nama_barang,lokasi,tanggal,urgensi,prioritas,warna,status,pengambil) VALUES (?,?,?,?,?,?,?,?)',",
            "             (barang, lokasi, tgl, int(urg_s), prio, w, 'Belum Diambil', '-'))"
          ]},
          q: "Mengapa `status` dan `pengambil` langsung diisi `'Belum Diambil'` dan `'-'` di Python meskipun tidak ada inputnya di form add.html?",
          opts: [
            "Karena saat barang pertama ditemukan tentu belum ada pengambilnya, dan kolom di tabel DB bertipe NOT NULL sehingga wajib diberi nilai awal",
            "Karena SQLite tidak bisa menyimpan nama orang saat INSERT",
            "Agar user tidak perlu mengisi tanggal",
            "Supaya otomatis masuk kategori Umum"
          ],
          ans: 0,
          right: "Menetapkan nilai awal konsisten di Python mencegah IntegrityError (NOT NULL) sekaligus menjaga form tambah tetap ringkas.",
          wrong: ["", "SQLite bisa menyimpan nama saat diperlukan.", "Tanggal tetap diisi dari form.", "Kategori diatur oleh prioritas_temuan."]
        },
        {
          stage: "Tahap 4 • Input Tanggal HTML",
          code: { file: "templates/add.html", start: 1, hl: [2], lines: [
            "<label>Tanggal Ditemukan:</label>",
            "<input type='date' name='tanggal' required>"
          ]},
          q: "Apa format string tanggal yang otomatis dikirim oleh `<input type='date'>` ketika form disubmit ke Flask?",
          opts: [
            "29/12/2026",
            "2026-12-29",
            "Desember 29, 2026",
            "Angka timestamp"
          ],
          ans: 1,
          right: "Standar HTML5 <input type='date'> selalu mengirim string format ISO `'YYYY-MM-DD'` ke `request.form['tanggal']`.",
          wrong: ["Tampilannya di browser bisa DD/MM/YYYY, namun nilai yang dikirim ke server selalu YYYY-MM-DD.", "", "Bukan format teks bulan.", "Mengirim string tanggal ISO."]
        },
        {
          stage: "Tahap 5 • Method Route Form Mini",
          code: { file: "app.py", start: 46, hl: [1], lines: [
            "@app.route('/ambil/<int:id>', methods=['POST'])",
            "def ambil(id):",
            "    pengambil = request.form.get('pengambil', '').strip()"
          ]},
          q: "Jika seseorang mengetik langsung URL `http://127.0.0.1:5000/ambil/1` di address bar browser (request GET), apa respons Flask untuk route di atas?",
          opts: [
            "Langsung mengubah status barang jadi Sudah Diambil",
            "405 Method Not Allowed (karena hanya methods=['POST'] yang diizinkan, GET tidak terdaftar)",
            "200 OK halaman kosong",
            "404 Not Found"
          ],
          ans: 1,
          right: "Route /ambil/<id> hanya menerima POST (dari form mini submit). Mengaksesnya via address bar (GET) langsung ditolak 405!",
          wrong: ["Tidak akan jalan karena GET tidak diizinkan.", "", "Ditolak 405 sebelum masuk fungsi ambil().", "Path URL ada, yang ditolak adalah HTTP Method-nya."]
        },
        {
          stage: "Tahap 4 • Mengapa Pakai action= pada Form Inline",
          code: { file: "templates/index.html", start: 3, hl: [1], lines: [
            "<form method='post' action=\"{{ url_for('ambil', id=r.id) }}\">",
            "  <input type='text' name='pengambil' required>",
            "  <button type='submit'>Ambil</button>",
            "</form>"
          ]},
          q: "Mengapa `<form>` di baris tabel index.html WAJIB menulis `action=\"{{ url_for('ambil', id=r.id) }}\"`, tidak boleh dikosongkan?",
          opts: [
            "Jika action dikosongkan, form akan mengirim POST ke URL saat ini ('/'), padahal '/' belum tentu menerima POST dan tidak membawa ID barangnya!",
            "Karena tombol <button> error tanpa action",
            "Supaya CSS flex bisa bekerja",
            "Agar SQLite membuka database lain"
          ],
          ans: 0,
          right: "Form di dalam index.html ('/') harus mengarahkan POST-nya ke endpoint target `/ambil/<id>` sambil menyertakan `id=r.id` baris yang bersangkutan.",
          wrong: ["", "Tag <button> tidak memengaruhi atribut form action.", "CSS tidak bergantung pada action URL.", "Database tetap sama."]
        },
        {
          stage: "Tahap 1 • Perubahan Skema Database",
          code: { file: "app.py", start: 13, hl: [2], lines: [
            "conn.execute('''CREATE TABLE IF NOT EXISTS barang_temuan (",
            "    id INTEGER PRIMARY KEY AUTOINCREMENT, nama_barang TEXT NOT NULL, ... )''')"
          ]},
          q: "Saat latihan kamu sudah menjalankan `app.py` (file `lost_found.db` terbuat). Lalu kamu menambah 1 kolom baru `kategori TEXT` di query CREATE TABLE di atas, tapi saat disubmit muncul error `table barang_temuan has no column named kategori`. Solusi tercepatnya?",
          opts: [
            "Restart VS Code tanpa menghapus apa pun",
            "Hapus file `lost_found.db` yang lama lalu jalankan `python app.py` ulang agar tabel dibuat baru dengan kolom lengkap",
            "Ubah method POST menjadi GET",
            "Ganti nama app.py menjadi main.py"
          ],
          ans: 1,
          right: "CREATE TABLE IF NOT EXISTS tidak mengubah struktur file .db yang sudah ada; menghapus file .db lama saat pengembangan langsung membuat tabel baru.",
          wrong: ["Restart tidak mengubah struktur tabel di .db.", "", "Bukan masalah HTTP method.", "Nama file Python tidak mengubah skema SQLite."]
        },
        {
          stage: "Tahap 3 • Guard Pengambil Tidak Kosong",
          code: { file: "app.py", start: 46, hl: [3], lines: [
            "def ambil(id):",
            "    pengambil = request.form.get('pengambil', '').strip()",
            "    if pengambil:",
            "        conn = connectdb()",
            "        conn.execute(\"UPDATE barang_temuan SET status='Sudah Diambil', pengambil=? WHERE id=?\", (pengambil, id))"
          ]},
          q: "Jika user menginput spasi saja `'   '` pada kolom pengambil, bagaimana perilaku kode di atas?",
          opts: [
            "Menyimpan status 'Sudah Diambil' dengan pengambil kosong",
            "`.strip()` mengubah `'   '` menjadi string kosong `''`, `if pengambil:` bernilai False sehingga UPDATE tidak dijalankan!",
            "Memicu ValueError",
            "Menghapus baris barang"
          ],
          ans: 1,
          right: "`.strip()` membersihkan spasi murni menjadi string kosong falsy `''`, sehingga `if pengambil:` melindungi tabel dari nama kosong.",
          wrong: ["UPDATE berada di dalam blok if.", "", "Tidak ada konversi int() sehingga tidak ada ValueError.", "Tidak menyentuh DELETE."]
        },
        {
          stage: "Tahap 2 • Aturan Urgensi 1-10",
          code: { file: "app.py", start: 20, hl: [2, 3], lines: [
            "def prioritas_temuan(urgensi, lokasi):",
            "    if urgensi >= 8:      return 'Sangat Penting', '#DC2626'",
            "    elif 5 <= urgensi <= 7: return 'Prioritas Sedang', '#FACC15'",
            "    return 'Umum', '#16A34A'"
          ]},
          q: "Dompet berisi KTM & uang ditemukan dengan `urgensi = 9`. Hasil `(prioritas, warna)` yang tersimpan adalah...",
          opts: [
            "('Sangat Penting', '#DC2626')",
            "('Prioritas Sedang', '#FACC15')",
            "('Umum', '#16A34A')",
            "('Belum Diambil', '-')"
          ],
          ans: 0,
          right: "9 >= 8 memenuhi cabang pertama ('Sangat Penting', '#DC2626').",
          wrong: ["", "Sedang untuk 5-7.", "Umum untuk < 5.", "Itu nilai untuk kolom status dan pengambil."]
        },
        {
          stage: "Tahap 5 • Kondisi Tampilan Status",
          code: { file: "templates/index.html", start: 1, hl: [1, 4], lines: [
            "{% if r.status == 'Belum Diambil' %}",
            "  <form method='post' action=\"{{ url_for('ambil', id=r.id) }}\">...</form>",
            "{% else %}",
            "  Diambil oleh: <b>{{ r.pengambil }}</b>",
            "{% endif %}"
          ]},
          q: "Setelah barang #1 diambil oleh 'Rina', tampilan apa yang otomatis menggantikan form mini pada baris barang #1 setelah redirect ke '/'?",
          opts: [
            "Form input nama pengambil tetap muncul kosong",
            "Teks 'Diambil oleh: Rina' karena r.status kini 'Sudah Diambil'",
            "Baris barang #1 menghilang dari tabel",
            "Halaman error template"
          ],
          ans: 1,
          right: "Karena r.status sekarang bukan 'Belum Diambil', Jinja2 masuk ke blok {% else %} dan menampilkan nama pengambil yang tersimpan.",
          wrong: ["Kondisi {% if r.status == 'Belum Diambil' %} bernilai False.", "", "Baris tetap ada di DB sampai diklik Hapus.", "Sintaks Jinja2 valid."]
        },
        {
          stage: "Tahap 3 • Efek Kombinasi .isdigit() & Rentang",
          code: { file: "app.py", start: 39, hl: [1], lines: [
            "if not barang or not lokasi or not tgl or not urg_s.isdigit() or not (1 <= int(urg_s) <= 10):",
            "    return render_template('add.html', error='Data wajib diisi!')"
          ]},
          q: "Mengapa ekspresi `not urg_s.isdigit() or not (1 <= int(urg_s) <= 10)` AMAN dan TIDAK error saat `urg_s = 'abc'`?",
          opts: [
            "Karena Python memakai short-circuit evaluation: begitu `not 'abc'.isdigit()` bernilai True, bagian kanan `int('abc')` TIDAK dieksekusi!",
            "Karena int('abc') menghasilkan 0 di Python",
            "Karena tanda `or` mengubah huruf menjadi angka",
            "Karena Flask menangkap ValueError secara otomatis"
          ],
          ans: 0,
          right: "Short-circuit evaluation pada operator `or` langsung mengembalikan True dari kondisi kiri sehingga `int(urg_s)` di sebelah kanan aman dari ValueError.",
          wrong: ["", "int('abc') selalu melempar ValueError bila sempat dijalankan.", "Tidak ada konversi otomatis.", "Tanpa try-except, ValueError akan memicu 500 error."]
        },
        {
          stage: "Tahap 1 • Konsep Dasar SQLite INSERT vs UPDATE",
          img: "assets/mp/crop_flask_initdb.png",
          q: "Berdasarkan skema tabel seperti sorotan kode di atas: menambah barang baru di `/add` memakai perintah SQL ______, sedangkan mencatat pengambil di `/ambil/<id>` memakai ______.",
          opts: [
            "SELECT ... ; DELETE ...",
            "INSERT INTO ... ; UPDATE ... SET ... WHERE id=?",
            "UPDATE ... ; INSERT INTO ...",
            "CREATE TABLE ... ; SELECT ..."
          ],
          ans: 1,
          right: "Data baru ditambahkan dengan INSERT INTO; mengubah kolom status/pengambil pada baris yang sudah ada memakai UPDATE ... WHERE id=?.",
          wrong: ["SELECT membaca, DELETE menghapus.", "", "Terbalik antara tambah baris baru dan ubah baris lama.", "CREATE untuk membuat skema tabel."]
        }
      ]
    },

    {
      id: "nilai",
      badge: "KASUS #6 • FOLDER 08 / 15 (NILAI & TO-DO)",
      folderHint: "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/08 Penilaian Kelulusan Mahasiswa",
      title: "Penilaian Kuliah & To-Do Tugas",
      source: "Folder 08 Nilai Kuliah & Folder 15 To-Do Tugas",
      color: "#7c3aed",
      targetMin: 35,
      story: "Dosen menginput nilai komponen mahasiswa (Tugas 30%, UTS 30%, UAS 40%) untuk menghitung nilai_akhir, label grade & status warna bertingkat ke SQLite. Termasuk contoh variasi nilai float, hitung ulang saat edit, serta daftar tugas deadline.",
      schema: "CREATE TABLE IF NOT EXISTS nilai (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama TEXT NOT NULL,\n    nim TEXT NOT NULL,\n    matkul TEXT NOT NULL,\n    tugas REAL NOT NULL,\n    uts REAL NOT NULL,\n    uas REAL NOT NULL,\n    akhir REAL NOT NULL,\n    grade TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      reqs: [
        "Input: Nama (tanpa angka), NIM (5-15 digit), Matkul (<select>), Nilai Tugas, UTS, UAS (masing-masing 0-100).",
        "Hitung nilai_akhir = round(0.30*tugas + 0.30*uts + 0.40*uas, 2).",
        "Aturan Grade: >=80 ('A - Lulus Memuaskan','#16A34A'), >=65 ('B/C - Lulus Cukup','#FACC15'), <65 ('D/E - Tidak Lulus','#DC2626').",
        "Hitung ulang nilai_akhir & grade saat /edit/<int:id>, serta tampilkan jumlah mahasiswa Lulus."
      ],
      steps: [
        "Tahap 1 — Buat init_db() tabel nilai dengan 3 kolom REAL untuk tugas, uts, uas dan kolom akhir REAL.",
        "Tahap 2 — Buat fungsi tentukan_grade(akhir) return (grade, warna).",
        "Tahap 3 — Di /add: konversi 3 nilai memakai float(...replace(',', '.')) dan validasi all(0 <= x <= 100 for x in (t, m, f)).",
        "Tahap 4 — Di '/', tampilkan tabel + ringkasan jumlah mahasiswa yang lulus (grade NOT LIKE 'D/E%').",
        "Tahap 5 — Di /edit/<int:id>, pastikan formula akhir & tentukan_grade dipanggil ulang sebelum UPDATE!"
      ],
      appPy: [
        "import sqlite3",
        "from flask import Flask, render_template, request, redirect, url_for",
        "",
        "app = Flask(__name__)",
        "DB_NAME = 'nilai_kuliah.db'",
        "",
        "def connectdb():",
        "    conn = sqlite3.connect(DB_NAME)",
        "    conn.row_factory = sqlite3.Row",
        "    return conn",
        "",
        "def init_db():",
        "    conn = connectdb()",
        "    conn.execute('''CREATE TABLE IF NOT EXISTS nilai (",
        "        id INTEGER PRIMARY KEY AUTOINCREMENT, nama TEXT NOT NULL, nim TEXT NOT NULL,",
        "        matkul TEXT NOT NULL, tugas REAL NOT NULL, uts REAL NOT NULL, uas REAL NOT NULL,",
        "        akhir REAL NOT NULL, grade TEXT NOT NULL, warna TEXT NOT NULL)''')",
        "    conn.commit(); conn.close()",
        "",
        "def tentukan_grade(akhir):",
        "    if akhir >= 80:   return 'A - Lulus Memuaskan', '#16A34A'",
        "    elif akhir >= 65: return 'B/C - Lulus Cukup', '#FACC15'",
        "    return 'D/E - Tidak Lulus', '#DC2626'",
        "",
        "@app.route('/')",
        "def index():",
        "    conn = connectdb()",
        "    rows = conn.execute('SELECT * FROM nilai ORDER BY id DESC').fetchall()",
        "    lulus = conn.execute(\"SELECT COUNT(*) FROM nilai WHERE akhir >= 65\").fetchone()[0]",
        "    conn.close()",
        "    return render_template('index.html', rows=rows, lulus=lulus)",
        "",
        "@app.route('/add', methods=['GET', 'POST'])",
        "def add():",
        "    if request.method == 'POST':",
        "        nama = request.form.get('nama', '').strip()",
        "        nim = request.form.get('nim', '').strip()",
        "        matkul = request.form.get('matkul', '').strip()",
        "        try:",
        "            t = float(request.form.get('tugas','').strip().replace(',','.'))",
        "            m = float(request.form.get('uts','').strip().replace(',','.'))",
        "            f = float(request.form.get('uas','').strip().replace(',','.'))",
        "            assert nama and not any(c.isdigit() for c in nama) and nim.isdigit() and 5 <= len(nim) <= 15",
        "            assert matkul and all(0 <= x <= 100 for x in (t, m, f))",
        "        except (ValueError, AssertionError):",
        "            return render_template('add.html', error='Nama, NIM, Matkul & Nilai 0-100 wajib valid!')",
        "        akhir = round(0.30 * t + 0.30 * m + 0.40 * f, 2)",
        "        grade, warna = tentukan_grade(akhir)",
        "        conn = connectdb()",
        "        conn.execute('INSERT INTO nilai (nama,nim,matkul,tugas,uts,uas,akhir,grade,warna) VALUES (?,?,?,?,?,?,?,?,?)',",
        "                     (nama, nim, matkul, t, m, f, akhir, grade, warna))",
        "        conn.commit(); conn.close(); return redirect(url_for('index'))",
        "    return render_template('add.html')",
        "",
        "@app.route('/delete/<int:id>')",
        "def delete(id):",
        "    conn = connectdb()",
        "    conn.execute('DELETE FROM nilai WHERE id = ?', (id,))",
        "    conn.commit(); conn.close(); return redirect(url_for('index'))",
        "",
        "if __name__ == '__main__':",
        "    init_db(); app.run(debug=True)"
      ].join("\n"),
      htmlCode: [
        "<!-- Ringkasan & Kosong Jinja2 {% else %} di index.html -->",
        "<p>Jumlah Lulus (Nilai >= 65): <b>{{ lulus }}</b> mahasiswa</p>",
        "{% for r in rows %}",
        "  <tr><td>{{ r.nim }}</td><td>{{ r.nama }}</td><td>{{ r.akhir }}</td><td>{{ r.grade }}</td></tr>",
        "{% else %}",
        "  <tr><td colspan='4' style='text-align:center'>Belum ada nilai mahasiswa.</td></tr>",
        "{% endfor %}"
      ].join("\n"),
      quizzes: [
        {
          stage: "Tahap 2 • Urutan Kondisi if-elif",
          code: { file: "app.py", start: 20, hl: [2, 3, 4], lines: [
            "def tentukan_grade(akhir):",
            "    if akhir >= 80:   return 'A - Lulus Memuaskan', '#16A34A'",
            "    elif akhir >= 65: return 'B/C - Lulus Cukup', '#FACC15'",
            "    return 'D/E - Tidak Lulus', '#DC2626'"
          ]},
          q: "Seorang mahasiswa memperoleh `akhir = 85`. Mengapa jika `if akhir >= 65:` diletakkan paling atas sebelum `>= 80`, hasilnya menjadi salah?",
          opts: [
            "Karena 85 >= 65 bernilai True sehingga langsung masuk B/C dan cabang >= 80 di bawahnya tidak pernah diperiksa!",
            "Karena Python melarang membandingkan angka 80",
            "Karena `round()` selalu membulatkan 85 ke 65",
            "Karena warna kuning hanya berlaku di HTML"
          ],
          ans: 0,
          right: "Di if-elif berurutan, kondisi terbesar (>= 80) harus selalu di posisi teratas agar tidak 'ketelan' syarat >= 65.",
          wrong: ["", "Bebas membandingkan angka.", "round(x, 2) membulatkan 2 desimal.", "Kode hex disimpan ke DB."]
        },
        {
          stage: "Tahap 3 • Validasi all() Python",
          code: { file: "app.py", start: 40, hl: [2], lines: [
            "assert nama and not any(c.isdigit() for c in nama) and nim.isdigit() and 5 <= len(nim) <= 15",
            "assert matkul and all(0 <= x <= 100 for x in (t, m, f))"
          ]},
          q: "Jika `tugas = 80`, `uts = 90`, `uas = 105` (melebihi 100), bagaimana hasil `all(0 <= x <= 100 for x in (t, m, f))`?",
          opts: [
            "True karena tugas & uts valid",
            "False karena ada 1 nilai (105) di luar 0-100, sehingga assert gagal & simpan dibatalkan",
            "Menghitung rata-rata 91.6",
            "Memotong 105 menjadi 100"
          ],
          ans: 1,
          right: "all(...) mengembalikan False begitu salah satu elemen di tuple (t, m, f) tidak memenuhi 0 <= x <= 100.",
          wrong: ["all() menuntut SEMUA elemen True (beda dengan any()).", "", "Bukan rata-rata.", "Tidak memotong nilai."]
        },
        {
          stage: "Tahap 2 • Rumus Pembobotan & round()",
          code: { file: "app.py", start: 46, hl: [1], lines: [
            "akhir = round(0.30 * t + 0.30 * m + 0.40 * f, 2)",
            "grade, warna = tentukan_grade(akhir)"
          ]},
          q: "Jika `t = 80`, `m = 70`, `f = 90`, berapa nilai `akhir` dan `grade`?",
          opts: [
            "80.0 -> 'B/C - Lulus Cukup'",
            "81.0 -> 'A - Lulus Memuaskan'",
            "78.0 -> 'B/C - Lulus Cukup'",
            "64.0 -> 'D/E - Tidak Lulus'"
          ],
          ans: 1,
          right: "0.3*80 (24) + 0.3*70 (21) + 0.4*90 (36) = 81.0. Karena 81.0 >= 80 -> 'A - Lulus Memuaskan'.",
          wrong: ["80 juga >= 80 (A), namun hitungannya 81.0.", "", "Salah hitung bobot.", "Jauh di atas 65."]
        },
        {
          stage: "Tahap 4 • SQLite Filter Angka >=",
          code: { file: "app.py", start: 29, hl: [1], lines: [
            "lulus = conn.execute('SELECT COUNT(*) FROM nilai WHERE akhir >= 65').fetchone()[0]"
          ]},
          q: "Apa kegunaan klausa `WHERE akhir >= 65` pada query COUNT(*) di atas?",
          opts: [
            "Menghapus nilai mahasiswa di bawah 65",
            "Menghitung hanya mahasiswa yang nilai akhirnya minimal 65 (lulus) untuk ditampilkan di ringkasan dashboard",
            "Mengurutkan nilai dari terbesar ke 65",
            "Mengubah batas grade A menjadi 65"
          ],
          ans: 1,
          right: "Menyaring baris pada perhitungan COUNT(*) sehingga hanya baris dengan akhir >= 65 yang dihitung.",
          wrong: ["SELECT tidak pernah menghapus data.", "", "Pengurutan memakai ORDER BY.", "Batas grade diatur di fungsi tentukan_grade()."]
        },
        {
          stage: "Tahap 5 • Jinja2 {% else %} Pada Kosong",
          code: { file: "templates/index.html", start: 1, hl: [4], lines: [
            "{% for r in rows %}",
            "  <tr><td>{{ r.nim }}</td><td>{{ r.nama }}</td><td>{{ r.akhir }}</td><td>{{ r.grade }}</td></tr>",
            "{% else %}",
            "  <tr><td colspan='4' style='text-align:center'>Belum ada nilai mahasiswa.</td></tr>",
            "{% endfor %}"
          ]},
          q: "Pada baris 4, apa fungsi atribut HTML `colspan='4'` di dalam tabel kosong?",
          opts: [
            "Menggabungkan 4 kolom tabel menjadi 1 sel lebar agar tulisan 'Belum ada nilai mahasiswa' rapi di tengah",
            "Membuat 4 baris tambahan secara otomatis",
            "Mengulang teks sebanyak 4 kali",
            "Membatasi input hanya 4 huruf"
          ],
          ans: 0,
          right: "Karena tabel punya 4 kolom (NIM, Nama, Akhir, Grade), colspan='4' menggabungkan ke-4 kolom pada baris placeholder kosong tersebut.",
          wrong: ["", "Menggabungkan kolom, bukan menambah baris.", "Menampilkan teks 1 kali.", "colspan adalah atribut tata letak tabel HTML."]
        },
        {
          stage: "Tahap 3 • Error Input Huruf di Float",
          code: { file: "app.py", start: 39, hl: [2], lines: [
            "try:",
            "    t = float(request.form.get('tugas','').strip().replace(',','.'))",
            "except (ValueError, AssertionError):",
            "    return render_template('add.html', error='Nilai 0-100 wajib valid!')"
          ]},
          q: "Jika user mengisi `tugas = 'bagus'` lalu submit form, blok kode mana yang menangkap errornya?",
          opts: [
            "Blok `AssertionError`",
            "Blok `ValueError` karena float('bagus') gagal mengonversi huruf menjadi angka",
            "Blok SQLite `OperationalError`",
            "Error tidak tertangkap sehingga muncul crash 500"
          ],
          ans: 1,
          right: "float('bagus') gagal parsing angka dan langsung melempar ValueError yang tertangkap `except (ValueError, AssertionError):`.",
          wrong: ["AssertionError terjadi bila angka berhasil diparse namun melanggar `assert 0 <= x <= 100`.", "", "Tidak mencapai SQLite.", "Sudah aman di dalam blok try-except."]
        },
        {
          stage: "Tahap 4 • Edit Menghitung Ulang",
          img: "assets/mp/crop_logic_rules.png",
          q: "Dalam fungsi aturan bertingkat seperti sorotan kode di atas, apa kesalahan fatal yang sering dibuat saat menulis route `/edit/<int:id>` pada kasus Nilai atau Klinik?",
          opts: [
            "Lupa memanggil ulang fungsi tentukan_grade() / prediksi() sebelum UPDATE sehingga skor/grade di database jadi tidak cocok dengan nilai barunya",
            "Memakai method POST pada form edit",
            "Menggunakan WHERE id = ?",
            "Menutup koneksi dengan conn.close()"
          ],
          ans: 0,
          right: "Setiap kali nilai komponen diubah di /edit/<id>, fungsi penentu grade/risiko WAJIB dipanggil lagi agar kolom akhir/grade ikut terupdate.",
          wrong: ["", "Edit POST sudah benar.", "WHERE id = ? wajib agar tidak mengupdate semua baris.", "conn.close() praktik yang tepat."]
        },
        {
          stage: "Tahap 2 • Tipe Data round(..., 2)",
          code: { file: "app.py", start: 46, hl: [1], lines: [
            "akhir = round(0.30 * 81 + 0.30 * 73 + 0.40 * 88, 2)"
          ]},
          q: "Apa kegunaan argumen angka `, 2` pada fungsi `round(..., 2)`?",
          opts: [
            "Mengalikan nilai akhir dengan 2",
            "Membulatkan hasil desimal agar tampil rapi maksimal 2 angka di belakang koma (mencegah angka float panjang seperti 81.4000000001)",
            "Membagi nilai menjadi 2 bagian",
            "Mengambil 2 baris data teratas"
          ],
          ans: 1,
          right: "Aritmatika float biner terkadang menghasilkan ekor '.400000000001'. `round(..., 2)` merapikannya jadi maksimal 2 angka di belakang koma.",
          wrong: ["", "", "Itu pembagian /.", "Itu SQL LIMIT 2."]
        },
        {
          stage: "Tahap 1 • Apa Itu Tuple Exception",
          code: { file: "app.py", start: 44, hl: [1], lines: [
            "except (ValueError, AssertionError):",
            "    return render_template('add.html', error='Input invalid!')"
          ]},
          q: "Mengapa `except` pada baris tersebut menulis `(ValueError, AssertionError)` di dalam tanda kurung?",
          opts: [
            "Untuk menangkap dua jenis error sekaligus (gagal konversi float/int ATAU gagal pengecekan rentang assert) dengan 1 blok penanganan",
            "Karena Flask mewajibkan minimal 2 exception di setiap fungsi",
            "Agar error dikirim ke database",
            "Supaya Python mengulang input otomatis"
          ],
          ans: 0,
          right: "Satu tuple di `except (...)` memungkinkan kita menangani gagal parsing angka (ValueError) maupun gagal syarat rentang (AssertionError) secara seragam.",
          wrong: ["", "Boleh 1 exception saja jika tidak memakai assert.", "Hanya merender pesan error HTML.", "Tidak mengulang otomatis."]
        },
        {
          stage: "Tahap 5 • Koneksi Form Tugas To-Do",
          code: { file: "app.py", start: 1, hl: [2], lines: [
            "if sisa_hari <= 2 or (sisa_hari <= 4 and kesulitan == 'Sulit'):",
            "    return 'Kerjakan Sekarang!', '#DC2626'"
          ]},
          q: "Pada variasi studi kasus **To-Do Tugas Kuliah** (Folder 15), jika `sisa_hari = 3` dan `kesulitan = 'Sulit'`, apa hasilnya berdasarkan kode di atas?",
          opts: [
            "'Kerjakan Sekarang!' (#DC2626)",
            "'Segera Cicil' (#FACC15)",
            "'Masih Terkendali' (#16A34A)",
            "False"
          ],
          ans: 0,
          right: "Syarat kanan `(3 <= 4 and 'Sulit' == 'Sulit')` bernilai True! Karena operator luarnya `or`, cabang pertama langsung terpenuhi.",
          wrong: ["", "Jika kesulitannya 'Mudah', baru masuk cabang berikutnya.", "Masih Terkendali jika > 7.", "Mengembalikan tuple (teks, warna)."]
        }
      ]
    },

    {
      id: "routing",
      badge: "KASUS #7 • PERTEMUAN 13 & FLASKROUTING",
      folderHint: "FlaskRouting_118 & PERTEMUAN 13 (Guestbook Single-Page)",
      title: "Guestbook Single-Page & Login Routing",
      source: "FirstFlask_0118, PERTEMUAN 13, FlaskRouting_118",
      color: "#0f766e",
      targetMin: 25,
      story: "Pola ringan yang sudah diajarkan tepat sebelum Modul 15: 1 halaman web tunggal (form & daftar di '/') seperti Guestbook Pertemuan 13, ATAU memindahkan form login HTML ke routing Flask + parameter URL `/success/<name>` seperti tugas FlaskRouting_118.",
      schema: "CREATE TABLE IF NOT EXISTS messages (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL,\n    text TEXT NOT NULL\n);",
      reqs: [
        "Single route @app.route('/', methods=['GET', 'POST']): GET render daftar + form; POST simpan pesan ke SQLite lalu redirect ke '/'.",
        "Atau pola FlaskRouting: POST login valid -> redirect(url_for('success', name=username)).",
        "CSS dihubungkan dengan {{ url_for('static', filename='style.css') }}."
      ],
      steps: [
        "Tahap 1 — Buat folder, templates/ (index.html atau login.html), dan static/style.css.",
        "Tahap 2 — Di @app.route('/', methods=['GET', 'POST']), pisahkan logika `if request.method == 'POST':` (validasi + INSERT/redirect) dengan render halaman GET.",
        "Tahap 3 — Jika memakai route terpisah hasil seperti `/success/<name>`, terima argumen `(name)` di definisi fungsi Python.",
        "Tahap 4 — Di HTML, gunakan `{% if error %} ... {% elif message %} ... {% endif %}` untuk menampilkan alert hasil.",
        "Tahap 5 — Hubungkan CSS via `url_for('static', filename='style.css')` dan uji di browser."
      ],
      appPy: [
        "import sqlite3",
        "from flask import Flask, render_template, request, redirect, url_for",
        "",
        "app = Flask(__name__)",
        "DB_NAME = 'guestbook.db'",
        "",
        "def init_db():",
        "    with sqlite3.connect(DB_NAME) as conn:",
        "        conn.execute('CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, text TEXT NOT NULL)')",
        "",
        "@app.route('/', methods=['GET', 'POST'])",
        "def guestbook():",
        "    with sqlite3.connect(DB_NAME) as conn:",
        "        conn.row_factory = sqlite3.Row",
        "        if request.method == 'POST':",
        "            name = request.form.get('name', '').strip()",
        "            text = request.form.get('message', '').strip()",
        "            if name and text:",
        "                conn.execute('INSERT INTO messages (name, text) VALUES (?, ?)', (name, text))",
        "                conn.commit()",
        "            return redirect(url_for('guestbook'))",
        "        messages = conn.execute('SELECT id, name, text FROM messages ORDER BY id DESC').fetchall()",
        "    return render_template('index.html', messages=messages)",
        "",
        "@app.route('/login', methods=['GET', 'POST'])",
        "def login():",
        "    if request.method == 'POST':",
        "        u = request.form.get('username', '').strip()",
        "        p = request.form.get('password', '').strip()",
        "        if not u or not p:",
        "            return render_template('login.html', error='Username dan password wajib diisi.')",
        "        return redirect(url_for('success', name=u))",
        "    return render_template('login.html')",
        "",
        "@app.route('/success/<name>')",
        "def success(name):",
        "    return render_template('login.html', message=f'Selamat datang, {name}!')",
        "",
        "if __name__ == '__main__':",
        "    init_db(); app.run(debug=True)"
      ].join("\n"),
      htmlCode: [
        "<!-- templates/login.html & templates/index.html -->",
        "<form method='post'>",
        "  <input type='text' name='name' placeholder='Nama' required>",
        "  <input type='text' name='message' placeholder='Pesan' required>",
        "  <button type='submit'>Kirim</button>",
        "</form>",
        "{% for m in messages %}<li><b>{{ m.name }}</b>: {{ m.text }}</li>{% endfor %}"
      ].join("\n"),
      quizzes: [
        {
          stage: "Tahap 1 • Context Manager with sqlite3",
          code: { file: "app.py", start: 7, hl: [2], lines: [
            "def init_db():",
            "    with sqlite3.connect(DB_NAME) as conn:",
            "        conn.execute('CREATE TABLE IF NOT EXISTS messages (...)')"
          ]},
          q: "Pada file Pertemuan 13 (Guestbook) memakai `with sqlite3.connect(DB_NAME) as conn:`. Apa efek blok `with ... as conn:` pada sqlite3 di Python?",
          opts: [
            "Otomatis menjalankan commit() jika blok selesai tanpa error (atau rollback jika ada error) — namun koneksi conn masih perlu ditutup secara eksplisit jika tidak menutup sendiri",
            "Menghapus file guestbook.db setelah query selesai",
            "Memaksa semua query menjadi READ ONLY",
            "Menggantikan @app.route('/')"
          ],
          ans: 0,
          right: "Blok `with conn:` pada sqlite3 mengelola transaksi otomatis (auto-commit/rollback). Untuk menutup file handle koneksi secara pasti, tambahkan conn.close() di blok finally atau helper connectdb().",
          wrong: ["", "Tidak menghapus file.", "Justru untuk commit transaksi.", "Tidak terkait routing."]
        },
        {
          stage: "Tahap 2 • Single-Page GET & POST",
          code: { file: "FlaskRouting_118/app.py", start: 6, hl: [1, 2, 3], lines: [
            "@app.route('/', methods=['GET', 'POST'])",
            "@app.route('/login', methods=['GET', 'POST'])",
            "def login():",
            "    if request.method == 'POST':",
            "        username = request.form.get('username', '').strip()",
            "        password = request.form.get('password', '').strip()",
            "        return redirect(url_for('success', name=username))"
          ]},
          q: "Lihat kode asli `FlaskRouting_118/app.py` (baris 6-14) di atas. Mengapa 2 decorator `@app.route('/')` dan `@app.route('/login', methods=['GET', 'POST'])` bisa ditaruh di atas 1 fungsi `def login():`?",
          opts: [
            "Supaya pengunjung yang membuka root '/' maupun '/login' diarahkan ke halaman login yang sama tanpa duplikasi kode",
            "Karena Flask wajib punya minimal 2 route per fungsi",
            "Agar username dan password menjadi global",
            "Supaya halaman tidak memakai HTML"
          ],
          ans: 0,
          right: "Decorator route di Python bisa ditumpuk agar beberapa alamat URL dilayani oleh satu fungsi handler yang sama.",
          wrong: ["", "Satu @app.route saja sudah cukup bila hanya 1 URL.", "Tidak mengubah scope variabel.", "Tetap merender login.html."]
        },
        {
          stage: "Tahap 3 • Parameter String di URL",
          code: { file: "FlaskRouting_118/app.py", start: 19, hl: [1, 2, 3], lines: [
            "@app.route('/success/<name>')",
            "def success(name):",
            "    return render_template('login.html', message=f'Selamat datang, {name}!')"
          ]},
          q: "Masih pada kode asli `FlaskRouting_118/app.py` (baris 19-21): `@app.route('/success/<name>')` dan `def success(name):`. Apa syarat penamaan parameter `<name>` agar tidak error `TypeError`?",
          opts: [
            "Nama di dalam `<...>` pada route harus SAMA PERSIS dengan nama parameter di dalam `def fungsi(...)` dan argumen di `url_for('success', name=...)`",
            "Harus selalu diberi awalan huruf p_",
            "Tidak boleh huruf kecil",
            "Harus selalu bertipe int"
          ],
          ans: 0,
          right: "Flask mencocokkan nama variabel `<name>` di path URL dengan argumen fungsi `def success(name):`.",
          wrong: ["", "Bebas penamaannya asal konsisten antara route, def, dan url_for.", "Boleh huruf kecil.", "<name> tanpa int: otomatis bertipe string."]
        },
        {
          stage: "Tahap 2 • Mengapa Guestbook Redirect ke Diri Sendiri",
          code: { file: "app.py", start: 18, hl: [4], lines: [
            "if name and text:",
            "    conn.execute('INSERT INTO messages (name, text) VALUES (?, ?)', (name, text))",
            "    conn.commit()",
            "return redirect(url_for('guestbook'))"
          ]},
          q: "Di fungsi `guestbook()`, setelah `INSERT` berhasil ia memanggil `return redirect(url_for('guestbook'))` — padahal itu fungsinya sendiri! Mengapa?",
          opts: [
            "Menghasilkan infinite loop yang bikin server hang",
            "Mengubah method request dari POST menjadi GET '/' (PRG), sehingga pesan baru tampil dan menekan Refresh tidak mengirim ulang pesan dobel!",
            "Memaksa user berpindah ke halaman Google",
            "Menghapus semua pesan lama"
          ],
          ans: 1,
          right: "Bukan infinite loop karena redirect() memerintahkan browser melakukan HTTP GET baru, sehingga saat masuk ke guestbook() lagi `request.method == 'POST'` bernilai False.",
          wrong: ["Redirect menghasilkan HTTP GET, tidak masuk blok if request.method == 'POST'.", "", "url_for('guestbook') mengarah ke '/' web lokal sendiri.", "Hanya memuat ulang daftar pesan."]
        },
        {
          stage: "Tahap 4 • Jinja2 {% if %} vs {% elif %}",
          code: { file: "templates/login.html", start: 1, hl: [1, 2], lines: [
            "{% if error %}<p class='error'>{{ error }}</p>",
            "{% elif message %}<p class='message'>{{ message }}</p>{% endif %}"
          ]},
          q: "Apa kegunaan blok `{% if error %} ... {% elif message %} ... {% endif %}` pada form HTML?",
          opts: [
            "Hanya menampilkan kotak alert merah jika ada variabel error, atau kotak hijau/biru jika ada message — saat halaman pertama kali dibuka (GET), keduanya kosong sehingga tidak tampil apa-apa",
            "Menampilkan error dan message bersamaan setiap saat",
            "Menjalankan redirect dari HTML",
            "Mengosongkan SQLite"
          ],
          ans: 0,
          right: "Saat GET awal, error=None dan message=None (falsy di Jinja2), jadi tidak ada kotak alert yang muncul sampai ada hasil POST/redirect.",
          wrong: ["`elif` artinya saling eksklusif (hanya salah satu yang tampil).", "", "HTML tidak menjalankan redirect Flask.", "Tidak menyentuh database."]
        },
        {
          stage: "Tahap 4 • Keamanan Dasar Input Kosong",
          code: { file: "app.py", start: 28, hl: [1, 2], lines: [
            "u = request.form.get('username', '').strip()",
            "if not u or not p:",
            "    return render_template('login.html', error='Username dan password wajib diisi.')"
          ]},
          q: "Apa peran nilai default `''` pada `request.form.get('username', '')` dibanding `request.form['username']`?",
          opts: [
            "Jika key 'username' tidak terkirim sama sekali, `.get('username', '')` mengembalikan string kosong alih-alih melempar error 400 Bad Request / KeyError",
            "Menghapus username dari form",
            "Mengubah username menjadi '0'",
            "Otomatis login sebagai admin"
          ],
          ans: 0,
          right: "dict.get(key, '') jauh lebih defensif karena aman dari KeyError bila ada request aneh tanpa field tersebut.",
          wrong: ["", "Tidak menghapus input valid.", "Mengembalikan '' jika key tidak ada.", "Tidak melakukan login."]
        },
        {
          stage: "Tahap 5 • Koneksi CSS di FlaskRouting",
          img: "assets/mp/crop_routing_folders.png",
          q: "Lihat sorotan struktur folder `FlaskRouting_118` di atas (`static/style.css` dan `templates/login.html`). Jika tag `<link>` ditulis tanpa `url_for`, masalah apa yang muncul saat browser berada di URL `/success/ilham`?",
          opts: [
            "CSS hilang (404) pada halaman /success/ilham karena browser mencarinya di /success/static/style.css",
            "Python memunculkan IndentationError",
            "Form tidak bisa menerima huruf kecil",
            "Password berubah terlihat"
          ],
          ans: 0,
          right: "Path relatif pada nested URL `/success/ilham` memecahkan link aset. Selalu gunakan `{{ url_for('static', filename='style.css') }}`.",
          wrong: ["", "IndentationError hanya masalah spasi Python.", "Tidak memengaruhi input.", "Tipe password dikontrol <input type='password'>."]
        },
        {
          stage: "Tahap 3 • Urutan Pesan Terbaru (DESC)",
          code: { file: "app.py", start: 22, hl: [1], lines: [
            "messages = conn.execute('SELECT id, name, text FROM messages ORDER BY id DESC').fetchall()"
          ]},
          q: "Apa perbedaan `ORDER BY id DESC` dengan default query tanpa `ORDER BY` saat menampilkan daftar pesan di HTML?",
          opts: [
            "Pesan yang baru saja dikirim selalu tampil di urutan PALING ATAS (Descending: id besar ke kecil)",
            "Menampilkan hanya 1 pesan paling baru",
            "Menyembunyikan pesan lama dari database",
            "Mengurutkan nama sesuai abjad A-Z"
          ],
          ans: 0,
          right: "ORDER BY id DESC mengurutkan id dari terbesar (terbaru) ke terkecil (terlama) sehingga input baru langsung terlihat di baris teratas.",
          wrong: ["Semua pesan tetap tampil; untuk 1 saja memakai LIMIT 1 atau fetchone().", "", "Data lama tetap tampil di bawahnya.", "Itu ORDER BY name ASC."]
        },
        {
          stage: "Tahap 2 • Pertama Jalan di FirstFlask",
          code: { file: "app.py", start: 1, hl: [1, 2], lines: [
            "if __name__ == '__main__':",
            "    app.run(debug=True)"
          ]},
          q: "Saat mengetik `python app.py` di terminal VS Code, terminal menampilkan `* Running on http://127.0.0.1:5000`. Apa maksud `127.0.0.1:5000`?",
          opts: [
            "Server publik di Amerika",
            "Alamat localhost komputer kamu sendiri (127.0.0.1) pada port default Flask (5000)",
            "IP address database MySQL",
            "Nomor versi Python 5.0"
          ],
          ans: 1,
          right: "127.0.0.1 (localhost) adalah IP loopback mesin lokalmu sendiri, dan 5000 adalah port default Flask jika parameter port tidak diubah.",
          wrong: ["Hanya berjalan lokal di laptopmu.", "", "Port MySQL biasanya 3306; SQLite tidak memakai port.", "Bukan versi Python."]
        },
        {
          stage: "Tahap 5 • Atribut type='password' & placeholder",
          code: { file: "templates/login.html", start: 1, hl: [2], lines: [
            "<input type='text' name='username' placeholder='Masukkan username' required>",
            "<input type='password' name='password' placeholder='Masukkan password' required>"
          ]},
          q: "Apa kegunaan `type='password'` dan `placeholder='...'` pada tag `<input>` di atas?",
          opts: [
            "type='password' menyembunyikan karakter ketikan dengan titik/bintang; placeholder menampilkan teks petunjuk abu-abu sebelum user mengetik",
            "type='password' otomatis mengenkripsi data ke SQLite dengan SHA-256",
            "placeholder mengisi nilai default yang ikut tersimpan jika user tidak mengetik apa pun",
            "Keduanya hanya berlaku di Tkinter"
          ],
          ans: 0,
          right: "type='password' hanya menutupi tampilan ketikan di layar, sedangkan placeholder adalah teks petunjuk visual (bukan value asli).",
          wrong: ["", "Enkripsi/hashing dilakukan di Python server.", "Itu fungsi atribut `value`, bukan `placeholder`.", "Ini tag HTML standar."]
        }
      ]
    },

    {
      id: "kasir",
      badge: "KASUS #8 • FOLDER 11 / 02 (PARKIR / IOT)",
      folderHint: "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/11 Sistem Parkir Kampus",
      title: "Sistem Parkir & Monitoring IoT",
      source: "Folder 11 Sistem Parkir & Folder 02 Monitoring Raspberry Pi",
      color: "#b45309",
      targetMin: 35,
      story: "Dua variasi kasus terakhir yang memadukan logika batas/ambang sensor (suhu/kelembapan Raspberry Pi) atau batas tarif maksimal parkir (Motor max 20rb, Mobil max 50rb) plus status overstay bertingkat warna & total pendapatan.",
      schema: "CREATE TABLE IF NOT EXISTS parkir (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    plat TEXT NOT NULL,\n    jenis TEXT NOT NULL,\n    area TEXT NOT NULL,\n    lama_jam INTEGER NOT NULL,\n    biaya INTEGER NOT NULL,\n    status TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      reqs: [
        "Input: Plat Nomor (wajib >= 4 huruf, diubah .upper()), Jenis (<select>: Motor/Mobil), Area (<select>), Lama Jam (bulat 1-48).",
        "Hitung tarif: Motor 2000/jam (max 20000), Mobil 5000/jam (max 50000) pakai min(lama * tarif, maks).",
        "Status overstay: >10 jam -> ('Overstay','#DC2626'), 5-10 -> ('Parkir Lama','#FACC15'), <5 -> ('Normal','#16A34A').",
        "Tampilkan total pemasukan + cari plat nomor (?q=)."
      ],
      steps: [
        "Tahap 1 — Buat tabel parkir (atau sensor_log jika mengerjakan Folder 02 Monitoring Suhu Raspberry Pi).",
        "Tahap 2 — Buat fungsi hitung_parkir(jenis, jam) yang menghitung biaya capped min(...) serta mengembalikan (biaya, status, warna).",
        "Tahap 3 — Di /add: normalisasi plat = request.form.get('plat','').strip().upper(), cek len(plat) >= 4, cek dropdown, cek jam bulat 1-48.",
        "Tahap 4 — Di '/', jalankan SELECT * (plus WHERE plat LIKE ?) dan SELECT COALESCE(SUM(biaya), 0).",
        "Tahap 5 — Tambahkan /edit/<int:id> dan /delete/<int:id>, lalu uji kasus Motor 15 jam (harus tertahan di 20.000!)."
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
        "        id INTEGER PRIMARY KEY AUTOINCREMENT, plat TEXT NOT NULL, jenis TEXT NOT NULL,",
        "        area TEXT NOT NULL, lama_jam INTEGER NOT NULL, biaya INTEGER NOT NULL,",
        "        status TEXT NOT NULL, warna TEXT NOT NULL)''')",
        "    conn.commit(); conn.close()",
        "",
        "def hitung_parkir(jenis, jam):",
        "    tarif = 2000 if jenis == 'Motor' else 5000",
        "    maks = 20000 if jenis == 'Motor' else 50000",
        "    biaya = min(jam * tarif, maks)",
        "    if jam > 10:      st, w = 'Overstay / Cek', '#DC2626'",
        "    elif 5 <= jam <= 10: st, w = 'Parkir Lama', '#FACC15'",
        "    else:             st, w = 'Normal', '#16A34A'",
        "    return biaya, st, w",
        "",
        "@app.route('/')",
        "def index():",
        "    q = request.args.get('q', '').strip().upper()",
        "    conn = connectdb()",
        "    rows = conn.execute('SELECT * FROM parkir WHERE plat LIKE ? ORDER BY id DESC', (f'%{q}%',)).fetchall() if q else conn.execute('SELECT * FROM parkir ORDER BY id DESC').fetchall()",
        "    total = conn.execute('SELECT COALESCE(SUM(biaya), 0) FROM parkir').fetchone()[0]",
        "    conn.close()",
        "    return render_template('index.html', rows=rows, q=q, total=total)",
        "",
        "@app.route('/add', methods=['GET', 'POST'])",
        "def add():",
        "    if request.method == 'POST':",
        "        plat = request.form.get('plat', '').strip().upper()",
        "        jenis = request.form.get('jenis', '').strip()",
        "        area = request.form.get('area', '').strip()",
        "        jam_s = request.form.get('lama_jam', '').strip()",
        "        if len(plat) < 4 or jenis not in ('Motor', 'Mobil') or area not in ('Barat', 'Timur', 'Basement') or not jam_s.isdigit():",
        "            return render_template('add.html', error='Plat min 4 huruf, Jenis, Area, & Jam bulat wajib valid!')",
        "        jam = int(jam_s)",
        "        if not (1 <= jam <= 48):",
        "            return render_template('add.html', error='Lama parkir harus 1-48 jam!')",
        "        biaya, st, w = hitung_parkir(jenis, jam)",
        "        conn = connectdb()",
        "        conn.execute('INSERT INTO parkir (plat,jenis,area,lama_jam,biaya,status,warna) VALUES (?,?,?,?,?,?,?)',",
        "                     (plat, jenis, area, jam, biaya, st, w))",
        "        conn.commit(); conn.close(); return redirect(url_for('index'))",
        "    return render_template('add.html')",
        "",
        "@app.route('/delete/<int:id>')",
        "def delete(id):",
        "    conn = connectdb()",
        "    conn.execute('DELETE FROM parkir WHERE id = ?', (id,))",
        "    conn.commit(); conn.close(); return redirect(url_for('index'))",
        "",
        "if __name__ == '__main__':",
        "    init_db(); app.run(debug=True)"
      ].join("\n"),
      htmlCode: [
        "<!-- Ringkasan pendapatan parkir + badge -->",
        "<div class='summary'>Total Pemasukan Parkir: <b>Rp {{ total }}</b></div>"
      ].join("\n"),
      quizzes: [
        {
          stage: "Tahap 2 • Fungsi min() untuk Batas Tarif",
          code: { file: "app.py", start: 20, hl: [3, 4], lines: [
            "def hitung_parkir(jenis, jam):",
            "    tarif = 2000 if jenis == 'Motor' else 5000",
            "    maks = 20000 if jenis == 'Motor' else 50000",
            "    biaya = min(jam * tarif, maks)"
          ]},
          q: "Pengendara Motor parkir selama `14 jam`. Berapa `biaya` dan status dari fungsi `hitung_parkir('Motor', 14)`?",
          opts: [
            "(28000, 'Overstay / Cek', '#DC2626')",
            "(20000, 'Overstay / Cek', '#DC2626')",
            "(20000, 'Parkir Lama', '#FACC15')",
            "(50000, 'Overstay / Cek', '#DC2626')"
          ],
          ans: 1,
          right: "14 * 2000 = 28.000, lalu min(28000, 20000) menguncinya pada batas maksimal harian 20.000. Karena 14 > 10 -> 'Overstay / Cek'.",
          wrong: ["Lupa efek pembatasan min(..., maks).", "", "14 > 10 masuk Overstay, bukan 5-10.", "50.000 untuk Mobil."]
        },
        {
          stage: "Tahap 3 • Normalisasi String Plat Nomor",
          code: { file: "app.py", start: 40, hl: [1], lines: [
            "plat = request.form.get('plat', '').strip().upper()",
            "if len(plat) < 4:"
          ]},
          q: "Jika kasir mengetik `'  ab 4512 xy  '` (huruf kecil + spasi di pinggir), apa yang disimpan oleh baris yang disorot?",
          opts: [
            "'ab 4512 xy'",
            "'AB 4512 XY'",
            "'AB4512XY'",
            "'ab'"
          ],
          ans: 1,
          right: ".strip() membuang spasi di awal & akhir (spasi tengah tetap ada), lalu .upper() mengubah seluruh huruf menjadi kapital 'AB 4512 XY'.",
          wrong: ["Sudah diubah kapital oleh .upper().", "", "Spasi di tengah tetap dipertahankan.", "Tidak memotong huruf."]
        },
        {
          stage: "Tahap 2 • Variasi Sensor Raspberry Pi (Folder 02)",
          code: { file: "app.py (Kasus 02)", start: 1, hl: [2, 3], lines: [
            "def evaluasi_ruangan(suhu, kelembapan, lokasi):",
            "    if suhu >= 35.0 or kelembapan >= 85: return 'Bahaya Overheat', '#DC2626'",
            "    elif suhu >= 28.0 or kelembapan >= 70: return 'Waspada Hangat', '#FACC15'",
            "    else: return 'Normal Aman', '#16A34A'"
          ]},
          q: "Pada variasi studi kasus **Monitoring Ruangan Raspberry Pi** (Folder 02), jika `suhu = 26.5` tetapi `kelembapan = 88`, status apa yang keluar?",
          opts: [
            "'Normal Aman' (#16A34A)",
            "'Waspada Hangat' (#FACC15)",
            "'Bahaya Overheat' (#DC2626)",
            "Error TypeError"
          ],
          ans: 2,
          right: "Operator `or` bernilai True bila salah satu ambang terlewati: kelembapan 88 >= 85 langsung memicu cabang 1 'Bahaya Overheat'!",
          wrong: ["Suhu aman, tapi kelembapan tinggi.", "88 juga >= 85 sehingga tertangkap cabang pertama lebih dulu.", "", "26.5 float dan 88 int valid dibandingkan."]
        },
        {
          stage: "Tahap 3 • Validasi Panjang Minimum Plat",
          code: { file: "app.py", start: 44, hl: [1], lines: [
            "if len(plat) < 4 or jenis not in ('Motor', 'Mobil'):",
            "    return render_template('add.html', error='Plat min 4 huruf!')"
          ]},
          q: "Apa kegunaan pengecekan `len(plat) < 4` setelah `plat.strip()` dijalankan?",
          opts: [
            "Memastikan plat nomor tidak boleh kosong maupun terlalu pendek seperti 'A' atau 'AB'",
            "Membatasi plat nomor maksimal 4 huruf saja",
            "Memaksa user mengetik 4 baris",
            "Menghitung jumlah motor di parkir.db"
          ],
          ans: 0,
          right: "len(plat) < 4 menolak input panjang 0, 1, 2, atau 3 karakter sehingga plat minimal 4 karakter.",
          wrong: ["", "Minimal 4 huruf, bukan maksimal 4.", "len() menghitung panjang string, bukan baris.", "Itu COUNT(*)."]
        },
        {
          stage: "Tahap 4 • Pencarian Plat Case-Insensitive",
          code: { file: "app.py", start: 31, hl: [1], lines: [
            "q = request.args.get('q', '').strip().upper()",
            "rows = conn.execute('SELECT * FROM parkir WHERE plat LIKE ?', (f'%{q}%',)).fetchall()"
          ]},
          q: "Mengapa baris 31 ikut memanggil `.upper()` pada kata pencarian `q`, padahal LIKE di SQLite umumnya tidak membedakan besar-kecil?",
          opts: [
            "Agar tampilan input `value='{{ q }}'` dan konsistensi dengan kolom `plat` yang disimpan kapital tetap rapi",
            "Karena LIKE di SQLite akan crash tanpa .upper()",
            "Supaya mencari hanya area parkir",
            "Untuk membalik urutan huruf plat"
          ],
          ans: 0,
          right: "Menjaga keseragaman format pencarian dengan nilai kapital di DB sekaligus menampilkan teks rapi di kotak search.",
          wrong: ["", "LIKE tidak crash tanpa .upper().", "Mencari di kolom plat.", "Itu [::-1]."]
        },
        {
          stage: "Tahap 4 • Query Agregat SUM",
          code: { file: "app.py", start: 34, hl: [1], lines: [
            "total = conn.execute('SELECT COALESCE(SUM(biaya), 0) FROM parkir').fetchone()[0]"
          ]},
          q: "Bagaimana cara mengubah query di atas jika penguji saat interview memintamu menghitung **hanya total pendapatan dari 'Motor'**?",
          opts: [
            "SELECT COALESCE(SUM(biaya), 0) FROM parkir WHERE jenis = 'Motor'",
            "SELECT SUM(Motor) FROM parkir",
            "SELECT COUNT(*) FROM parkir WHERE jenis = 'Motor'",
            "UPDATE parkir SET biaya = 0"
          ],
          ans: 0,
          right: "Cukup tambahkan filter `WHERE jenis = 'Motor'` di akhir query SUM(biaya)!",
          wrong: ["", "Tidak ada kolom bernama Motor.", "COUNT(*) menghitung jumlah kendaraan, bukan nominal Rp.", "Itu perintah ubah data."]
        },
        {
          stage: "Tahap 3 • Ternary Expression Python",
          code: { file: "app.py", start: 21, hl: [1, 2], lines: [
            "tarif = 2000 if jenis == 'Motor' else 5000",
            "maks = 20000 if jenis == 'Motor' else 50000"
          ]},
          q: "Apa nama pola penulisan `2000 if jenis == 'Motor' else 5000` dan apa hasilnya jika `jenis == 'Mobil'`?",
          opts: [
            "Looping for -> hasil 2000",
            "Ternary conditional expression (if-else 1 baris) -> hasil 5000",
            "List comprehension -> hasil [2000, 5000]",
            "Lambda function -> hasil None"
          ],
          ans: 1,
          right: "Conditional expression 1 baris menyingkat 4 baris if-else biasa: jika jenis bukan 'Motor', langsung memilih nilai setelah `else` yaitu 5000.",
          wrong: ["Bukan loop.", "", "List pakai kurung siku [...].", "Lambda memakai kata kunci lambda."]
        },
        {
          stage: "Tahap 5 • Validasi Dropdown Area",
          code: { file: "app.py", start: 44, hl: [1], lines: [
            "if len(plat) < 4 or jenis not in ('Motor', 'Mobil') or area not in ('Barat', 'Timur', 'Basement'):",
            "    return render_template('add.html', error='Input wajib valid!')"
          ]},
          q: "Mengapa jika kita menambah opsi baru `'Utara'` di `<select name='area'>` pada add.html, kita WAJIB ikut menambah `'Utara'` di tuple Python pada baris 44?",
          opts: [
            "Jika lupa menambahkannya di tuple Python, setiap user yang memilih 'Utara' akan ditolak validasi `area not in (...)`!",
            "Karena HTML tidak mengizinkan 4 option",
            "Agar SQLite menghapus kolom area",
            "Karena browser memblokir kata Utara"
          ],
          ans: 0,
          right: "Whitelist di Flask harus selalu sinkron dengan daftar <option> di HTML.",
          wrong: ["", "HTML bebas punya banyak option.", "Tidak terkait struktur DB.", "Browser tidak memblokir teks apa pun."]
        },
        {
          stage: "Tahap 1 • Cek Rentang Jam Parkir",
          code: { file: "app.py", start: 46, hl: [2], lines: [
            "jam = int(jam_s)",
            "if not (1 <= jam <= 48):",
            "    return render_template('add.html', error='Lama parkir harus 1-48 jam!')"
          ]},
          q: "Jika user memasukkan `lama_jam = 0`, apa yang terjadi pada kode di atas?",
          opts: [
            "Disimpan dengan biaya Rp 0 dan status Normal",
            "`not (1 <= 0 <= 48)` bernilai True -> menampilkan pesan error 'Lama parkir harus 1-48 jam!' dan membatalkan INSERT",
            "Crash DivisionByZeroError",
            "Biaya menjadi 20000"
          ],
          ans: 1,
          right: "1 <= 0 adalah False, lalu `not False` menjadi True sehingga langsung masuk blok error dan me-return sebelum INSERT.",
          wrong: ["Ditolak validasi.", "", "Tidak ada pembagian nol.", "Tidak tersimpan ke DB."]
        },
        {
          stage: "Tahap 5 • Alur Lengkap Saat Delete",
          code: { file: "app.py", start: 55, hl: [2, 3], lines: [
            "@app.route('/delete/<int:id>')",
            "def delete(id):",
            "    conn = connectdb()",
            "    conn.execute('DELETE FROM parkir WHERE id = ?', (id,))",
            "    conn.commit(); conn.close(); return redirect(url_for('index'))"
          ]},
          q: "Setelah 1 kendaraan dihapus lewat `/delete/2`, apa yang otomatis terjadi dengan angka `Total Pemasukan Parkir` di halaman utama?",
          opts: [
            "Tetap memakai total lama sampai server di-restart",
            "Otomatis berkurang menyesuaikan sisa data di database karena redirect kembali memanggil index() yang menjalankan query SUM(biaya) ulang",
            "Menjadi 0 secara permanen",
            "Harus dihitung manual oleh admin"
          ],
          ans: 1,
          right: "Karena index() selalu membaca ulang data & menghitung SUM(biaya) dari SQLite tiap kali dibuka lewat GET '/', total pemasukan langsung akurat!",
          wrong: ["Tidak di-cache; selalu query fresh dari SQLite.", "", "Hanya berkurang sejumlah biaya kendaraan #2.", "Terhitung otomatis oleh SQL."]
        }
      ]
    }
  ],

  interviews: [
    {
      cat: "Flask & Routing",
      q: "Jelaskan secara singkat apa peran Flask dalam aplikasi web yang kamu buat!",
      a: "Flask itu 'pelayan' penghubung antara browser dengan Python & SQLite. Dia menerima permintaan URL lewat @app.route, menjalankan logika & query database di Python, lalu mengantar halaman HTML-nya ke browser.",
      pts: ["Jembatan browser <-> Python/SQLite", "Atur alamat URL pakai @app.route", "Proses GET/POST + kirim HTML"]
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
      a: "Supaya aman kalau user menekan Refresh (F5) di browser! Dengan redirect, browser pindah lewat GET '/' sehingga F5 cuma me-refresh daftar, BUKAN mengirim ulang form dan bikin data kembar.",
      pts: ["Mencegah data dobel pas user tekan F5/Refresh", "Pola PRG (Post-Redirect-Get)"]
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
      a: "Validasi HTML itu cuma 'satpam luar' di browser yang gampang diakali lewat Inspect Element. Validasi Python di server itu 'satpam dalam' yang menjamin data kosong atau huruf nyasar benar-benar berhenti sebelum masuk SQLite.",
      pts: ["HTML di browser gampang diakali via Inspect", "Validasi server menjamin isi DB tetap bersih"]
    },
    {
      cat: "SQLite & CRUD",
      q: "Apa itu SQLite dan kenapa pakai SQLite, bukan MySQL/XAMPP?",
      a: "SQLite itu penyimpanan bawaan Python dalam bentuk 1 file lokal (.db) — analoginya kayak Harddisk/SSD di laptop yang bikin data awet walau aplikasi ditutup (beda sama list/variabel di RAM). Praktis karena langsung jalan tanpa install server XAMPP.",
      pts: ["Penyimpanan bawaan Python (1 file .db)", "Awet di disk (beda sama RAM)", "Praktis tanpa XAMPP/server"]
    },
    {
      cat: "SQLite & CRUD",
      q: "Apa fungsi baris `conn.row_factory = sqlite3.Row`?",
      a: "Normalnya hasil query SQLite cuma urutan angka kayak row[1] yang rawan ketuker. row_factory = sqlite3.Row memasang 'label nama' ke tiap kolom biar kita tinggal panggil row['judul'] atau row.judul.",
      pts: ["Kasih nama kolom biar nggak nebak index angka", "Enak dipanggil di Python & Jinja2"]
    },
    {
      cat: "SQLite & CRUD",
      q: "Kenapa query INSERT, UPDATE, DELETE harus diikuti `conn.commit()`, sedangkan SELECT tidak?",
      a: "Anggap commit() itu tombol Save! SELECT cuma ngelihat isi gudang jadi nggak ubah apa-apa. INSERT/UPDATE/DELETE mengubah data di tabel, jadi wajib pencet commit() supaya tersimpan ke harddisk (.db) dan tidak hilang dari RAM.",
      pts: ["SELECT cuma baca data", "INSERT/UPDATE/DELETE ubah isi -> wajib tombol Save (commit)"]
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
