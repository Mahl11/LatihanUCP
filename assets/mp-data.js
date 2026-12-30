window.MP_UCP3_DATA = {
  "nav": [
    {
      "id": "mp-home",
      "label": "🏠 Hub 26 Kasus",
      "href": "multiplatform.html"
    },
    {
      "id": "mp-visual",
      "label": "🎨 Materi & Dasar",
      "href": "multiplatform-visual.html"
    },
    {
      "id": "mp-kasus",
      "label": "💻 26 Kasus + Quiz",
      "href": "multiplatform-kasus.html"
    },
    {
      "id": "mp-interview",
      "label": "🎤 Quiz Wawancara",
      "href": "multiplatform-interview.html"
    },
    {
      "id": "portal",
      "label": "⇄ Pilih Matkul",
      "href": "index.html"
    }
  ],
  "rules": [
    "UCP 3 dikerjakan menggunakan Laptop pribadi di ruang ujian.",
    "Dilarang keras mencontek / kerja sama selama ujian berlangsung.",
    "WAJIB mengikuti Sesi Interview (demo aplikasi + tanya jawab kode langsung dengan penguji).",
    "Cheatsheet: TULIS TANGAN max 2 lembar Folio bolak-balik | JIKA PRINT hanya boleh 1 LEMBAR BOLAK-BALIK (= 2 halaman!). Lebih dari batas akan disita pengawas!",
    "Semua HP wajib dikumpulkan ke meja depan/meja dosen sebelum mulai (ditunggu 10 menit jika jumlah HP belum cocok).",
    "Jadwal mulai: Kelas Pagi 09:10 WIB | Kelas Siang 13:30 WIB.",
    "Di atas meja HANYA boleh ada Laptop dan Cheatsheet.",
    "Durasi pengerjaan ujian: 90 menit."
  ],
  "roadmap": [
    {
      "id": "blok1",
      "time": "Blok 1 (15 mnt) • Malam Ini",
      "title": "Refresh Analogi Inti + Cek Visual Alur Kode",
      "items": [
        {
          "id": "c1",
          "text": "Buka tab `Materi & Dasar` — baca 4 kartu analogi (Python Satpam, SQLite SSD vs RAM, Flask Pelayan, Jinja2 Cetakan)."
        },
        {
          "id": "c2",
          "text": "Selesaikan 15 soal `Quiz Dasar` supaya nggak lupa `row_factory`, `commit()`, `GET vs POST`, dan `url_for()`."
        },
        {
          "id": "c3",
          "text": "Siapkan `Cheatsheet UCP 3 Siap Print.pdf` (di folder `PERSIAPAN UCP 3`) buat dicetak 1 lembar bolak-balik besok pagi."
        }
      ]
    },
    {
      "id": "blok2",
      "time": "Blok 2 (45 mnt) • Latihan Utama",
      "title": "Latih Studi Kasus Prioritas (01, 03, 04, 06, 10)",
      "items": [
        {
          "id": "c4",
          "text": "Buka `01 Klinik Kesehatan Mental Kampus` -> run `python -B app.py`, uji input salah (NIM huruf, semester 20, stres 5.5)."
        },
        {
          "id": "c5",
          "text": "Tes ketik polos dari nol minimal 1 kasus (atau salin kerangka `proses_input()` + `/add` + `/edit/<id>`) sambil cuma lirik Cheatsheet."
        },
        {
          "id": "c6",
          "text": "Kerjakan `10 Quiz Kode` pada Kasus #01 (Klinik), #03 (Beasiswa), & #26 (Soal Asli KRS TI)."
        }
      ]
    },
    {
      "id": "blok3",
      "time": "Blok 3 (15 mnt) • Sebelum Tidur",
      "title": "Uji Quiz Wawancara VS Code (Lalu Tidur Cukup!)",
      "items": [
        {
          "id": "c7",
          "text": "Kerjakan minimal 15 soal di tab `Quiz Wawancara` (tunjuk filter, validasi, `commit()`, & live-edit), lalu tidur agar besok fokus!"
        }
      ]
    },
    {
      "id": "blok4",
      "time": "Blok 4 (45 mnt) • Besok Pagi 06:30 WIB",
      "title": "Print Cheatsheet + Cek Kasus Hitung Tarif & Aksi 1-Klik",
      "items": [
        {
          "id": "c8",
          "text": "Print `Cheatsheet UCP 3 Siap Print.pdf` TEPAT 1 lembar bolak-balik (2 halaman saja — lebih dari batas disita pengawas!)."
        },
        {
          "id": "c9",
          "text": "Review folder `04 Laundry Express` (hitung diskon + `/selesai/<id>`) & `10 Lost and Found` (form inline `POST /ambil/<id>`)."
        },
        {
          "id": "c10",
          "text": "Pahami query ringkasan `COUNT(*)` vs `COALESCE(SUM(...), 0)` & `ORDER BY CASE WHEN` di kasus `#13`/`#15`."
        }
      ]
    },
    {
      "id": "blok5",
      "time": "Blok 5 (25 mnt) • Sebelum Berangkat",
      "title": "Pemantapan Quiz Wawancara & Cek Laptop",
      "items": [
        {
          "id": "c11",
          "text": "Kejar target `>= 220/275` Quiz Kode + `>= 22/25` Quiz Wawancara VS Code."
        },
        {
          "id": "c12",
          "text": "Pastikan laptop ter-charge penuh, charger masuk tas, Python + Flask jalan tanpa internet, dan 1 lembar Cheatsheet siap."
        }
      ]
    }
  ],
  "refreshCards": [
    {
      "tag": "UCP 1 • Python (Otak & Aturan)",
      "color": "#0284c7",
      "title": "Apa itu Python, Validasi, & Fungsi 2 Nilai?",
      "summary": "Python = otaknya aplikasi. Semua cek salah/benar dan rumus logika dihitung di sini sebelum masuk database.",
      "analogy": "Python itu satpam + kalkulator di pintu masuk. Data dicek dulu (nggak boleh kosong/huruf nyasar), dihitung risikonya, baru boleh lewat.",
      "points": [
        "str = teks ('Budi'), int = angka bulat (8), float = desimal (6.5).",
        ".strip() buang spasi pinggir | .replace(',', '.') ubah koma Indo ke titik desimal | .isdigit() cek angka bulat.",
        "try-except ValueError: nahan program biar nggak crash kalau user nekat ketik huruf di kolom angka.",
        "return 'Risiko Tinggi', '#DC2626' -> balikin 2 hasil sekaligus, ditangkap pakai hasil, warna = prediksi(...)."
      ],
      "codeFile": "logika.py",
      "codeHl": [
        2,
        6
      ],
      "code": [
        "def prediksi_risiko(tidur, stres, cemas):",
        "    if stres >= 8: return 'Risiko Tinggi', '#DC2626'",
        "    elif 5 <= stres <= 7: return 'Risiko Sedang', '#FACC15'",
        "    return 'Risiko Rendah', '#16A34A'",
        "",
        "hasil, warna = prediksi_risiko(6.5, 8, 'Tinggi')"
      ]
    },
    {
      "tag": "UCP 2 • SQLite (Penyimpanan Bawaan)",
      "color": "#15803d",
      "title": "Apa itu SQLite (sqlite3) & file .db?",
      "summary": "SQLite = penyimpanan bawaan Python dalam 1 file lokal (.db), tanpa perlu install XAMPP atau server ribet.",
      "analogy": "Variabel/list Python itu kayak RAM (aplikasi ditutup/restart = data hilang!). File .db SQLite itu kayak SSD/Harddisk di laptopmu — laptop dimatikan pun datanya tetap awet!",
      "points": [
        "sqlite3.connect('books.db'): buka colokan ke file gudang .db (kalau belum ada, otomatis dibuatin).",
        "conn.row_factory = sqlite3.Row: kasih 'stiker nama' di kolom, jadi panggilnya r.judul (bukan nebak angka r[1]).",
        "CREATE TABLE IF NOT EXISTS: bikin tabel otomatis pas app jalan, nggak error walau dirun ulang.",
        "INTEGER PRIMARY KEY AUTOINCREMENT: nomor ID otomatis urut 1, 2, 3... nggak perlu diketik user.",
        "conn.commit(): TOMBOL SAVE! Tanpa ini, INSERT/UPDATE/DELETE cuma di RAM lalu hilang pas conn.close()."
      ],
      "codeFile": "database.py",
      "codeHl": [
        3,
        6
      ],
      "code": [
        "def connectdb():",
        "    conn = sqlite3.connect('books.db')",
        "    conn.row_factory = sqlite3.Row",
        "    return conn",
        "# Wajib pencet 'Save' (commit) tiap ubah data:",
        "conn.execute('DELETE FROM books WHERE id=?', (id,)); conn.commit(); conn.close()"
      ]
    },
    {
      "tag": "UCP 3 • Flask (Pelayan Web)",
      "color": "#1d4ed8",
      "title": "Apa itu Flask, @app.route, & GET vs POST?",
      "summary": "Flask = jembatan penghubung antara browser (layar user) dengan kode Python + gudang SQLite.",
      "analogy": "Flask itu pelayan restoran. Browser ngetuk pintu URL ('/add'), Flask dengerin pesanan di @app.route, minta dapur (Python/SQLite) masak, lalu nganterin piring HTML ke meja user.",
      "points": [
        "@app.route('/'): papan nama pintu URL '/' — kalau dibuka browser, jalankan fungsi di bawahnya.",
        "@app.route('/edit/<int:id>'): pintu dinamis — angka di URL (/edit/5) otomatis masuk ke fungsi edit(5).",
        "GET vs POST: GET = cuma minta buka halaman / cari lewat URL (?q=...); POST = kirim isi form diam-diam ke server.",
        "redirect(url_for('index')): habis Simpan, suruh browser pindah balik ke '/' lewat GET — kalau F5/Refresh, data nggak kesimpan dobel!"
      ],
      "codeFile": "app.py",
      "codeHl": [
        1,
        7
      ],
      "code": [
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
      "tag": "UCP 3 • Jinja2 (Cetakan HTML) & CSS",
      "color": "#c2410c",
      "title": "Apa itu Jinja2 (templates/) & static/style.css?",
      "summary": "Jinja2 = alat penempel otomatis data Python/SQLite ke dalam file HTML di folder templates/.",
      "analogy": "HTML biasa itu papan tulis mati (tulisannya paten). Jinja2 kayak cetakan sertifikat punya slot {{ nama }} — Flask tinggal sodorin data SQLite, otomatis kecetak semua barisnya! CSS itu bajunya biar rapi.",
      "points": [
        "{{ variabel }}: cetak isi teks atau alamat link url_for(...) ke halaman HTML.",
        "{% for r in rows %} ... {% else %} ... {% endfor %}: mesin fotokopi baris — bikin baris tabel otomatis sebanyak isi DB.",
        "{% if error %} ... {% endif %}: munculkan kotak pesan merah HANYA pas validasi satpam Python gagal.",
        "url_for('static', filename='style.css'): cari CSS di folder static/ supaya tetap kebaca walau URL lagi di /edit/5."
      ],
      "codeFile": "templates/index.html",
      "codeHl": [
        3,
        4
      ],
      "code": [
        "<link rel='stylesheet' href=\"{{ url_for('static', filename='style.css') }}\">",
        "{% for b in books %}",
        "  <h3>{{ b.judul }}</h3>",
        "  <a href=\"{{ url_for('edit', id=b.id) }}\">Edit</a>",
        "{% else %}<p>Belum ada buku</p>{% endfor %}"
      ]
    }
  ],
  "visualFlow": [
    {
      "step": "Langkah 1",
      "title": "Browser Buka '/' (GET)",
      "who": "Browser → Pelayan Flask",
      "desc": "User buka http://127.0.0.1:5000/. Browser kirim permintaan lihat halaman (GET) ke pintu @app.route('/').",
      "codeHl": [
        1,
        3
      ],
      "code": [
        "@app.route('/')",
        "def index():",
        "    conn = connectdb()",
        "    rows = conn.execute('SELECT * FROM item ORDER BY id DESC').fetchall()",
        "    conn.close()",
        "    return render_template('index.html', rows=rows)"
      ],
      "explain": "Analogi: User masuk resto minta daftar menu. Flask buka harddisk SQLite, ambil semua baris pakai .fetchall(), lalu tempel ke cetakan index.html."
    },
    {
      "step": "Langkah 2",
      "title": "Buka Form Kosong (/add GET)",
      "who": "Browser → add.html",
      "desc": "User klik '+ Tambah Data'. Karena cuma buka halaman form, method-nya GET -> langsung tampil add.html.",
      "codeHl": [
        2,
        3
      ],
      "code": [
        "<form method='post'>",
        "  <input type='text' name='nama' required>",
        "  <select name='kategori'><option value='Tinggi'>Tinggi</option></select>",
        "  <button type='submit'>Simpan</button>",
        "</form>"
      ],
      "explain": "Kuncinya di name='nama'. Anggap itu nama amplop — harus sama persis dengan request.form.get('nama') di Python."
    },
    {
      "step": "Langkah 3",
      "title": "Klik Simpan (POST) → Cek Satpam",
      "who": "Satpam Python add()",
      "desc": "User klik Simpan. Data dikirim diam-diam lewat POST. Python cek kosong/angka/rentang dulu sebelum menyentuh database.",
      "codeHl": [
        3,
        5,
        7
      ],
      "code": [
        "if request.method == 'POST':",
        "    nama = request.form.get('nama', '').strip()",
        "    if not nama:",
        "        return render_template('add.html', error='Nama wajib diisi!')",
        "    stres = int(request.form.get('stres', ''))",
        "    hasil, warna = prediksi_risiko(tidur, stres, cemas)"
      ],
      "explain": "Kalau input ngaco, satpam langsung stop di sini dan balikin pesan error ke add.html — file .db tetap bersih tanpa data sampah!"
    },
    {
      "step": "Langkah 4",
      "title": "Simpan ke Harddisk SQLite (.db)",
      "who": "Flask → File .db",
      "desc": "Data lolos cek + sudah ada hasil & warna, baru dimasukkan ke tabel .db memakai tanda '?'.",
      "codeHl": [
        2,
        4
      ],
      "code": [
        "conn = connectdb()",
        "conn.execute('INSERT INTO item (nama, stres, hasil, warna) VALUES (?, ?, ?, ?)',",
        "             (nama, stres, hasil, warna))",
        "conn.commit()",
        "conn.close()"
      ],
      "explain": "conn.commit() = tombol Save! Tanpa ini, data cuma mampir di RAM lalu lenyap begitu conn.close() berjalan."
    },
    {
      "step": "Langkah 5",
      "title": "Balik ke '/' (Anti-Dobel Refresh)",
      "who": "Flask → Browser (GET /)",
      "desc": "Habis commit(), add() memanggil redirect(url_for('index')). Browser otomatis balik ke '/' dan menampilkan baris baru.",
      "codeHl": [
        1,
        3
      ],
      "code": [
        "return redirect(url_for('index'))",
        "# Di index.html, Jinja2 melakukan looping:",
        "{% for r in rows %}",
        "  <td>{{ r.nama }}</td><td>{{ r.hasil }}</td>",
        "{% endfor %}"
      ],
      "explain": "Biar aman kalau user pencet Refresh (F5): browser cuma me-reload halaman '/', bukan mengirim ulang form dan bikin data kembar!"
    }
  ],
  "visualGallery": [
    {
      "title": "1. VS Code: Flask Full CRUD + Terminal Running (FlaskSQLite_118)",
      "img": "assets/mp/gallery_flask_crud.png",
      "caption": "Sidebar kiri menunjukkan struktur project Flask (static/, templates/, app.py, books.db). Terminal bawah menampilkan server aktif di port 6001 dan log HTTP GET / 200."
    },
    {
      "title": "2. Browser: Hasil Render Daftar Buku + CSS (FlaskSQLite_118)",
      "img": "assets/mp/gallery_browser_buku.png",
      "caption": "Halaman '/' hasil render_template('index.html', books=books) dengan looping card dan tombol Edit serta Hapus yang memakai url_for()."
    },
    {
      "title": "3. VS Code: Flask Routing + Preview Login (FlaskRouting_118)",
      "img": "assets/mp/gallery_flask_routing.png",
      "caption": "Menumpuk @app.route('/') & @app.route('/login', methods=['GET', 'POST']), lalu redirect(url_for('success', name=username))."
    },
    {
      "title": "4. VS Code: Lapisan SQLite connect, init_db, commit, fetchall (UCP 2)",
      "img": "assets/mp/gallery_sqlite_layer.png",
      "caption": "Pola SQLite yang sama persis dipakai di Flask: CREATE TABLE IF NOT EXISTS, conn.commit(), conn.close(), dan SELECT ... fetchall()."
    }
  ],
  "basicQuizzes": [
    {
      "stage": "Konsep Dasar • Apa Itu Python & Flask",
      "code": {
        "file": "app.py",
        "start": 1,
        "hl": [
          1,
          3
        ],
        "lines": [
          "from flask import Flask, render_template, request, redirect, url_for",
          "import sqlite3",
          "app = Flask(__name__)"
        ]
      },
      "q": "Apa itu Flask dalam pengembangan web Python pada UCP 3 ini?",
      "opts": [
        "Database berbasis file yang menggantikan Excel",
        "Microframework web Python untuk routing URL, memproses HTTP GET/POST, dan merender HTML ke browser",
        "Bahasa styling warna untuk mengatur ukuran tombol HTML",
        "Editor kode pengganti VS Code"
      ],
      "ans": 1,
      "right": "Flask itu pelayan restoran antara browser (layar user) dan kode Python/SQLite: menangkap URL, proses data, lalu mengembalikan halaman HTML.",
      "wrong": [
        "Database berbasis file di sini adalah SQLite, bukan Flask.",
        "",
        "Styling diatur oleh CSS di folder static/style.css.",
        "VS Code adalah editor kodenya."
      ]
    },
    {
      "stage": "Konsep Dasar • Apa Itu SQLite",
      "img": "assets/mp/crop_sqlite_koneksi.png",
      "q": "Perhatikan sorotan kode VS Code di atas (baris 38-64). Apa itu SQLite dalam aplikasi Python ini?",
      "opts": [
        "Server cloud berbayar di internet yang wajib Wi-Fi",
        "Basis data relasional lokal berbasis 1 file (.db) yang langsung terpasang di Python tanpa perlu menjalankan server DB terpisah",
        "Library khusus untuk menggambar tombol desktop Tkinter",
        "Mesin template untuk menulis perulangan di HTML"
      ],
      "ans": 1,
      "right": "SQLite itu penyimpanan bawaan Python berupa 1 file lokal (.db) — mirip SSD/Harddisk laptop yang datanya tetap awet walau program ditutup (beda sama variabel RAM).",
      "wrong": [
        "SQLite berjalan 100% lokal dari file tanpa butuh internet atau server terpisah.",
        "",
        "Tombol desktop diatur Tkinter; SQLite hanya menyimpan data.",
        "Mesin template HTML di Flask bernama Jinja2."
      ]
    },
    {
      "stage": "Visual Kode Asli • Fungsi Flask CRUD",
      "img": "assets/mp/crop_flask_connectdb.png",
      "q": "Perhatikan sorotan kode VS Code (`FlaskSQLite_118/app.py`, baris 7-10) di atas. Apa kegunaan `conn.row_factory = sqlite3.Row` pada baris ke-9?",
      "opts": [
        "Menghapus baris kosong di tabel books otomatis",
        "Membuat baris hasil query bisa diakses memakai nama kolom (book['judul'] atau book.judul), bukan index angka (book[1])",
        "Mengubah port server dari 5000 menjadi 6001",
        "Mengurutkan baris dari ID terbesar ke terkecil"
      ],
      "ans": 1,
      "right": "sqlite3.Row memberi 'label nama' pada setiap kolom sehingga enak dipanggil r.judul, bukan menebak nomor index r[1].",
      "wrong": [
        "Tidak menghapus data apa pun.",
        "",
        "Port diatur di app.run(port=6001).",
        "Pengurutan diatur di SQL ORDER BY."
      ]
    },
    {
      "stage": "Visual Kode Asli • Fungsi Primary Key",
      "img": "assets/mp/crop_sqlite_initdb.png",
      "q": "Lihat baris 52 pada sorotan kode VS Code di atas: `id INTEGER PRIMARY KEY AUTOINCREMENT`. Apa fungsi kata kunci ini?",
      "opts": [
        "User wajib mengetik ID unik sendiri di form tambah",
        "Menjadikan kolom id sebagai pengenal unik setiap baris yang nilainya terisi otomatis bertambah 1 saat INSERT",
        "Mengizinkan dua baris memiliki ID yang sama",
        "Mengubah kolom id menjadi teks acak"
      ],
      "ans": 1,
      "right": "PRIMARY KEY AUTOINCREMENT membuat SQLite memberi nomor unik berurutan (1, 2, 3, ...) otomatis saat kita INSERT kolom lain.",
      "wrong": [
        "Kita tidak perlu memasukkan id saat INSERT karena otomatis diisi SQLite.",
        "",
        "PRIMARY KEY melarang nilai id kembar.",
        "Tipe datanya INTEGER (bilangan bulat)."
      ]
    },
    {
      "stage": "Visual Kode Asli • Terminal Server Flask",
      "img": "assets/mp/crop_flask_terminal.png",
      "q": "Lihat log Terminal VS Code di atas: `192.168.1.12 - - \"GET / HTTP/1.1\" 200 -`. Apa artinya?",
      "opts": [
        "Server crash karena kode error 200",
        "Browser berhasil membuka halaman utama '/' menggunakan method GET dan menerima respons sukses (HTTP 200 OK)",
        "User baru saja mengirim formulir POST untuk menghapus buku",
        "Database books.db gagal terhubung"
      ],
      "ans": 1,
      "right": "Log Werkzeug menunjukkan browser mengirim HTTP GET ke path '/' dan server Flask merespons sukses dengan kode status 200.",
      "wrong": [
        "Kode 200 artinya OK/Sukses, error biasanya 404/405/500.",
        "",
        "Method yang tercatat jelas adalah GET /, bukan POST.",
        "Jika gagal DB akan muncul traceback 500 Internal Server Error."
      ]
    },
    {
      "stage": "Visual Kode Asli • Flask Routing & Redirect",
      "code": {
        "file": "FlaskRouting_118/app.py",
        "start": 6,
        "hl": [
          9,
          14,
          15
        ],
        "lines": [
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
        ]
      },
      "q": "Perhatikan kode asli `FlaskRouting_118/app.py` di atas. Apa yang terjadi saat user mengisi username 'ilham' & password '123' lalu klik Login?",
      "opts": [
        "Browser berhenti di halaman error 404",
        "Flask mengeksekusi redirect(url_for('success', name='ilham')) lalu membuka /success/ilham dan mencetak 'Selamat datang, ilham!'",
        "Username disimpan permanen ke tabel SQLite users",
        "Halaman tetap menampilkan pesan error merah"
      ],
      "ans": 1,
      "right": "Baris 14 me-redirect ke route @app.route('/success/<name>') sambil membawa name=username, sehingga login.html menerima message selamat datang.",
      "wrong": [
        "Route /success/<name> sudah didefinisikan pada baris 18.",
        "",
        "FlaskRouting_118 tidak memakai SQLite (tanpa database).",
        "Error hanya muncul jika username atau password kosong."
      ]
    },
    {
      "stage": "Konsep Dasar • Apa Itu Jinja2",
      "code": {
        "file": "templates/index.html",
        "start": 1,
        "hl": [
          2,
          4
        ],
        "lines": [
          "<ul>",
          "{% for m in messages %}",
          "  <li>{{ m.name }}: {{ m.text }}</li>",
          "{% else %}<li>Belum ada pesan</li>{% endfor %}",
          "</ul>"
        ]
      },
      "q": "Apa fungsi sintaks `{{ ... }}` dibanding `{% ... %}` pada template HTML Jinja2?",
      "opts": [
        "{{ ... }} untuk menulis komentar rahasia; {% ... %} untuk CSS",
        "{{ ... }} untuk mencetak nilai variabel/ekspresi ke HTML; {% ... %} untuk blok logika/perulangan (for, if)",
        "Keduanya sama persis dan boleh ditukar sesuka hati",
        "{{ ... }} menjalankan perintah SQL langsung di browser"
      ],
      "ans": 1,
      "right": "Di Jinja2, {{ var }} merender nilai ke HTML, sedangkan {% for ... %} atau {% if ... %} mengatur alur logika tampilan.",
      "wrong": [
        "Komentar Jinja2 memakai {# ... #}.",
        "",
        "Menukar {{ }} dengan {% %} langsung memicu TemplateSyntaxError.",
        "Browser tidak pernah menjalankan SQL."
      ]
    },
    {
      "stage": "Visual Kode Asli • Fungsi Bisnis & Return 2 Nilai",
      "img": "assets/mp/crop_logic_rules.png",
      "q": "Perhatikan sorotan kode logika UCP 2 (`hitung_prediksi_risiko`) di atas. Jika di UCP 3 kita membuat `def prediksi(tidur, stres, cemas): return 'Risiko Tinggi', '#DC2626'`, bagaimana cara menerima kedua nilai itu di Flask?",
      "opts": [
        "hasil = prediksi(tidur, stres, cemas)  # otomatis jadi string gabungan",
        "hasil, warna = prediksi(tidur, stres, cemas)",
        "hasil + warna = prediksi(tidur, stres, cemas)",
        "return prediksi[2]"
      ],
      "ans": 1,
      "right": "Mengembalikan dua nilai di Python membentuk tuple 2 elemen, yang langsung dipecah (unpacking) ke dua variabel `hasil, warna = prediksi(...)`.",
      "wrong": [
        "Jika hanya 1 variabel, `hasil` berisi tuple ('Risiko Tinggi', '#DC2626'), bukan string.",
        "",
        "Sintaks invalid di sebelah kiri tanda =.",
        "Salah pemanggilan fungsi dan sintaks."
      ]
    },
    {
      "stage": "Konsep Dasar • Apa Itu commit()",
      "code": {
        "file": "app.py",
        "start": 1,
        "hl": [
          3
        ],
        "lines": [
          "conn = connectdb()",
          "conn.execute('INSERT INTO books (judul, penulis) VALUES (?, ?)', (judul, penulis))",
          "conn.commit()",
          "conn.close()"
        ]
      },
      "q": "Apa akibatnya jika baris 3 (`conn.commit()`) lupa ditulis setelah perintah `INSERT INTO`?",
      "opts": [
        "Browser menampilkan halaman kosong putih",
        "Tidak ada error muncul, tetapi data buku TIDAK benar-benar tersimpan di file books.db saat koneksi ditutup",
        "Tabel books ikut terhapus seluruhnya",
        "Flask otomatis memanggil commit() saat redirect"
      ],
      "ans": 1,
      "right": "Anggap commit() itu tombol Save! Tanpa pencet commit(), perubahan INSERT/UPDATE/DELETE cuma nempel sementara di RAM lalu hilang saat koneksi ditutup.",
      "wrong": [
        "Halaman tetap redirect ke '/' tanpa error, hanya saja datanya tidak ada!",
        "",
        "Tabel tidak terhapus, hanya transaksi baru yang tidak tersimpan.",
        "Flask tidak mengelola transaksi sqlite3.connect() secara otomatis."
      ]
    },
    {
      "stage": "Konsep Dasar • Struktur Folder Wajib Flask",
      "img": "assets/mp/crop_flask_folders.png",
      "q": "Lihat sorotan struktur folder VS Code (`FlaskSQLite_118`) di atas. Mengapa file HTML harus ditaruh di folder `templates/` dan file CSS di `static/`?",
      "opts": [
        "Hanya gaya kerapian pribadi mahasiswa, bebas dinamai 'halaman/' atau 'css/' tanpa ubah setting",
        "Aturan bawaan Flask: render_template() otomatis mencari folder 'templates/' dan url_for('static', ...) mencari folder 'static/'",
        "Karena SQLite tidak bisa berjalan jika HTML sejajar dengan app.py",
        "Agar VS Code otomatis menginstall Flask"
      ],
      "ans": 1,
      "right": "Secara default Flask memetakan `templates/` untuk file Jinja2 HTML dan `static/` untuk aset statis seperti style.css/gambar.",
      "wrong": [
        "Jika folder salah nama (misal template/), langsung muncul TemplateNotFound.",
        "",
        "SQLite tidak peduli lokasi file HTML.",
        "Penamaan folder tidak menginstall package Python."
      ]
    },
    {
      "stage": "Konsep Dasar • Beda request.form vs request.args",
      "code": {
        "file": "app.py",
        "start": 1,
        "hl": [
          2,
          6
        ],
        "lines": [
          "@app.route('/')",
          "def index():",
          "    q = request.args.get('q', '').strip()",
          "",
          "@app.route('/add', methods=['POST'])",
          "def add():",
          "    nama = request.form.get('nama', '').strip()"
        ]
      },
      "q": "Kapan kita memakai `request.args.get(...)` dan kapan memakai `request.form.get(...)`?",
      "opts": [
        "request.args untuk mengambil data dari URL GET (?q=...), sedangkan request.form untuk mengambil data input form method POST",
        "request.args khusus angka integer; request.form khusus string",
        "Keduanya sama persis dan boleh ditukar antara GET dan POST",
        "request.form mengambil data langsung dari tabel SQLite"
      ],
      "ans": 0,
      "right": "Query string URL (?q=buku) pada GET dibaca lewat request.args, sedangkan body formulir HTML method='post' dibaca lewat request.form.",
      "wrong": [
        "",
        "Keduanya sama-sama menghasilkan string.",
        "Jika form POST dibaca pakai request.args, hasilnya kosong None!",
        "Untuk SQLite kita memakai conn.execute()."
      ]
    },
    {
      "stage": "Visual Kode Asli • HTML Form vs Python Key",
      "code": {
        "file": "templates/add.html",
        "start": 1,
        "hl": [
          2
        ],
        "lines": [
          "<form method='post'>",
          "  <input type='text' name='penulis_buku' required>",
          "  <button type='submit'>Simpan</button>",
          "</form>"
        ]
      },
      "q": "Berdasarkan HTML di atas, perintah Python mana yang BENAR untuk menangkap isi kotak input tersebut di Flask?",
      "opts": [
        "request.form.get('Penulis Buku')",
        "request.form.get('penulis_buku', '')",
        "request.form.get('input_text')",
        "request.args.get('penulis_buku')"
      ],
      "ans": 1,
      "right": "Key di request.form harus SAMA PERSIS dengan nilai atribut `name='penulis_buku'` pada tag HTML.",
      "wrong": [
        "Huruf kapital & spasi tidak cocok dengan name='penulis_buku'.",
        "",
        "Tidak ada atribut name='input_text'.",
        "Form memakai method='post', bukan GET."
      ]
    },
    {
      "stage": "Visual Kode Asli • Dynamic Browser UI",
      "img": "assets/mp/crop_browser_card.png",
      "q": "Lihat tombol merah 'Hapus' pada kartu buku 'AKSI MASSA' di atas. Route Flask mana yang dipanggil ketika tombol itu diklik?",
      "opts": [
        "@app.route('/delete', methods=['POST'])",
        "@app.route('/delete/<int:id>')",
        "@app.route('/edit/<int:id>')",
        "@app.route('/add')"
      ],
      "ans": 1,
      "right": "Setiap kartu buku punya tombol <a href=\"{{ url_for('delete', id=b.id) }}\"> yang memanggil @app.route('/delete/<int:id>') untuk menghapus baris sesuai id kartu tersebut.",
      "wrong": [
        "Tombol memakai tag <a> (method GET) dan membutuhkan parameter <int:id>.",
        "",
        "/edit/<int:id> adalah tombol abu-abu Edit.",
        "/add adalah tombol ungu '+ Tambah Buku'."
      ]
    },
    {
      "stage": "Konsep Dasar • Kenapa Pakai Placeholder '?'",
      "code": {
        "file": "app.py",
        "start": 1,
        "hl": [
          2
        ],
        "lines": [
          "judul = request.form.get('judul', '')",
          "conn.execute('INSERT INTO books (judul, penulis) VALUES (?, ?)', (judul, penulis))"
        ]
      },
      "q": "Mengapa di SQLite query kita wajib memakai tanda `?` dengan tuple `(judul, penulis)` dan TIDAK memakai f-string `VALUES ('{judul}', '{penulis}')`?",
      "opts": [
        "Karena f-string tidak bisa dipakai di Python 3",
        "Untuk mencegah serangan SQL Injection sekaligus aman jika input user mengandung tanda kutip (misal buku: Jum'at)",
        "Karena SQLite hanya menerima maksimal 2 huruf tanpa tanda ?",
        "Supaya kode CSS menjadi biru"
      ],
      "ans": 1,
      "right": "Parameterized query (?, ?) memisahkan teks perintah SQL dan nilai input user sehingga aman dari SQL Injection maupun error karakter tanda kutip.",
      "wrong": [
        "f-string valid di Python 3, tapi berbahaya bila digabung langsung ke query SQL.",
        "",
        "Tidak ada batasan 2 huruf.",
        "Tidak ada hubungannya dengan CSS."
      ]
    },
    {
      "stage": "Konsep Dasar • Error 405 Method Not Allowed",
      "code": {
        "file": "app.py",
        "start": 1,
        "hl": [
          1
        ],
        "lines": [
          "@app.route('/add')",
          "def add():",
          "    if request.method == 'POST':",
          "        return redirect(url_for('index'))",
          "    return render_template('add.html')"
        ]
      },
      "q": "Ketika form `<form method='post'>` di add.html disubmit ke route pada kode di atas, browser memunculkan **405 Method Not Allowed**. Kenapa?",
      "opts": [
        "Karena port 5000 sedang dipakai aplikasi lain",
        "Karena @app.route('/add') lupa diberi methods=['GET', 'POST'] sehingga secara default Flask hanya mengizinkan GET",
        "Karena add.html belum memiliki tag </table>",
        "Karena lupa mengimport sqlite3"
      ],
      "ans": 1,
      "right": "Tambahkan `@app.route('/add', methods=['GET', 'POST'])` agar route mengizinkan tampilan form (GET) maupun pengiriman data (POST).",
      "wrong": [
        "Port bentrok mencegah server start.",
        "",
        "Tag HTML tidak memicu 405.",
        "sqlite3 tidak berhubungan dengan status HTTP 405."
      ]
    }
  ],
  "cases": [
    {
      "id": "klinik",
      "num": 1,
      "badge": "KASUS #01 • FOLDER 01 (PRIORITAS)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/01 Klinik Kesehatan Mental Kampus",
      "title": "Klinik Kesehatan Mental Kampus",
      "source": "REMED UCP2 & KLINIK",
      "color": "#dc2626",
      "targetMin": 45,
      "story": "Sebuah klinik kesehatan kampus sedang mengembangkan sistem web sederhana untuk membantu konselor mencatat kondisi kesehatan mental mahasiswa bimbingannya. Kamu diminta merancang aplikasi web berbasis Python Flask yang terhubung dengan database SQLite dan antarmuka HTML/CSS, yang mampu menerima identitas mahasiswa serta indikator keseharian, menganalisis tingkat risiko dengan aturan bertingkat, menyimpan hasil analisis ke basis data, serta menyajikannya dalam bentuk tabel web yang dapat dikelola oleh konselor.",
      "schema": "CREATE TABLE IF NOT EXISTS konseling (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama TEXT NOT NULL,\n    nim TEXT NOT NULL,\n    semester INTEGER NOT NULL,\n    jam_tidur REAL NOT NULL,\n    tingkat_stres INTEGER NOT NULL,\n    kecemasan TEXT NOT NULL,\n    hasil TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama Mahasiswa (input text)",
        "2) NIM (input text)",
        "3) Semester (input angka, batas kuliah wajar 1 - 14)",
        "4) Jam Tidur per hari (input angka desimal/bulat 1 - 24)",
        "5) Tingkat Stres skala 1 - 10 (input number)",
        "6) Status Kecemasan (dropdown <select>: 'Rendah', 'Sedang', 'Tinggi') 7) Halaman tambah (/add) untuk memproses analisis + simpan DB, serta halaman utama (/) untuk tabel riwayat + cari (?q=) + Edit & Hapus Rancang fungsi prediksi_risiko(jam_tidur, tingkat_stres, status_kecemasan) yang mengembalikan 2 nilai sekaligus berupa (teks_hasil, kode_warna) dengan aturan bertingkat:",
        "**Aturan:** 1. Jika tingkat_stres >= 8 -> ('Risiko Tinggi', '#DC2626')  [Merah]",
        "**Aturan:** 2. Jika 5 <= tingkat_stres <= 7 -> ('Risiko Sedang', '#FACC15')  [Kuning]",
        "**Aturan:** 3. Jika tingkat_stres < 5 -> ('Risiko Rendah', '#16A34A')  [Hijau]",
        "- Nama tidak boleh kosong dan tidak boleh mengandung angka.",
        "- NIM tidak boleh kosong, wajib angka 5 - 15 digit.",
        "- Semester wajib bilangan bulat antara 1 - 14.",
        "- Jam tidur wajib berupa angka (dukung titik/koma) antara 1 - 24.",
        "- Tingkat stres wajib bilangan bulat antara 1 - 10 (tolak desimal/huruf).",
        "- Status kecemasan wajib dipilih dari dropdown.",
        "- Jika ada input tidak valid, HENTIKAN penyimpanan ke SQLite & tampilkan pesan error di halaman form.",
        "- Halaman utama ('/') menampilkan seluruh data dalam tabel HTML + badge berwarna sesuai kode_warna.",
        "- Tambahkan pencarian nama/NIM (?q=...), halaman Edit (/edit/<int:id>) yang menghitung ulang prediksi, dan Hapus (/delete/<int:id>)."
      ],
      "steps": [
        "Tahap 1 — Buka folder `01 Klinik Kesehatan Mental Kampus`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `konseling`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def prediksi_risiko(jam_tidur, tingkat_stres, kecemasan):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"klinik_kampus.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS konseling (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            nama TEXT NOT NULL,\n            nim TEXT NOT NULL,\n            semester INTEGER NOT NULL,\n            jam_tidur REAL NOT NULL,\n            tingkat_stres INTEGER NOT NULL,\n            kecemasan TEXT NOT NULL,\n            hasil TEXT NOT NULL,\n            warna TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef prediksi_risiko(jam_tidur, tingkat_stres, kecemasan):\n    if tingkat_stres >= 8:\n        return \"Risiko Tinggi\", \"#DC2626\"\n    elif 5 <= tingkat_stres <= 7:\n        return \"Risiko Sedang\", \"#FACC15\"\n    else:\n        return \"Risiko Rendah\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        nama = request.form.get(\"nama\", \"\").strip()\n        nim = request.form.get(\"nim\", \"\").strip()\n        sem_s = request.form.get(\"semester\", \"\").strip()\n        tidur_s = request.form.get(\"jam_tidur\", \"\").strip().replace(\",\", \".\")\n        stres_s = request.form.get(\"tingkat_stres\", \"\").strip()\n        kecemasan = request.form.get(\"kecemasan\", \"\").strip()\n\n        if not nama or any(c.isdigit() for c in nama):\n            return None, \"Nama tidak boleh kosong atau berisi angka!\"\n        if not nim.isdigit() or not (5 <= len(nim) <= 15):\n            return None, \"NIM wajib berupa angka 5 - 15 digit!\"\n        try:\n            semester = int(sem_s)\n            if not (1 <= semester <= 14):\n                return None, \"Semester harus bilangan bulat 1 - 14!\"\n        except ValueError:\n            return None, \"Semester harus bilangan bulat 1 - 14!\"\n        try:\n            jam_tidur = float(tidur_s)\n            if not (1 <= jam_tidur <= 24):\n                return None, \"Jam tidur harus angka 1 - 24!\"\n        except ValueError:\n            return None, \"Jam tidur harus angka 1 - 24!\"\n        try:\n            tingkat_stres = int(stres_s)\n            if not (1 <= tingkat_stres <= 10):\n                return None, \"Tingkat stres harus bilangan bulat 1 - 10!\"\n        except ValueError:\n            return None, \"Tingkat stres harus bilangan bulat 1 - 10!\"\n        if kecemasan not in (\"Rendah\", \"Sedang\", \"Tinggi\"):\n            return None, \"Status kecemasan wajib dipilih!\"\n\n        hasil, warna = prediksi_risiko(jam_tidur, tingkat_stres, kecemasan)\n        return (nama, nim, semester, jam_tidur, tingkat_stres, kecemasan, hasil, warna), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM konseling WHERE nama LIKE ? OR nim LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM konseling ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM konseling WHERE hasil = 'Risiko Tinggi'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO konseling (nama, nim, semester, jam_tidur, tingkat_stres, kecemasan, hasil, warna) VALUES (?, ?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM konseling WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE konseling SET nama = ?, nim = ?, semester = ?, jam_tidur = ?, tingkat_stres = ?, kecemasan = ?, hasil = ?, warna = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM konseling WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.nama }}</td><td>{{ r.nim }}</td><td>{{ r.semester }}</td><td>{{ r.jam_tidur }}</td><td>{{ r.tingkat_stres }}</td><td>{{ r.kecemasan }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.hasil }}</span></td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"9\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Nama Mahasiswa:</label>\n        <input type=\"text\" name=\"nama\" value=\"{{ form.get('nama', '') }}\" placeholder=\"Contoh: Budi Santoso\" required>\n        <label>NIM:</label>\n        <input type=\"text\" name=\"nim\" value=\"{{ form.get('nim', '') }}\" placeholder=\"5-15 digit angka\" required>\n        <label>Semester (1-14):</label>\n        <input type=\"number\" name=\"semester\" value=\"{{ form.get('semester', '') }}\" min=\"1\" max=\"14\" required>\n        <label>Jam Tidur / Hari (1-24):</label>\n        <input type=\"text\" name=\"jam_tidur\" value=\"{{ form.get('jam_tidur', '') }}\" placeholder=\"Contoh: 6.5\" required>\n        <label>Tingkat Stres (1-10):</label>\n        <input type=\"number\" name=\"tingkat_stres\" value=\"{{ form.get('tingkat_stres', '') }}\" min=\"1\" max=\"10\" required>\n        <label>Status Kecemasan:</label>\n        <select name=\"kecemasan\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Rendah\" {% if (form.get(\"kecemasan\")) == 'Rendah' %}selected{% endif %}>Rendah</option>\n            <option value=\"Sedang\" {% if (form.get(\"kecemasan\")) == 'Sedang' %}selected{% endif %}>Sedang</option>\n            <option value=\"Tinggi\" {% if (form.get(\"kecemasan\")) == 'Tinggi' %}selected{% endif %}>Tinggi</option>\n        </select>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"kecemasan\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Rendah\" {% if (row.kecemasan) == 'Rendah' %}selected{% endif %}>Rendah</option>\n            <option value=\"Sedang\" {% if (row.kecemasan) == 'Sedang' %}selected{% endif %}>Sedang</option>\n            <option value=\"Tinggi\" {% if (row.kecemasan) == 'Tinggi' %}selected{% endif %}>Tinggi</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 1 • Tabel SQLite",
          "q": "Perhatikan sorotan kode `init_db()` di atas (baris 43-64). Kenapa kita wajib menulis `CREATE TABLE IF NOT EXISTS` dan bukan `CREATE TABLE` saja?",
          "opts": [
            "Agar tidak error `table already exists` saat app.py di-run ke-2 kalinya",
            "Agar data lama otomatis terhapus saat restart",
            "Supaya SQLite tidak butuh commit()",
            "Karena Flask mewajibkan 7 kolom saja"
          ],
          "ans": 0,
          "right": "`IF NOT EXISTS` aman: bikin tabel di run ke-1, dan dilewati aman di run ke-2 tanpa menghapus data lama.",
          "wrong": [
            "",
            "Justru menjaga isi tabel tetap utuh.",
            "Ubah struktur/isi tetap butuh commit().",
            "Jumlah kolom bebas."
          ],
          "img": "assets/mp/crop_sqlite_initdb.png"
        },
        {
          "stage": "Tahap 2 • Aturan Bertingkat",
          "q": "Jika mahasiswa input `jam_tidur = 4`, `tingkat_stres = 7`, `kecemasan = 'Tinggi'`, nilai kembalian fungsi `prediksi_risiko` di atas adalah...",
          "opts": [
            "('Risiko Tinggi', '#DC2626')",
            "('Risiko Sedang', '#FACC15')",
            "('Risiko Rendah', '#16A34A')",
            "Error karena jam_tidur & kecemasan belum dipakai di if"
          ],
          "ans": 1,
          "right": "Karena `tingkat_stres = 7` masuk cabang `elif 5 <= tingkat_stres <= 7:`, langsung return `('Risiko Sedang', '#FACC15')`.",
          "wrong": [
            ">= 8 baru Risiko Tinggi.",
            "",
            "< 5 baru Risiko Rendah.",
            "Parameter fungsi tetap sah diterima meski belum dipakai di if."
          ],
          "code": {
            "file": "app.py",
            "start": 35,
            "hl": [
              3
            ],
            "lines": [
              "def prediksi_risiko(jam_tidur, tingkat_stres, kecemasan):",
              "    if tingkat_stres >= 8:",
              "        return \"Risiko Tinggi\", \"#DC2626\"",
              "    elif 5 <= tingkat_stres <= 7:",
              "        return \"Risiko Sedang\", \"#FACC15\"",
              "    else:",
              "        return \"Risiko Rendah\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi Nama",
          "q": "Apa fungsi `any(c.isdigit() for c in nama)` pada kode validasi `proses_input` di atas?",
          "opts": [
            "Mengecek apakah ada minimal 1 angka di dalam teks nama supaya nama 'Budi123' ditolak",
            "Menghapus semua huruf kapital",
            "Mengubah nama menjadi angka NIM",
            "Menghitung panjang huruf nama"
          ],
          "ans": 0,
          "right": "`c.isdigit()` bernilai True jika ada karakter angka; `any(...)` menghentikan penyimpanan nama yang mengandung angka.",
          "wrong": [
            "",
            "Tidak mengubah kapitalisasi.",
            "NIM divalidasi terpisah.",
            "Panjang teks itu len(nama)."
          ],
          "code": {
            "file": "app.py",
            "start": 51,
            "hl": [
              1,
              2
            ],
            "lines": [
              "if not nama or any(c.isdigit() for c in nama):",
              "    return None, \"Nama tidak boleh kosong atau berisi angka!\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Batas Semester & Tidur",
          "q": "Jika mahasiswa menginput `semester = '20'` atau `jam_tidur = '25'`, baris mana yang menggagalkan penyimpanan?",
          "opts": [
            "Cek rentang `if not (1 <= semester <= 14)` dan `if not (1 <= jam_tidur <= 24)`",
            "Blok except ValueError karena 20 bukan angka",
            "SQLite menolak angka > 15",
            "Tombol Submit di HTML error"
          ],
          "ans": 0,
          "right": "Angka `20` berhasil jadi int, tapi gagal lolos pengecekan rentang `1 <= semester <= 14` sehingga fungsi return pesan error sebelum INSERT.",
          "wrong": [
            "",
            "20 valid dikonversi int(), yang menolak adalah syarat rentang if.",
            "SQLite bisa menyimpan angka jauh lebih besar.",
            "Validasi Python-lah yang menjaga di server."
          ],
          "code": {
            "file": "app.py",
            "start": 55,
            "hl": [
              3,
              4
            ],
            "lines": [
              "try:",
              "    semester = int(sem_s)",
              "    if not (1 <= semester <= 14):",
              "        return None, \"Semester harus bilangan bulat 1 - 14!\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Koma Desimal & Stres Bulat",
          "q": "Mahasiswa mengetik `jam_tidur = '6,5'` (pakai koma) dan `tingkat_stres = '5.5'` (pakai titik). Apa yang terjadi di `proses_input()`?",
          "opts": [
            "Keduanya disimpan ke DB sebagai 6.5 dan 5.5",
            "jam_tidur valid jadi 6.5 (berkat .replace(',', '.')), tapi tingkat_stres ditolak ValueError karena int('5.5') gagal!",
            "jam_tidur ditolak, tingkat_stres lolos",
            "Server crash 500 Internal Server Error"
          ],
          "ans": 1,
          "right": "`float('6.5')` sukses karena ada `.replace(',', '.')`. Tapi `int('5.5')` melempar `ValueError` yang ditangkap `except` karena stres wajib bilangan bulat.",
          "wrong": [
            "int() tidak mau menerima titik desimal.",
            "",
            "Kebalik antara float dan int.",
            "Aman karena ada try-except."
          ],
          "code": {
            "file": "app.py",
            "start": 48,
            "hl": [
              1,
              4
            ],
            "lines": [
              "tidur_s = request.form.get(\"jam_tidur\", \"\").strip().replace(\",\", \".\")",
              "jam_tidur = float(tidur_s)",
              "stres_s = request.form.get(\"tingkat_stres\", \"\").strip()",
              "tingkat_stres = int(stres_s)"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Dropdown Wajib Dipilih",
          "q": "Mengapa opsi pertama `-- Pilih --` di `add.html` diberi `value=\"\"` (string kosong)?",
          "opts": [
            "Agar saat user lupa memilih, atribut HTML `required` langsung menahan dan Python menolak karena `'' not in ('Rendah', 'Sedang', 'Tinggi')`",
            "Supaya tersimpan kata '-- Pilih --' di database",
            "Agar teks menjadi miring",
            "Untuk mengisi NIM otomatis"
          ],
          "ans": 0,
          "right": "Jika `value=\"\"` dihilangkan, browser mengirim teks `'-- Pilih --'` ke server dan dianggap berisi teks.",
          "wrong": [
            "",
            "Justru supaya '-- Pilih --' tidak pernah masuk DB.",
            "Tidak mengatur CSS.",
            "Tidak ada hubungannya dengan NIM."
          ],
          "code": {
            "file": "templates/add.html",
            "start": 19,
            "hl": [
              2
            ],
            "lines": [
              "<select name=\"kecemasan\" required>",
              "    <option value=\"\">-- Pilih --</option>",
              "    <option value=\"Rendah\">Rendah</option>"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Pencarian LIKE",
          "q": "Apa fungsi tanda persen `%` pada `f'%{q}%'` di query pencarian `index()`?",
          "opts": [
            "Mencocokkan kata di posisi mana saja (awal, tengah, maupun akhir nama/NIM)",
            "Mencari hanya nama yang sama persis 100%",
            "Membagi hasil query menjadi persenan",
            "Menghapus baris yang cocok"
          ],
          "ans": 0,
          "right": "Wildcard `%` di SQL `LIKE` berarti cocok dengan huruf apa saja sebelum/sesudah `q`.",
          "wrong": [
            "",
            "Sama persis 100% memakai `=` tanpa `%`.",
            "Bukan operasi matematika.",
            "SELECT hanya membaca data."
          ],
          "code": {
            "file": "app.py",
            "start": 88,
            "hl": [
              2
            ],
            "lines": [
              "if q:",
              "    rows = conn.execute(\"SELECT * FROM konseling WHERE nama LIKE ? OR nim LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Mengapa Pakai proses_input()",
          "q": "Di `app.py` folder 01, validasi dan hitung prediksi dikumpulkan di fungsi `proses_input()`. Apa untungnya buat route `/add` dan `/edit/<id>`?",
          "opts": [
            "Cukup tulis aturan validasi 1 kali, bisa dipakai bersama saat Tambah (/add) dan saat Edit (/edit/<id>)!",
            "Supaya tabel konseling terhapus saat Edit",
            "Agar database tidak perlu `conn.commit()`",
            "Supaya browser tidak perlu reload"
          ],
          "ans": 0,
          "right": "DRY (Don't Repeat Yourself): baik `/add` maupun `/edit` otomatis memvalidasi ketat DAN menghitung ulang `hasil, warna` secara konsisten.",
          "wrong": [
            "",
            "Edit memakai UPDATE.",
            "Tetap wajib commit().",
            "Tetap memakai redirect PRG."
          ],
          "code": {
            "file": "app.py",
            "start": 50,
            "hl": [
              1,
              5
            ],
            "lines": [
              "def proses_input(existing=None):",
              "    ...",
              "    hasil, warna = prediksi_risiko(jam_tidur, tingkat_stres, kecemasan)",
              "    return (nama, nim, semester, jam_tidur, tingkat_stres, kecemasan, hasil, warna), None"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Kontras Warna Kuning",
          "q": "Lihat kode Jinja2 + CSS pada `templates/index.html` & `style.css` di atas. Mengapa badge warna `#FACC15` (`.badge-yellow`) memakai `color: #000`?",
          "opts": [
            "Agar tulisan di atas background kuning tetap tajam hitam (#000), sekaligus memindahkan CSS ke class `.badge-*` biar HTML bebas garis merah VS Code!",
            "Supaya baris kuning disembunyikan",
            "Agar warna kuning berubah jadi merah",
            "Karena browser melarang teks putih"
          ],
          "ans": 0,
          "right": "Teks putih di atas background kuning terang nyaris tak terlihat; class `.badge-yellow` di `style.css` memberi background `#FACC15` + teks `#000` tanpa menaruh Jinja `{{ }}` di atribut `style=`.",
          "wrong": [
            "",
            "Tetap tampil penuh.",
            "Background tetap #FACC15.",
            "Merah (`.badge-red`) & hijau (`.badge-green`) justru memakai teks putih (`#fff`)."
          ],
          "code": {
            "file": "templates/index.html",
            "start": 27,
            "hl": [
              1
            ],
            "lines": [
              "<td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.hasil }}</span></td>"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Guard ID Tidak Ditemukan",
          "q": "Apa yang terjadi saat user mengetik `/edit/999` (ID yang tidak ada di `klinik_kampus.db`)?",
          "opts": [
            "`row` bernilai None, blok `if not row:` langsung menutup koneksi dan mengembalikan `'Data tidak ditemukan', 404` tanpa crash",
            "Server error 500 AttributeError",
            "Otomatis membuat data baru ID 999",
            "Menghapus baris ID 1"
          ],
          "ans": 0,
          "right": "Pengecekan `if not row:` menyelamatkan `edit.html` dari `UndefinedError` saat mencoba mengakses `{{ row.nama }}`.",
          "wrong": [
            "",
            "Justru mencegah error 500.",
            "Tidak memanggil INSERT.",
            "Tidak memanggil DELETE."
          ],
          "code": {
            "file": "app.py",
            "start": 112,
            "hl": [
              2,
              3,
              4
            ],
            "lines": [
              "row = conn.execute(\"SELECT * FROM konseling WHERE id = ?\", (id,)).fetchone()",
              "if not row:",
              "    conn.close()",
              "    return \"Data tidak ditemukan\", 404"
            ]
          }
        }
      ]
    },
    {
      "id": "suhu",
      "num": 2,
      "badge": "KASUS #02 • FOLDER 02 (FILTER LOKASI)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/02 Monitoring Suhu Ruangan Raspberry Pi",
      "title": "Monitoring Suhu & Kelembapan Ruangan",
      "source": "IoT Raspberry Pi & Sensor",
      "color": "#0284c7",
      "targetMin": 35,
      "story": "Tim laboratorium IoT kampus memanfaatkan Raspberry Pi untuk mencatat kondisi suhu dan kelembapan di beberapa ruangan penting. Kamu diminta membangun aplikasi web Python Flask + SQLite yang memungkinkan petugas mencatat log pembacaan sensor, mengevaluasi status keamanan ruangan memakai fungsi analisis bertingkat, menyimpan log ke SQLite, serta memantau dan mengelola riwayat pembacaan lewat tabel web.",
      "schema": "CREATE TABLE IF NOT EXISTS sensor_log (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    petugas TEXT NOT NULL,\n    lokasi TEXT NOT NULL,\n    suhu REAL NOT NULL,\n    kelembapan INTEGER NOT NULL,\n    catatan TEXT NOT NULL,\n    status TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama Petugas (input text)",
        "2) Lokasi Ruangan (dropdown <select>: 'Ruang Server', 'Lab Komputer', 'Ruang Kelas', 'Gudang Alat')",
        "3) Suhu Ruangan dalam Celcius (input angka desimal 10.0 - 60.0)",
        "4) Kelembapan Udara dalam % (input bilangan bulat 10 - 100)",
        "5) Catatan Sensor (input text opsional, default '-') Rancang fungsi evaluasi_ruangan(suhu, kelembapan, lokasi) yang mengembalikan 2 nilai sekaligus (status_kondisi, kode_warna) dengan aturan bertingkat:",
        "**Aturan:** 1. Jika suhu >= 35.0 atau kelembapan >= 85 -> ('Bahaya Overheat', '#DC2626')  [Merah]",
        "**Aturan:** 2. Jika suhu >= 28.0 atau kelembapan >= 70 -> ('Waspada Hangat', '#FACC15')   [Kuning]",
        "**Aturan:** 3. Selain kondisi di atas -> ('Normal Aman', '#16A34A')                         [Hijau]",
        "- Nama petugas tidak boleh kosong.",
        "- Lokasi ruangan wajib dipilih dari dropdown yang tersedia.",
        "- Suhu wajib angka (float, dukung koma/titik) pada rentang 10.0 - 60.0.",
        "- Kelembapan wajib bilangan bulat antara 10 - 100.",
        "- Jika input tidak valid, hentikan proses INSERT/UPDATE dan tampilkan pesan error yang jelas.",
        "- Tampilkan tabel riwayat sensor pada '/' dengan badge warna status dan ringkasan jumlah kondisi Bahaya.",
        "- Sediakan filter berdasarkan Lokasi Ruangan, Edit (/edit/<int:id>), dan Hapus (/delete/<int:id>)."
      ],
      "steps": [
        "Tahap 1 — Buka folder `02 Monitoring Suhu Ruangan Raspberry Pi`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `sensor_log`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def evaluasi_ruangan(suhu, kelembapan, lokasi):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=` + Filter `?filter=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"monitoring_ruangan.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS sensor_log (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            petugas TEXT NOT NULL,\n            lokasi TEXT NOT NULL,\n            suhu REAL NOT NULL,\n            kelembapan INTEGER NOT NULL,\n            catatan TEXT NOT NULL,\n            status TEXT NOT NULL,\n            warna TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef evaluasi_ruangan(suhu, kelembapan, lokasi):\n    if suhu >= 35.0 or kelembapan >= 85:\n        return \"Bahaya Overheat\", \"#DC2626\"\n    elif suhu >= 28.0 or kelembapan >= 70:\n        return \"Waspada Hangat\", \"#FACC15\"\n    else:\n        return \"Normal Aman\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        petugas = request.form.get(\"petugas\", \"\").strip()\n        lokasi = request.form.get(\"lokasi\", \"\").strip()\n        suhu_s = request.form.get(\"suhu\", \"\").strip().replace(\",\", \".\")\n        lembap_s = request.form.get(\"kelembapan\", \"\").strip()\n        catatan = request.form.get(\"catatan\", \"\").strip() or \"-\"\n\n        if not petugas:\n            return None, \"Nama petugas tidak boleh kosong!\"\n        if lokasi not in (\"Ruang Server\", \"Lab Komputer\", \"Ruang Kelas\", \"Gudang Alat\"):\n            return None, \"Lokasi ruangan wajib dipilih!\"\n        try:\n            suhu = float(suhu_s)\n            if not (10.0 <= suhu <= 60.0):\n                return None, \"Suhu harus angka 10.0 - 60.0 °C!\"\n        except ValueError:\n            return None, \"Suhu harus berupa angka 10.0 - 60.0!\"\n        try:\n            kelembapan = int(lembap_s)\n            if not (10 <= kelembapan <= 100):\n                return None, \"Kelembapan harus bilangan bulat 10 - 100%!\"\n        except ValueError:\n            return None, \"Kelembapan harus bilangan bulat 10 - 100%!\"\n\n        status, warna = evaluasi_ruangan(suhu, kelembapan, lokasi)\n        return (petugas, lokasi, suhu, kelembapan, catatan, status, warna), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    flt = request.args.get(\"filter\", \"\").strip()\n    if flt in ('Ruang Server', 'Lab Komputer', 'Ruang Kelas', 'Gudang Alat'):\n        rows = conn.execute(\"SELECT * FROM sensor_log WHERE lokasi = ? ORDER BY id DESC\", (flt,)).fetchall()\n    elif q:\n        rows = conn.execute(\"SELECT * FROM sensor_log WHERE petugas LIKE ? OR lokasi LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM sensor_log ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM sensor_log WHERE status = 'Bahaya Overheat'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan, flt=flt)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO sensor_log (petugas, lokasi, suhu, kelembapan, catatan, status, warna) VALUES (?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM sensor_log WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE sensor_log SET petugas = ?, lokasi = ?, suhu = ?, kelembapan = ?, catatan = ?, status = ?, warna = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM sensor_log WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.petugas }}</td><td>{{ r.lokasi }}</td><td>{{ r.suhu }}</td><td>{{ r.kelembapan }}</td><td>{{ r.catatan }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.status }}</span></td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"8\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Nama Petugas:</label>\n        <input type=\"text\" name=\"petugas\" value=\"{{ form.get('petugas', '') }}\" placeholder=\"Nama petugas\" required>\n        <label>Lokasi Ruangan:</label>\n        <select name=\"lokasi\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Ruang Server\" {% if (form.get(\"lokasi\")) == 'Ruang Server' %}selected{% endif %}>Ruang Server</option>\n            <option value=\"Lab Komputer\" {% if (form.get(\"lokasi\")) == 'Lab Komputer' %}selected{% endif %}>Lab Komputer</option>\n            <option value=\"Ruang Kelas\" {% if (form.get(\"lokasi\")) == 'Ruang Kelas' %}selected{% endif %}>Ruang Kelas</option>\n            <option value=\"Gudang Alat\" {% if (form.get(\"lokasi\")) == 'Gudang Alat' %}selected{% endif %}>Gudang Alat</option>\n        </select>\n        <label>Suhu (°C, 10-60):</label>\n        <input type=\"text\" name=\"suhu\" value=\"{{ form.get('suhu', '') }}\" placeholder=\"Contoh: 31.5\" required>\n        <label>Kelembapan (%, 10-100):</label>\n        <input type=\"number\" name=\"kelembapan\" value=\"{{ form.get('kelembapan', '') }}\" min=\"10\" max=\"100\" required>\n        <label>Catatan Sensor:</label>\n        <input type=\"text\" name=\"catatan\" value=\"{{ form.get('catatan', '') }}\" placeholder=\"Opsional (isi '-' jika kosong)\">\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"lokasi\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Ruang Server\" {% if (row.lokasi) == 'Ruang Server' %}selected{% endif %}>Ruang Server</option>\n            <option value=\"Lab Komputer\" {% if (row.lokasi) == 'Lab Komputer' %}selected{% endif %}>Lab Komputer</option>\n            <option value=\"Ruang Kelas\" {% if (row.lokasi) == 'Ruang Kelas' %}selected{% endif %}>Ruang Kelas</option>\n            <option value=\"Gudang Alat\" {% if (row.lokasi) == 'Gudang Alat' %}selected{% endif %}>Gudang Alat</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 1 • Tipe Kolom Sensor",
          "q": "Pada tabel `sensor_log`, mengapa kolom `suhu` bertipe `REAL NOT NULL` sedangkan `kelembapan` memakai `INTEGER NOT NULL`?",
          "opts": [
            "Suhu sensor Raspberry Pi bisa angka desimal (misal 31.5°C), sedangkan kelembapan (%) bilangan bulat 0-100",
            "Karena SQLite hanya mengizinkan 1 kolom INTEGER per tabel",
            "Agar suhu disimpan sebagai kata 'panas'",
            "Supaya `suhu` otomatis dijumlahkan"
          ],
          "ans": 0,
          "right": "`REAL` di SQLite menyimpan pecahan desimal (`float`), sedangkan `INTEGER` menyimpan angka bulat.",
          "wrong": [
            "",
            "Satu tabel bebas punya banyak kolom INTEGER.",
            "Teks memakai TEXT.",
            "SUM dihitung lewat query SQL."
          ],
          "code": {
            "file": "app.py",
            "start": 14,
            "hl": [
              4,
              5
            ],
            "lines": [
              "CREATE TABLE IF NOT EXISTS sensor_log (",
              "    id INTEGER PRIMARY KEY AUTOINCREMENT,",
              "    petugas TEXT NOT NULL, lokasi TEXT NOT NULL,",
              "    suhu REAL NOT NULL, kelembapan INTEGER NOT NULL, ... )"
            ]
          }
        },
        {
          "stage": "Tahap 2 • Evaluasi Operator OR",
          "q": "Berdasarkan fungsi `evaluasi_ruangan` di atas, jika `suhu = 26.5` (aman) tetapi `kelembapan = 88`, status apa yang dikembalikan?",
          "opts": [
            "'Bahaya Overheat', '#DC2626'",
            "'Waspada Hangat', '#FACC15'",
            "'Normal Aman', '#16A34A'",
            "None"
          ],
          "ans": 0,
          "right": "Operator `or` bernilai True jika SALAH SATU syarat tercapai: `kelembapan >= 85` langsung memicu `'Bahaya Overheat'`!",
          "wrong": [
            "",
            "88 juga >= 85 sehingga cabang 1 menang duluan.",
            "Kelembapan 88% terlalu lembap.",
            "Selalu return 2 nilai."
          ],
          "code": {
            "file": "app.py",
            "start": 28,
            "hl": [
              2
            ],
            "lines": [
              "def evaluasi_ruangan(suhu, kelembapan, lokasi):",
              "    if suhu >= 35.0 or kelembapan >= 85: return \"Bahaya Overheat\", \"#DC2626\"",
              "    elif suhu >= 28.0 or kelembapan >= 70: return \"Waspada Hangat\", \"#FACC15\"",
              "    return \"Normal Aman\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Rentang Suhu Fisik",
          "q": "Pada validasi suhu `-10 <= suhu <= 100`, kalau ada petugas salah ketik suhu `250`, apa reaksinya?",
          "opts": [
            "Ditolak di `proses_input()`, muncul kotak error merah di form & data TIDAK masuk ke `monitoring_ruangan.db`",
            "Disimpan dengan status 'Bahaya Overheat'",
            "Server berhenti berjalan",
            "Otomatis diubah jadi 100"
          ],
          "ans": 0,
          "right": "Validasi batas masuk akal (`-10 <= suhu <= 100`) menghentikan input salah ketik sebelum sampai ke perintah `INSERT`.",
          "wrong": [
            "",
            "Berhenti sebelum memanggil fungsi status maupun INSERT.",
            "Tidak menghentikan server.",
            "User diminta perbaiki sendiri di form."
          ],
          "code": {
            "file": "app.py",
            "start": 46,
            "hl": [
              2,
              3
            ],
            "lines": [
              "suhu = float(suhu_s)",
              "if not (-10 <= suhu <= 100):",
              "    return None, \"Suhu harus antara -10 sampai 100 C!\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Field Catatan Opsional",
          "q": "Perhatikan kolom `catatan` pada `add.html` (tanpa atribut `required`) dan di `proses_input`: `catatan = request.form.get('catatan', '').strip() or '-'`. Apa tujuannya?",
          "opts": [
            "Jika petugas mengosongkan kolom catatan, Python otomatis mengisi tanda `'-'` supaya tidak melanggar `NOT NULL` di SQLite",
            "Menolak form kalau catatan kosong",
            "Menghapus kolom catatan dari database",
            "Mengisi catatan dengan nama lokasi"
          ],
          "ans": 0,
          "right": "Ekspresi `'' or '-'` menjadi trik cepat Python memberi nilai default `'-'` untuk input opsional yang dibiarkan kosong.",
          "wrong": [
            "",
            "Catatan memang dibuat opsional.",
            "Kolom tetap ada di DB.",
            "Diisi `'-'`, bukan lokasi."
          ],
          "code": {
            "file": "app.py",
            "start": 42,
            "hl": [
              1
            ],
            "lines": [
              "catatan = request.form.get(\"catatan\", \"\").strip() or \"-\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Filter Lokasi Dropdown",
          "q": "Saat user menekan tombol filter `'Ruang Server'` di halaman `/`, SQL query mana yang dijalankan `index()`?",
          "opts": [
            "SELECT * FROM sensor_log WHERE lokasi = ? ORDER BY id DESC (dengan parameter 'Ruang Server')",
            "SELECT * FROM sensor_log WHERE petugas LIKE ?",
            "DELETE FROM sensor_log WHERE lokasi = 'Ruang Server'",
            "SELECT COUNT(*) FROM sensor_log"
          ],
          "ans": 0,
          "right": "Parameter URL `/?filter=Ruang+Server` dibaca `request.args.get('filter')`, cocok dengan whitelist lokasi, lalu memfilter `WHERE lokasi = ?`.",
          "wrong": [
            "",
            "Itu query untuk bar pencarian `?q=`.",
            "Filter cuma membaca (SELECT).",
            "COUNT(*) hanya untuk ringkasan total merah."
          ],
          "code": {
            "file": "app.py",
            "start": 65,
            "hl": [
              2,
              3
            ],
            "lines": [
              "flt = request.args.get(\"filter\", \"\").strip()",
              "if flt in ('Ruang Server', 'Lab Komputer', 'Ruang Kelas', 'Gudang Alat'):",
              "    rows = conn.execute(\"SELECT * FROM sensor_log WHERE lokasi = ? ORDER BY id DESC\", (flt,)).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Ringkasan Bahaya",
          "q": "Baris `ringkasan = conn.execute(\"SELECT COUNT(*) FROM sensor_log WHERE status = 'Bahaya Overheat'\").fetchone()[0]` menghasilkan...",
          "opts": [
            "Angka bulat jumlah ruangan yang saat ini berstatus 'Bahaya Overheat'",
            "List seluruh baris log dari semua lokasi",
            "Rata-rata suhu ruangan",
            "Nama petugas terakhir"
          ],
          "ans": 0,
          "right": "`COUNT(*) ... WHERE status = 'Bahaya Overheat'` menghitung total kejadian merah untuk banner ringkasan atas.",
          "wrong": [
            "",
            "Itu `SELECT * ... fetchall()`.",
            "Rata-rata memakai `AVG(suhu)`.",
            "Itu kolom `petugas`."
          ],
          "code": {
            "file": "app.py",
            "start": 72,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COUNT(*) FROM sensor_log WHERE status = 'Bahaya Overheat'\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Tombol Filter di HTML",
          "q": "Bagaimana Jinja2 menghasilkan URL `?filter=Lab+Komputer` pada link HTML tombol filter di `index.html`?",
          "opts": [
            "{{ url_for('index', filter='Lab Komputer') }}",
            "{{ render_template('Lab Komputer') }}",
            "{{ redirect('/filter') }}",
            "<form method='post'>"
          ],
          "ans": 0,
          "right": "Argumen ekstra `filter=...` di dalam `url_for('index', ...)` otomatis dijadikan query string URL `?filter=...` oleh Flask.",
          "wrong": [
            "",
            "render_template hanya di app.py.",
            "redirect bukan tag HTML.",
            "Tombol filter memakai tag `<a>` GET."
          ],
          "code": {
            "file": "templates/index.html",
            "start": 18,
            "hl": [
              2,
              3
            ],
            "lines": [
              "<div class='filters'>",
              "    <a href=\"{{ url_for('index') }}\" class='btn'>Semua</a>",
              "    <a href=\"{{ url_for('index', filter='Ruang Server') }}\" class='btn'>Ruang Server</a>"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Whitelist Lokasi",
          "q": "Jika dropdown `<select name='lokasi'>` ditambah opsi baru `'Ruang Rapat'` di HTML tapi LUPA ditambahkan ke tuple Python `if lokasi not in (...)`, apa yang terjadi?",
          "opts": [
            "Setiap memilih 'Ruang Rapat', aplikasi menolaknya dengan error 'Lokasi ruangan wajib dipilih!'",
            "Otomatis diterima karena HTML sudah mengizinkan",
            "Database menghapus tabel sensor_log",
            "Browser error 404"
          ],
          "ans": 0,
          "right": "Daftar opsi valid di `add.html` / `edit.html` dan tuple validasi di `app.py` harus selalu sinkron!",
          "wrong": [
            "",
            "Validasi Python selalu mengecek ulang.",
            "Tidak menghapus DB.",
            "Route `/add` tetap ada (bukan 404)."
          ],
          "code": {
            "file": "app.py",
            "start": 44,
            "hl": [
              1
            ],
            "lines": [
              "if lokasi not in (\"Ruang Server\", \"Lab Komputer\", \"Ruang Kelas\", \"Gudang Alat\"):",
              "    return None, \"Lokasi ruangan wajib dipilih!\""
            ]
          }
        },
        {
          "stage": "Tahap 5 • Urutan Cabang Evaluasi",
          "q": "Kenapa di `evaluasi_ruangan()`, pengecekan `suhu >= 35.0` harus ditulis SEBELUM `elif suhu >= 28.0:`?",
          "opts": [
            "Karena suhu 37°C juga memenuhi `>= 28.0`; kalau >= 28 di atas, status Bahaya Overheat tidak akan pernah muncul!",
            "Karena Python melarang angka kecil di atas",
            "Agar warna kuning selalu tampil",
            "Supaya suhu bisa negatif"
          ],
          "ans": 0,
          "right": "Pengecekan `if-elif` berhenti di cabang PERTAMA yang bernilai True, jadi ambang paling tinggi/kritis harus paling atas.",
          "wrong": [
            "",
            "Python bebas mengurutkan angka, tapi logikanya yang salah.",
            "Justru agar status merah tetap tertangkap.",
            "Tidak memengaruhi validasi suhu negatif."
          ],
          "code": {
            "file": "app.py",
            "start": 29,
            "hl": [
              1,
              2
            ],
            "lines": [
              "if suhu >= 35.0 or kelembapan >= 85:",
              "    return \"Bahaya Overheat\", \"#DC2626\"",
              "elif suhu >= 28.0 or kelembapan >= 70:",
              "    return \"Waspada Hangat\", \"#FACC15\""
            ]
          }
        },
        {
          "stage": "Tahap 5 • Update Data Saat Edit",
          "q": "Setelah konselor mengubah suhu log ID #1 dari `24.0` menjadi `36.5` di `/edit/1`, kenapa label warna di tabel ikut berubah jadi merah?",
          "opts": [
            "Karena `edit()` memanggil `proses_input()` yang menghitung ulang `evaluasi_ruangan(suhu, ...)` lalu mengirim `status` & `warna` baru ke query `UPDATE`",
            "Karena CSS otomatis membaca kolom suhu",
            "Karena SQLite menghitungnya otomatis di trigger",
            "Karena browser me-restart app.py"
          ],
          "ans": 0,
          "right": "Logika klasifikasi dieksekusi ulang di Python sebelum perintah `UPDATE sensor_log SET ...` dijalankan.",
          "wrong": [
            "",
            "CSS cuma mewarnai sesuai nilai `{{ r.warna }}`.",
            "Tidak ada trigger SQL.",
            "app.py tetap jalan terus."
          ],
          "code": {
            "file": "app.py",
            "start": 98,
            "hl": [
              2,
              3
            ],
            "lines": [
              "if request.method == \"POST\":",
              "    data, error = proses_input(existing=row)",
              "    conn.execute(\"UPDATE sensor_log SET ... WHERE id = ?\", (*data, id))"
            ]
          }
        }
      ]
    },
    {
      "id": "beasiswa",
      "num": 3,
      "badge": "KASUS #03 • FOLDER 03 (FILTER & MULTI-SYARAT)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/03 Seleksi Beasiswa Mahasiswa",
      "title": "Seleksi Beasiswa & Bantuan UKT",
      "source": "Bantuan Sosial / UKT",
      "color": "#6d28d9",
      "targetMin": 35,
      "story": "Bagian kemahasiswaan universitas membutuhkan aplikasi web berbasis Flask + SQLite untuk mencatat berkas pendaftar beasiswa UKT, menghitung kelayakan secara otomatis berdasarkan aturan bertingkat (IPK, penghasilan orang tua, dan tanggungan), menyimpan hasilnya ke database, serta memudahkan panitia menyaring dan mengelola daftar penerima.",
      "schema": "CREATE TABLE IF NOT EXISTS pendaftar (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama TEXT NOT NULL,\n    nim TEXT NOT NULL,\n    ipk REAL NOT NULL,\n    penghasilan INTEGER NOT NULL,\n    tanggungan INTEGER NOT NULL,\n    jalur TEXT NOT NULL,\n    hasil TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama Mahasiswa (input text)",
        "2) NIM (input text)",
        "3) IPK Terakhir (input angka desimal 0.00 - 4.00)",
        "4) Penghasilan Orang Tua per Bulan dalam Rupiah (input integer >= 0)",
        "5) Jumlah Tanggungan Keluarga (input integer 1 - 15)",
        "6) Jalur Pendaftaran (dropdown <select>: 'KIP-Kuliah', 'Prestasi', 'Bantuan UKT') Rancang fungsi cek_kelayakan(ipk, penghasilan, tanggungan) yang mengembalikan 2 nilai sekaligus (hasil_seleksi, kode_warna):",
        "**Aturan:** 1. Jika ipk >= 3.25 and penghasilan <= 3000000 and tanggungan >= 2 -> ('Prioritas Layak', '#16A34A') [Hijau]",
        "**Aturan:** 2. Jika ipk >= 2.75 and penghasilan <= 5000000 -> ('Perlu Verifikasi', '#FACC15')                  [Kuning]",
        "**Aturan:** 3. Selain itu -> ('Tidak Memenuhi', '#DC2626')                                                      [Merah]",
        "- Nama tidak kosong & tanpa angka; NIM wajib angka 5 - 15 digit.",
        "- IPK harus angka desimal 0.0 - 4.0.",
        "- Penghasilan wajib bilangan bulat >= 0 (tidak boleh negatif/huruf).",
        "- Jumlah tanggungan wajib bilangan bulat 1 - 15.",
        "- Jalur pendaftaran wajib dipilih dari dropdown; hentikan simpan jika invalid.",
        "- Halaman '/' menampilkan tabel pendaftar + filter cepat berdasarkan status ('Semua', 'Prioritas Layak', 'Perlu Verifikasi', 'Tidak Memenuhi').",
        "- Tampilkan jumlah total pendaftar yang 'Prioritas Layak', plus tombol Edit & Hapus."
      ],
      "steps": [
        "Tahap 1 — Buka folder `03 Seleksi Beasiswa Mahasiswa`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `pendaftar`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def cek_kelayakan(ipk, penghasilan, tanggungan):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=` + Filter `?filter=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"beasiswa.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS pendaftar (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            nama TEXT NOT NULL,\n            nim TEXT NOT NULL,\n            ipk REAL NOT NULL,\n            penghasilan INTEGER NOT NULL,\n            tanggungan INTEGER NOT NULL,\n            jalur TEXT NOT NULL,\n            hasil TEXT NOT NULL,\n            warna TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef cek_kelayakan(ipk, penghasilan, tanggungan):\n    if ipk >= 3.25 and penghasilan <= 3000000 and tanggungan >= 2:\n        return \"Prioritas Layak\", \"#16A34A\"\n    elif ipk >= 2.75 and penghasilan <= 5000000:\n        return \"Perlu Verifikasi\", \"#FACC15\"\n    else:\n        return \"Tidak Memenuhi\", \"#DC2626\"\n\n\ndef proses_input(existing=None):\n        nama = request.form.get(\"nama\", \"\").strip()\n        nim = request.form.get(\"nim\", \"\").strip()\n        ipk_s = request.form.get(\"ipk\", \"\").strip().replace(\",\", \".\")\n        gaji_s = request.form.get(\"penghasilan\", \"\").strip()\n        tgg_s = request.form.get(\"tanggungan\", \"\").strip()\n        jalur = request.form.get(\"jalur\", \"\").strip()\n\n        if not nama or any(c.isdigit() for c in nama):\n            return None, \"Nama tidak boleh kosong atau berisi angka!\"\n        if not nim.isdigit() or not (5 <= len(nim) <= 15):\n            return None, \"NIM wajib angka 5 - 15 digit!\"\n        try:\n            ipk = float(ipk_s)\n            if not (0.0 <= ipk <= 4.0):\n                return None, \"IPK harus antara 0.0 - 4.0!\"\n        except ValueError:\n            return None, \"IPK harus berupa angka desimal!\"\n        if not gaji_s.isdigit():\n            return None, \"Penghasilan harus bilangan bulat >= 0!\"\n        penghasilan = int(gaji_s)\n        try:\n            tanggungan = int(tgg_s)\n            if not (1 <= tanggungan <= 15):\n                return None, \"Tanggungan harus bulat 1 - 15!\"\n        except ValueError:\n            return None, \"Tanggungan harus bulat 1 - 15!\"\n        if jalur not in (\"KIP-Kuliah\", \"Prestasi\", \"Bantuan UKT\"):\n            return None, \"Jalur pendaftaran wajib dipilih!\"\n\n        hasil, warna = cek_kelayakan(ipk, penghasilan, tanggungan)\n        return (nama, nim, ipk, penghasilan, tanggungan, jalur, hasil, warna), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    flt = request.args.get(\"filter\", \"\").strip()\n    if flt in ('Prioritas Layak', 'Perlu Verifikasi', 'Tidak Memenuhi'):\n        rows = conn.execute(\"SELECT * FROM pendaftar WHERE hasil = ? ORDER BY id DESC\", (flt,)).fetchall()\n    elif q:\n        rows = conn.execute(\"SELECT * FROM pendaftar WHERE nama LIKE ? OR nim LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM pendaftar ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM pendaftar WHERE hasil = 'Prioritas Layak'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan, flt=flt)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO pendaftar (nama, nim, ipk, penghasilan, tanggungan, jalur, hasil, warna) VALUES (?, ?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM pendaftar WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE pendaftar SET nama = ?, nim = ?, ipk = ?, penghasilan = ?, tanggungan = ?, jalur = ?, hasil = ?, warna = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM pendaftar WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.nama }}</td><td>{{ r.nim }}</td><td>{{ r.ipk }}</td><td>{{ r.penghasilan }}</td><td>{{ r.tanggungan }}</td><td>{{ r.jalur }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.hasil }}</span></td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"9\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Nama Mahasiswa:</label>\n        <input type=\"text\" name=\"nama\" value=\"{{ form.get('nama', '') }}\" placeholder=\"Nama lengkap\" required>\n        <label>NIM:</label>\n        <input type=\"text\" name=\"nim\" value=\"{{ form.get('nim', '') }}\" placeholder=\"5-15 digit angka\" required>\n        <label>IPK (0.00-4.00):</label>\n        <input type=\"text\" name=\"ipk\" value=\"{{ form.get('ipk', '') }}\" placeholder=\"Contoh: 3.65\" required>\n        <label>Penghasilan Ortu (Rp):</label>\n        <input type=\"number\" name=\"penghasilan\" value=\"{{ form.get('penghasilan', '') }}\" min=\"0\" required>\n        <label>Tanggungan (1-15):</label>\n        <input type=\"number\" name=\"tanggungan\" value=\"{{ form.get('tanggungan', '') }}\" min=\"1\" max=\"15\" required>\n        <label>Jalur Beasiswa:</label>\n        <select name=\"jalur\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"KIP-Kuliah\" {% if (form.get(\"jalur\")) == 'KIP-Kuliah' %}selected{% endif %}>KIP-Kuliah</option>\n            <option value=\"Prestasi\" {% if (form.get(\"jalur\")) == 'Prestasi' %}selected{% endif %}>Prestasi</option>\n            <option value=\"Bantuan UKT\" {% if (form.get(\"jalur\")) == 'Bantuan UKT' %}selected{% endif %}>Bantuan UKT</option>\n        </select>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"jalur\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"KIP-Kuliah\" {% if (row.jalur) == 'KIP-Kuliah' %}selected{% endif %}>KIP-Kuliah</option>\n            <option value=\"Prestasi\" {% if (row.jalur) == 'Prestasi' %}selected{% endif %}>Prestasi</option>\n            <option value=\"Bantuan UKT\" {% if (row.jalur) == 'Bantuan UKT' %}selected{% endif %}>Bantuan UKT</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 2 • Evaluasi Multi-Syarat AND",
          "code": {
            "file": "app.py",
            "start": 20,
            "hl": [
              2,
              3,
              4
            ],
            "lines": [
              "def cek_kelayakan(ipk, penghasilan, tanggungan):",
              "    if ipk >= 3.25 and penghasilan <= 3000000 and tanggungan >= 2:",
              "        return 'Prioritas Layak', '#16A34A'",
              "    elif ipk >= 2.75 and penghasilan <= 5000000:",
              "        return 'Perlu Verifikasi', '#FACC15'",
              "    return 'Tidak Memenuhi', '#DC2626'"
            ]
          },
          "q": "Mahasiswa punya `ipk = 3.80`, `penghasilan = 2500000`, tetapi `tanggungan = 1`. Hasil seleksi apa yang keluar?",
          "opts": [
            "'Prioritas Layak' (#16A34A)",
            "'Perlu Verifikasi' (#FACC15)",
            "'Tidak Memenuhi' (#DC2626)",
            "Error TypeError"
          ],
          "ans": 1,
          "right": "Cabang 1 False karena tanggungan = 1 (< 2). Lalu Python mengecek elif: ipk 3.80 >= 2.75 (True) AND penghasilan 2.5jt <= 5jt (True) -> 'Perlu Verifikasi'!",
          "wrong": [
            "Syarat tanggungan >= 2 di cabang 1 gagal.",
            "",
            "Memenuhi syarat cabang 2 (elif).",
            "Semua argumen angka valid."
          ]
        },
        {
          "stage": "Tahap 2 • Uji Batas Atas IPK",
          "code": {
            "file": "app.py",
            "start": 47,
            "hl": [
              3
            ],
            "lines": [
              "try:",
              "    ipk = float(ipk_s); gaji = int(gaji_s); tgg = int(tgg_s)",
              "    assert 0.0 <= ipk <= 4.0 and gaji >= 0 and 1 <= tgg <= 15",
              "except (ValueError, AssertionError):"
            ]
          },
          "q": "Mengapa kita perlu membatasi `0.0 <= ipk <= 4.0` dan `gaji >= 0` di dalam validasi server?",
          "opts": [
            "Supaya tidak ada pendaftar memasukkan IPK tidak wajar seperti 4.9 atau penghasilan negatif -1000000",
            "Karena float di Python maksimal 4.0",
            "Karena SQLite tidak mengenal angka di atas 4",
            "Agar semua pendaftar otomatis Layak"
          ],
          "ans": 0,
          "right": "Validasi batas masuk akal menjaga agar data sampah (IPK 99 atau gaji negatif) tidak bisa diakali lewat form agar lolos kriteria.",
          "wrong": [
            "",
            "Float Python bisa jauh lebih besar.",
            "SQLite bisa menyimpan angka besar.",
            "Justru menyaring input palsu."
          ]
        },
        {
          "stage": "Tahap 3 • Filter via url_for",
          "code": {
            "file": "templates/index.html",
            "start": 1,
            "hl": [
              2
            ],
            "lines": [
              "<a href=\"{{ url_for('index') }}\" class='btn'>Semua</a>",
              "<a href=\"{{ url_for('index', filter='Prioritas Layak') }}\" class='btn ok'>Layak</a>"
            ]
          },
          "q": "Apa URL akhir yang dihasilkan oleh `url_for('index', filter='Prioritas Layak')` pada baris yang disorot?",
          "opts": [
            "/index/Prioritas Layak",
            "/?filter=Prioritas+Layak",
            "/add?filter=Layak",
            "/delete/Prioritas"
          ],
          "ans": 1,
          "right": "Argumen ekstra pada url_for('index', filter=...) yang tidak ada di path route `/` otomatis ditempel menjadi query string `/?filter=...`!",
          "wrong": [
            "Route '/' tidak memiliki placeholder <filter>.",
            "",
            "Fungsi target adalah 'index', bukan 'add'.",
            "Targetnya 'index'."
          ]
        },
        {
          "stage": "Tahap 3 • Whitelist Filter SQL",
          "code": {
            "file": "app.py",
            "start": 29,
            "hl": [
              2,
              3
            ],
            "lines": [
              "flt = request.args.get('filter', '').strip()",
              "if flt in ('Prioritas Layak', 'Perlu Verifikasi', 'Tidak Memenuhi'):",
              "    rows = conn.execute('SELECT * FROM pendaftar WHERE hasil=? ORDER BY id DESC', (flt,)).fetchall()",
              "else:",
              "    rows = conn.execute('SELECT * FROM pendaftar ORDER BY id DESC').fetchall()"
            ]
          },
          "q": "Mengapa baris `if flt in ('Prioritas Layak', ...)` mengecek daftar tuple kategori, alih-alih sekadar `if flt:`?",
          "opts": [
            "Jika user iseng mengisi URL /?filter=asal, kode masuk ke `else` menampilkan semua data alih-alih menampilkan tabel kosong",
            "Karena `if flt:` tidak diizinkan di Flask",
            "Untuk menghapus spasi dari database",
            "Agar SQLite bisa menjalankan COUNT(*)"
          ],
          "ans": 0,
          "right": "Whitelist menjaga filter tetap aman dan rapi: jika nilai URL bukan salah satu dari 3 kategori valid, dianggap tampilkan semua.",
          "wrong": [
            "",
            "`if flt:` valid, hanya saja tidak menyaring typo parameter URL.",
            "Itu tugas .strip().",
            "Tidak terkait COUNT(*)."
          ]
        },
        {
          "stage": "Tahap 3 • Hitung Statistik Jumlah Layak",
          "code": {
            "file": "app.py",
            "start": 35,
            "hl": [
              1
            ],
            "lines": [
              "jml_layak = conn.execute(\"SELECT COUNT(*) FROM pendaftar WHERE hasil='Prioritas Layak'\").fetchone()[0]"
            ]
          },
          "q": "Apa yang ditampilkan ke variabel `jml_layak` pada baris di atas?",
          "opts": [
            "Daftar list nama semua pendaftar",
            "Jumlah angka berapa banyak pendaftar di DB yang statusnya 'Prioritas Layak'",
            "Rata-rata IPK pendaftar",
            "ID pendaftar paling awal"
          ],
          "ans": 1,
          "right": "COUNT(*) menghitung total baris yang cocok dengan WHERE hasil='Prioritas Layak', lalu fetchone()[0] mengambil integer hasil hitungannya.",
          "wrong": [
            "List semua pendaftar diambil dengan SELECT * ... fetchall().",
            "",
            "Rata-rata adalah AVG(ipk).",
            "ID awal adalah MIN(id)."
          ]
        },
        {
          "stage": "Tahap 4 • Input Desimal Koma vs Titik",
          "code": {
            "file": "app.py",
            "start": 44,
            "hl": [
              1
            ],
            "lines": [
              "ipk_s = request.form.get('ipk', '').strip().replace(',', '.')",
              "ipk = float(ipk_s)"
            ]
          },
          "q": "Di Indonesia user sering mengetik IPK dengan tanda koma `'3,75'`. Apa fungsi `.replace(',', '.')` pada baris di atas?",
          "opts": [
            "Mengubah '3,75' menjadi '3.75' agar float() tidak melempar ValueError",
            "Menghapus angka di belakang koma menjadi 3",
            "Membulatkan IPK menjadi 4.0",
            "Menukar koma menjadi spasi"
          ],
          "ans": 0,
          "right": "Python float() hanya menerima titik ('.') sebagai pemisah desimal; .replace(',', '.') membuat input '3,75' tetap terbaca 3.75.",
          "wrong": [
            "",
            "Tidak menghapus angka desimal.",
            "Tidak membulatkan.",
            "Diganti dengan titik '.'."
          ]
        },
        {
          "stage": "Tahap 4 • Urutan Cabang Seleksi",
          "code": {
            "file": "app.py",
            "start": 20,
            "hl": [
              1,
              3
            ],
            "lines": [
              "def cek_kelayakan(ipk, penghasilan, tanggungan):",
              "    if ipk >= 3.25 and penghasilan <= 3000000 and tanggungan >= 2:",
              "        return 'Prioritas Layak', '#16A34A'",
              "    elif ipk >= 2.75 and penghasilan <= 5000000:",
              "        return 'Perlu Verifikasi', '#FACC15'"
            ]
          },
          "q": "Apa yang terjadi jika cabang `elif ipk >= 2.75 and penghasilan <= 5000000:` dipindah ke PALING ATAS sebagai `if` pertama?",
          "opts": [
            "Tidak ada perubahan apa pun",
            "Pendaftar IPK 3.90 & gaji 1 juta ikut masuk syarat >= 2.75 di atas sehingga TIDAK PERNAH mendapat status 'Prioritas Layak'!",
            "Semua pendaftar gagal validasi",
            "Python memunculkan IndentationError"
          ],
          "ans": 1,
          "right": "Karena kondisi yang lebih longgar (IPK >= 2.75) juga dipenuhi oleh pendaftar ber-IPK 3.90, kondisi paling ketat wajib selalu dicek paling atas!",
          "wrong": [
            "Urutan sangat menentukan hasil if-elif.",
            "",
            "Validasi berjalan sebelum fungsi ini dipanggil.",
            "Tidak menyebabkan IndentationError selama indentasi benar."
          ]
        },
        {
          "stage": "Tahap 3 • Jenis Data Kolom DB",
          "code": {
            "file": "app.py",
            "start": 13,
            "hl": [
              2
            ],
            "lines": [
              "CREATE TABLE IF NOT EXISTS pendaftar (",
              "    id INTEGER PRIMARY KEY AUTOINCREMENT, nama TEXT NOT NULL, nim TEXT NOT NULL,",
              "    ipk REAL NOT NULL, penghasilan INTEGER NOT NULL, tanggungan INTEGER NOT NULL)"
            ]
          },
          "q": "Mengapa kolom `ipk` didefinisikan bertipe `REAL` di SQLite, sedangkan `penghasilan` dan `tanggungan` memakai `INTEGER`?",
          "opts": [
            "Karena IPK memiliki nilai pecahan/desimal (3.75), sedangkan jumlah tanggungan/rupiah berbentuk bilangan bulat",
            "Karena REAL artinya teks rahasia",
            "Karena SQLite melarang 2 kolom INTEGER sekaligus",
            "Agar IPK otomatis dikali 10"
          ],
          "ans": 0,
          "right": "REAL di SQLite menyimpan angka floating-point desimal (3.75), sedangkan INTEGER untuk bilangan bulat.",
          "wrong": [
            "",
            "Teks adalah TEXT/VARCHAR.",
            "Boleh memiliki banyak kolom INTEGER.",
            "Tidak ada perkalian otomatis."
          ]
        },
        {
          "stage": "Tahap 4 • Cek Jalur Dropdown",
          "code": {
            "file": "app.py",
            "start": 51,
            "hl": [
              1
            ],
            "lines": [
              "if jalur not in ('KIP-Kuliah', 'Prestasi', 'Bantuan UKT'):",
              "    return render_template('add.html', error='Jalur wajib dipilih!')"
            ]
          },
          "q": "Apa keunggulan memeriksa `if jalur not in ('KIP-Kuliah', ...)` dibanding hanya `if not jalur:`?",
          "opts": [
            "Menolak nilai kosong sekaligus menolak nilai palsu jika ada yang memanipulasi opsi dropdown dari Inspect Element browser",
            "Memaksa user memilih ketiga jalur sekaligus",
            "Menghapus kolom jalur dari form",
            "Mengurutkan daftar jalur secara abjad"
          ],
          "ans": 0,
          "right": "Whitelist tuple memverifikasi bahwa nilai yang dikirim benar-benar termasuk opsi resmi yang valid.",
          "wrong": [
            "",
            "User cukup memilih 1 jalur.",
            "Tidak menghapus kolom.",
            "Bukan fungsi sorting."
          ]
        },
        {
          "stage": "Tahap 5 • Visual Kode Real Validasi",
          "img": "assets/mp/crop_logic_rules.png",
          "q": "Mirip sorotan fungsi bertingkat `hitung_prediksi_risiko` di atas: jika pendaftar Beasiswa menginput IPK `2.50` dan gaji `1000000`, mana cabang yang dieksekusi di `cek_kelayakan`?",
          "opts": [
            "Prioritas Layak (#16A34A)",
            "Perlu Verifikasi (#FACC15)",
            "Tidak Memenuhi (#DC2626)",
            "Semua cabang dijalankan berurutan"
          ],
          "ans": 2,
          "right": "IPK 2.50 < 2.75 sehingga tidak memenuhi cabang 1 maupun cabang 2, otomatis masuk return terakhir `'Tidak Memenuhi', '#DC2626'`.",
          "wrong": [
            "Minimal IPK 3.25.",
            "Minimal IPK 2.75.",
            "",
            "if-elif hanya menjalankan 1 cabang pertama yang cocok."
          ]
        }
      ]
    },
    {
      "id": "laundry",
      "num": 4,
      "badge": "KASUS #04 • FOLDER 04 (KASIR + 1-KLIK)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/04 Laundry Express Mahasiswa",
      "title": "Laundry Express Mahasiswa",
      "source": "Laundry Express (UCP 2)",
      "color": "#0369a1",
      "targetMin": 40,
      "story": "Sebuah usaha laundry dekat area kos mahasiswa ingin mengganti pencatatan nota kertas ke aplikasi web Python Flask + SQLite. Aplikasi harus dapat menerima pesanan cucian, menghitung tarif & diskon secara otomatis, mengklasifikasikan skala antrean berdasarkan berat/paket, menyimpan ke SQLite, serta menyediakan aksi cepat saat cucian selesai dikerjakan.",
      "schema": "CREATE TABLE IF NOT EXISTS transaksi_laundry (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    pelanggan TEXT NOT NULL,\n    hp TEXT NOT NULL,\n    paket TEXT NOT NULL,\n    berat REAL NOT NULL,\n    total INTEGER NOT NULL,\n    kategori TEXT NOT NULL,\n    warna TEXT NOT NULL,\n    status TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama Pelanggan (input text)",
        "2) Nomor WhatsApp / HP (input text)",
        "3) Jenis Paket (dropdown <select>: 'Reguler' Rp 6000/kg, 'Kilat' Rp 10000/kg, 'Dry Clean' Rp 15000/kg)",
        "4) Berat Cucian dalam kg (input angka 0.5 - 50.0) Rancang fungsi hitung_pesanan(paket, berat) yang menghitung total biaya (berikan diskon 10% jika berat >= 5 kg) dan menentukan prioritas antrean awal, lalu mengembalikan 2 atau 3 nilai (total_harga, kategori_beban, kode_warna):",
        "**Aturan:** 1. Jika paket == 'Kilat' atau berat >= 10 -> ('Prioritas Tinggi', '#DC2626')  [Merah]",
        "**Aturan:** 2. Jika berat >= 5 -> ('Antrean Sedang', '#FACC15')                           [Kuning]",
        "**Aturan:** 3. Selain itu -> ('Antrean Reguler', '#16A34A')                               [Hijau]",
        "- Nama pelanggan tidak boleh kosong.",
        "- Nomor HP wajib angka minimal 10 - 15 digit.",
        "- Jenis paket wajib dipilih dari dropdown.",
        "- Berat wajib angka > 0.5 dan <= 50.0; hentikan simpan & tampilkan pesan error bila tidak valid.",
        "- Status pengerjaan awal diset 'Diproses'; sediakan route /selesai/<int:id> untuk mengubah status menjadi 'Selesai' dengan 1 klik.",
        "- Tampilkan total pendapatan di halaman '/', pencarian pelanggan (?q=), tombol Edit, Selesai, dan Hapus."
      ],
      "steps": [
        "Tahap 1 — Buka folder `04 Laundry Express Mahasiswa`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `transaksi_laundry`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def hitung_pesanan(paket, berat):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, dan tombol 1-klik `/selesai/<int:id>` (ubah status -> 'Selesai'), lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"laundry.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS transaksi_laundry (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            pelanggan TEXT NOT NULL,\n            hp TEXT NOT NULL,\n            paket TEXT NOT NULL,\n            berat REAL NOT NULL,\n            total INTEGER NOT NULL,\n            kategori TEXT NOT NULL,\n            warna TEXT NOT NULL,\n            status TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\nTARIF = {\"Reguler\": 6000, \"Kilat\": 10000, \"Dry Clean\": 15000}\n\ndef hitung_pesanan(paket, berat):\n    subtotal = berat * TARIF[paket]\n    if berat >= 5:\n        subtotal *= 0.9\n    if paket == \"Kilat\" or berat >= 10:\n        kat, warna = \"Prioritas Tinggi\", \"#DC2626\"\n    elif berat >= 5:\n        kat, warna = \"Antrean Sedang\", \"#FACC15\"\n    else:\n        kat, warna = \"Antrean Reguler\", \"#16A34A\"\n    return int(round(subtotal)), kat, warna\n\n\ndef proses_input(existing=None):\n        pelanggan = request.form.get(\"pelanggan\", \"\").strip()\n        hp = request.form.get(\"hp\", \"\").strip()\n        paket = request.form.get(\"paket\", \"\").strip()\n        berat_s = request.form.get(\"berat\", \"\").strip().replace(\",\", \".\")\n\n        if not pelanggan:\n            return None, \"Nama pelanggan tidak boleh kosong!\"\n        if not hp.isdigit() or not (10 <= len(hp) <= 15):\n            return None, \"Nomor HP wajib berupa angka 10 - 15 digit!\"\n        if paket not in TARIF:\n            return None, \"Jenis paket wajib dipilih!\"\n        try:\n            berat = float(berat_s)\n            if not (0.5 <= berat <= 50.0):\n                return None, \"Berat cucian harus antara 0.5 - 50.0 kg!\"\n        except ValueError:\n            return None, \"Berat cucian harus berupa angka 0.5 - 50.0!\"\n\n        total, kategori, warna = hitung_pesanan(paket, berat)\n        status = existing[\"status\"] if existing else \"Diproses\"\n        return (pelanggan, hp, paket, berat, total, kategori, warna, status), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM transaksi_laundry WHERE pelanggan LIKE ? OR hp LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM transaksi_laundry ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COALESCE(SUM(total), 0) FROM transaksi_laundry\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO transaksi_laundry (pelanggan, hp, paket, berat, total, kategori, warna, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM transaksi_laundry WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE transaksi_laundry SET pelanggan = ?, hp = ?, paket = ?, berat = ?, total = ?, kategori = ?, warna = ?, status = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n@app.route(\"/selesai/<int:id>\")\ndef selesai(id):\n    conn = connectdb()\n    conn.execute(\"UPDATE transaksi_laundry SET status = 'Selesai' WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM transaksi_laundry WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.pelanggan }}</td><td>{{ r.hp }}</td><td>{{ r.paket }}</td><td>{{ r.berat }}</td><td>{{ r.total }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.kategori }}</span></td><td>{{ r.status }}</td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> {% if r.status != 'Selesai' %}<a href=\"{{ url_for('selesai', id=r.id) }}\" class='btn ok'>Selesai</a>{% endif %} <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"9\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Nama Pelanggan:</label>\n        <input type=\"text\" name=\"pelanggan\" value=\"{{ form.get('pelanggan', '') }}\" placeholder=\"Nama pelanggan\" required>\n        <label>No WhatsApp / HP:</label>\n        <input type=\"text\" name=\"hp\" value=\"{{ form.get('hp', '') }}\" placeholder=\"10-15 digit angka\" required>\n        <label>Jenis Paket:</label>\n        <select name=\"paket\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Reguler\" {% if (form.get(\"paket\")) == 'Reguler' %}selected{% endif %}>Reguler</option>\n            <option value=\"Kilat\" {% if (form.get(\"paket\")) == 'Kilat' %}selected{% endif %}>Kilat</option>\n            <option value=\"Dry Clean\" {% if (form.get(\"paket\")) == 'Dry Clean' %}selected{% endif %}>Dry Clean</option>\n        </select>\n        <label>Berat Cucian (kg, 0.5-50):</label>\n        <input type=\"text\" name=\"berat\" value=\"{{ form.get('berat', '') }}\" placeholder=\"Contoh: 5.5\" required>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"paket\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Reguler\" {% if (row.paket) == 'Reguler' %}selected{% endif %}>Reguler</option>\n            <option value=\"Kilat\" {% if (row.paket) == 'Kilat' %}selected{% endif %}>Kilat</option>\n            <option value=\"Dry Clean\" {% if (row.paket) == 'Dry Clean' %}selected{% endif %}>Dry Clean</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 1 • Dictionary Tarif Python",
          "code": {
            "file": "app.py",
            "start": 6,
            "hl": [
              1,
              3
            ],
            "lines": [
              "TARIF = {'Reguler': 6000, 'Kilat': 10000, 'Dry Clean': 15000}",
              "def hitung_pesanan(paket, berat):",
              "    subtotal = berat * TARIF[paket]"
            ]
          },
          "q": "Apa tujuan menyimpan daftar harga paket dalam dictionary `TARIF = {...}` dibanding menulis 3 cabang if-elif untuk harga?",
          "opts": [
            "Agar kode lebih ringkas, mudah dibaca, dan validasi `paket not in TARIF` bisa langsung memeriksa pilihan dropdown sekaligus",
            "Karena Flask melarang if-elif lebih dari dua kali",
            "Agar harga otomatis tersimpan tanpa SQLite",
            "Supaya HTML tidak perlu memakai <select>"
          ],
          "ans": 0,
          "right": "Dictionary memetakan key -> harga sekaligus memudahkan validasi whitelist `paket not in TARIF` dalam 1 baris.",
          "wrong": [
            "",
            "if-elif boleh sebanyak apa pun.",
            "Hanya memetakan tarif di memori Python.",
            "HTML tetap memakai <select>."
          ]
        },
        {
          "stage": "Tahap 2 • Logika Diskon & Kategori",
          "code": {
            "file": "app.py",
            "start": 21,
            "hl": [
              3,
              4
            ],
            "lines": [
              "def hitung_pesanan(paket, berat):",
              "    subtotal = berat * TARIF[paket]",
              "    if berat >= 5: subtotal *= 0.9",
              "    if paket == 'Kilat' or berat >= 10: kat, w = 'Prioritas Tinggi', '#DC2626'"
            ]
          },
          "q": "Pelanggan memilih paket 'Kilat' (10.000/kg) seberat 5 kg. Berapa nilai `(total, kategori)` yang dihasilkan?",
          "opts": [
            "(50000, 'Prioritas Tinggi')",
            "(45000, 'Prioritas Tinggi')",
            "(45000, 'Antrean Sedang')",
            "(30000, 'Antrean Sedang')"
          ],
          "ans": 1,
          "right": "5 * 10000 = 50000, diskon 10% (berat >= 5) -> 45000. Karena paket == 'Kilat', kategori masuk cabang pertama 'Prioritas Tinggi'.",
          "wrong": [
            "Belum dipotong diskon 10%.",
            "",
            "Cabang if pertama mengecek paket == 'Kilat' dulu sebelum berat >= 5.",
            "30000 adalah tarif Reguler tanpa diskon."
          ]
        },
        {
          "stage": "Tahap 3 • Validasi Nomor HP & Berat",
          "code": {
            "file": "app.py",
            "start": 42,
            "hl": [
              1
            ],
            "lines": [
              "if not pelanggan or not hp.isdigit() or not (10 <= len(hp) <= 15) or paket not in TARIF:",
              "    return render_template('add.html', error='Pelanggan, HP 10-15 digit, & Paket wajib valid!')"
            ]
          },
          "q": "Mengapa untuk No HP (`081234567890`) di database sebaiknya disimpan sebagai `TEXT` (bukan `INTEGER`) dan dicek memakai `.isdigit()`?",
          "opts": [
            "Karena tipe INTEGER akan menghilangkan angka nol '0' di depan menjadi 81234567890!",
            "Karena SQLite tidak bisa menyimpan 10 digit angka di INTEGER",
            "Karena .isdigit() mengubah string menjadi float",
            "Supaya panjang nomor HP bertambah"
          ],
          "ans": 0,
          "right": "NIM, No HP, dan kode pos selalu disimpan sebagai TEXT/string agar nol di depan ('08...') tidak hilang, sementara .isdigit() memastikan isinya murni angka.",
          "wrong": [
            "",
            "INTEGER SQLite bisa menampung hingga 64-bit, masalahnya hanya angka 0 di awal hilang.",
            ".isdigit() hanya mengembalikan True/False.",
            "Tidak mengubah panjang string."
          ]
        },
        {
          "stage": "Tahap 3 • Validasi Berat Desimal",
          "code": {
            "file": "app.py",
            "start": 44,
            "hl": [
              2
            ],
            "lines": [
              "try:",
              "    berat = float(berat_s); assert 0.5 <= berat <= 50.0",
              "except (ValueError, AssertionError):",
              "    return render_template('add.html', error='Berat harus angka 0.5 - 50 kg!')"
            ]
          },
          "q": "Jika input berat adalah `'-3'` atau `'0'`, mengapa eksekusi berhenti di baris 45?",
          "opts": [
            "int('-3') memicu NameError",
            "0.5 <= -3 bernilai False sehingga `assert` melempar AssertionError ke blok except",
            "float('-3') selalu menghasilkan 0",
            "SQLite menolak berat negatif"
          ],
          "ans": 1,
          "right": "float('-3') sukses menghasilkan -3.0, lalu `assert 0.5 <= -3.0 <= 50.0` gagal dan melempar AssertionError sebelum mencapai INSERT.",
          "wrong": [
            "Tidak ada NameError.",
            "",
            "float('-3') bernilai -3.0.",
            "Dicegah di Python sebelum sampai ke SQLite."
          ]
        },
        {
          "stage": "Tahap 4 • SQLite Agregat Omzet",
          "code": {
            "file": "app.py",
            "start": 33,
            "hl": [
              1
            ],
            "lines": [
              "omzet = conn.execute('SELECT COALESCE(SUM(total), 0) FROM transaksi_laundry').fetchone()[0]",
              "conn.close()"
            ]
          },
          "q": "Apa kegunaan `COALESCE(SUM(total), 0)` dan `[0]` di akhir baris tersebut?",
          "opts": [
            "Menghitung rata-rata transaksi lalu mengambil item terakhir",
            "Menjumlahkan seluruh kolom total, mengubah NULL menjadi 0 jika tabel masih kosong, lalu [0] mengambil nilai integer-nya",
            "Menghapus data omzet lebih dari 0",
            "Mengembalikan seluruh list baris tabel"
          ],
          "ans": 1,
          "right": "SUM() pada tabel kosong mengembalikan NULL (None). COALESCE mengubah None menjadi 0, dan fetchone()[0] mengekstrak angka dari Row hasil.",
          "wrong": [
            "Itu AVG(), bukan SUM().",
            "",
            "SELECT tidak menghapus data.",
            "Itu fetchall(), bukan fetchone()[0]."
          ]
        },
        {
          "stage": "Tahap 4 • Tombol Aksi Cepat /selesai/<id>",
          "code": {
            "file": "app.py",
            "start": 54,
            "hl": [
              1,
              3
            ],
            "lines": [
              "@app.route('/selesai/<int:id>')",
              "def selesai(id):",
              "    conn = connectdb()",
              "    conn.execute(\"UPDATE transaksi_laundry SET status='Selesai' WHERE id=?\", (id,))",
              "    conn.commit(); conn.close(); return redirect(url_for('index'))"
            ]
          },
          "q": "Baris 56 melakukan `UPDATE ... WHERE id=?`. Mengapa tidak perlu membuka halaman form edit terlebih dahulu?",
          "opts": [
            "Karena nilai status yang baru ('Selesai') sudah tetap/pasti dan ID baris dikirim langsung lewat URL /selesai/4",
            "Karena SQLite melarang UPDATE di halaman edit",
            "Karena form edit hanya untuk DELETE",
            "Karena browser otomatis tahu biaya akhirnya"
          ],
          "ans": 0,
          "right": "Aksi 1-klik seperti Selesai / Kembalikan / Diambil cukup mengirim <int:id> di URL dan langsung menjalankan UPDATE + commit + redirect.",
          "wrong": [
            "",
            "Halaman edit boleh melakukan UPDATE kolom apa pun.",
            "Edit memang untuk UPDATE.",
            "Tidak mengubah biaya, hanya status pengerjaan."
          ]
        },
        {
          "stage": "Tahap 4 • Lupa commit() di /selesai",
          "img": "assets/mp/crop_flask_initdb.png",
          "q": "Lihat baris 19-20 `conn.commit()` dan `conn.close()` pada sorotan kode Flask di atas. Jika di `/selesai/<int:id>` kamu lupa memanggil `conn.commit()`, apa gejalanya?",
          "opts": [
            "Muncul layar error 500 merah di browser",
            "Halaman kembali ke '/' tanpa error, tetapi badge status di tabel tetap tertulis 'Diproses'",
            "Seluruh database terhapus",
            "Port 6001 langsung mati"
          ],
          "ans": 1,
          "right": "Ini jebakan nomor 1 di ujian: tanpa commit(), SQLite diam-diam membuang UPDATE saat koneksi ditutup tanpa memunculkan error apa pun.",
          "wrong": [
            "Tidak menimbulkan exception/500.",
            "",
            "Data tetap utuh, hanya UPDATE gagal permanen.",
            "Server tetap menyala normal."
          ]
        },
        {
          "stage": "Tahap 5 • Format Ribuan Rupiah Jinja2",
          "code": {
            "file": "templates/index.html",
            "start": 1,
            "hl": [
              1
            ],
            "lines": [
              "<td>Rp {{ '{:,}'.format(r.total).replace(',', '.') }}</td>"
            ]
          },
          "q": "Jika `r.total` bernilai integer `45000`, tampilan apa yang muncul di browser dari baris Jinja2 di atas?",
          "opts": [
            "Rp 45000",
            "Rp 45,000",
            "Rp 45.000",
            "Rp 45.00"
          ],
          "ans": 2,
          "right": "'{:,}'.format(45000) menghasilkan '45,000', lalu .replace(',', '.') mengubah koma menjadi titik format Indonesia '45.000'.",
          "wrong": [
            "Sudah diformat pemisah ribuan.",
            "Koma diganti titik oleh .replace(',', '.').",
            "",
            "Tidak ada desimal .00."
          ]
        },
        {
          "stage": "Tahap 5 • Menyembunyikan Tombol Saat Selesai",
          "code": {
            "file": "templates/index.html",
            "start": 10,
            "hl": [
              1,
              3
            ],
            "lines": [
              "{% if r.status != 'Selesai' %}",
              "  <a href=\"{{ url_for('selesai', id=r.id) }}\" class='btn ok'>Selesai</a>",
              "{% endif %}"
            ]
          },
          "q": "Apa fungsi blok `{% if r.status != 'Selesai' %}` pada kolom aksi tabel index.html?",
          "opts": [
            "Menghapus baris yang sudah selesai dari database SQLite",
            "Menampilkan tombol 'Selesai' hanya untuk pesanan yang belum selesai, sehingga pesanan selesai tidak perlu diklik lagi",
            "Mengunci tombol Hapus",
            "Memaksa user mengetik password"
          ],
          "ans": 1,
          "right": "Kontrol tampilan Jinja2 membuat UI bersih: tombol aksi Selesai hanya muncul bila status transaksi belum 'Selesai'.",
          "wrong": [
            "Jinja2 hanya mengatur HTML, tidak menghapus SQLite.",
            "",
            "Tombol Hapus ada di luar blok {% if %}.",
            "Tidak ada password."
          ]
        },
        {
          "stage": "Tahap 5 • Koneksi CSS di Semua Halaman",
          "code": {
            "file": "templates/add.html",
            "start": 1,
            "hl": [
              3
            ],
            "lines": [
              "<head>",
              "  <title>Tambah Transaksi</title>",
              "  <link rel='stylesheet' href=\"{{ url_for('static', filename='style.css') }}\">",
              "</head>"
            ]
          },
          "q": "Di halaman `/` CSS tampil bagus, tetapi waktu kamu pindah ke `/edit/2` tampilannya mendadak polos berantakan karena di edit.html tertulis `href='static/style.css'`. Mengapa?",
          "opts": [
            "Karena di route /edit/2 browser mencari path relatif ke /edit/static/style.css (404), bukan memakai url_for('static', ...)",
            "Karena CSS hanya mendukung 1 halaman saja",
            "Karena Flask menghapus static/style.css saat mode Edit",
            "Karena <form> menonaktifkan CSS"
          ],
          "ans": 0,
          "right": "Path relatif 'static/style.css' di URL bertingkat '/edit/2' akan diarahkan ke '/edit/static/style.css'. Selalu gunakan {{ url_for('static', filename='style.css') }}!",
          "wrong": [
            "",
            "CSS berlaku di semua template yang me-link-nya.",
            "Tidak menghapus file CSS.",
            "Form tetap bisa di-style CSS."
          ]
        }
      ]
    },
    {
      "id": "igd",
      "num": 5,
      "badge": "KASUS #05 • FOLDER 05 (TRIASE & 1-KLIK)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/05 Triase Antrean IGD Klinik",
      "title": "Triase & Antrean IGD Klinik",
      "source": "Antrean Triase IGD",
      "color": "#b91c1c",
      "targetMin": 35,
      "story": "Unit Gawat Darurat klinik kampus membutuhkan sistem web Flask + SQLite untuk membantu perawat jaga melakukan triase cepat pasien masuk berdasarkan indikator vital sederhana (suhu, skala nyeri, dan tingkat kesadaran). Hasil triase berkode warna harus tersimpan ke SQLite agar dokter dapat memantau pasien prioritas dari tabel antrean.",
      "schema": "CREATE TABLE IF NOT EXISTS pasien_igd (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama TEXT NOT NULL,\n    umur INTEGER NOT NULL,\n    suhu REAL NOT NULL,\n    nyeri INTEGER NOT NULL,\n    kesadaran TEXT NOT NULL,\n    zona TEXT NOT NULL,\n    warna TEXT NOT NULL,\n    status TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama Pasien (input text)",
        "2) Umur dalam Tahun (input bilangan bulat 0 - 120)",
        "3) Suhu Tubuh dalam Celcius (input angka 34.0 - 43.0)",
        "4) Skala Nyeri 1 - 10 (input bilangan bulat 1 - 10)",
        "5) Tingkat Kesadaran (dropdown <select>: 'Sadar Penuh', 'Lemas/Pusing', 'Pingsan') Rancang fungsi analisis_triase(suhu, nyeri, kesadaran) yang mengembalikan 2 nilai sekaligus (zona_triase, kode_warna):",
        "**Aturan:** 1. Jika kesadaran == 'Pingsan' atau nyeri >= 8 or suhu >= 39.5 -> ('Zona Merah (Darurat)', '#DC2626')",
        "**Aturan:** 2. Jika kesadaran == 'Lemas/Pusing' or 5 <= nyeri <= 7 or suhu >= 38.0 -> ('Zona Kuning (Segera)', '#FACC15')",
        "**Aturan:** 3. Selain itu -> ('Zona Hijau (Stabil)', '#16A34A')",
        "- Nama pasien wajib diisi (tanpa angka).",
        "- Umur harus bilangan bulat 0 - 120.",
        "- Suhu tubuh harus angka antara 34.0 - 43.0.",
        "- Skala nyeri wajib bilangan bulat 1 - 10.",
        "- Tingkat kesadaran wajib dipilih dari dropdown; hentikan simpan jika gagal validasi.",
        "- Tampilkan tabel antrean di '/', status awal 'Menunggu Dokter', dan tombol /tangani/<int:id> -> 'Sudah Ditangani'.",
        "- Sediakan Edit data vital pasien dan Hapus data."
      ],
      "steps": [
        "Tahap 1 — Buka folder `05 Triase Antrean IGD Klinik`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `pasien_igd`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def analisis_triase(suhu, nyeri, kesadaran):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, dan tombol 1-klik `/tangani/<int:id>` (ubah status -> 'Sudah Ditangani'), lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"igd_klinik.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS pasien_igd (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            nama TEXT NOT NULL,\n            umur INTEGER NOT NULL,\n            suhu REAL NOT NULL,\n            nyeri INTEGER NOT NULL,\n            kesadaran TEXT NOT NULL,\n            zona TEXT NOT NULL,\n            warna TEXT NOT NULL,\n            status TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef analisis_triase(suhu, nyeri, kesadaran):\n    if kesadaran == \"Pingsan\" or nyeri >= 8 or suhu >= 39.5:\n        return \"Zona Merah (Darurat)\", \"#DC2626\"\n    elif kesadaran == \"Lemas/Pusing\" or 5 <= nyeri <= 7 or suhu >= 38.0:\n        return \"Zona Kuning (Segera)\", \"#FACC15\"\n    else:\n        return \"Zona Hijau (Stabil)\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        nama = request.form.get(\"nama\", \"\").strip()\n        umur_s = request.form.get(\"umur\", \"\").strip()\n        suhu_s = request.form.get(\"suhu\", \"\").strip().replace(\",\", \".\")\n        nyeri_s = request.form.get(\"nyeri\", \"\").strip()\n        kesadaran = request.form.get(\"kesadaran\", \"\").strip()\n\n        if not nama or any(c.isdigit() for c in nama):\n            return None, \"Nama pasien wajib diisi dan tanpa angka!\"\n        try:\n            umur = int(umur_s)\n            if not (0 <= umur <= 120):\n                return None, \"Umur harus bilangan bulat 0 - 120!\"\n        except ValueError:\n            return None, \"Umur harus bilangan bulat 0 - 120!\"\n        try:\n            suhu = float(suhu_s)\n            if not (34.0 <= suhu <= 43.0):\n                return None, \"Suhu tubuh harus angka 34.0 - 43.0 °C!\"\n        except ValueError:\n            return None, \"Suhu tubuh harus angka 34.0 - 43.0!\"\n        try:\n            nyeri = int(nyeri_s)\n            if not (1 <= nyeri <= 10):\n                return None, \"Skala nyeri harus bilangan bulat 1 - 10!\"\n        except ValueError:\n            return None, \"Skala nyeri harus bilangan bulat 1 - 10!\"\n        if kesadaran not in (\"Sadar Penuh\", \"Lemas/Pusing\", \"Pingsan\"):\n            return None, \"Tingkat kesadaran wajib dipilih!\"\n\n        zona, warna = analisis_triase(suhu, nyeri, kesadaran)\n        status = existing[\"status\"] if existing else \"Menunggu Dokter\"\n        return (nama, umur, suhu, nyeri, kesadaran, zona, warna, status), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM pasien_igd WHERE nama LIKE ? OR zona LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM pasien_igd ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM pasien_igd WHERE status = 'Menunggu Dokter'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO pasien_igd (nama, umur, suhu, nyeri, kesadaran, zona, warna, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM pasien_igd WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE pasien_igd SET nama = ?, umur = ?, suhu = ?, nyeri = ?, kesadaran = ?, zona = ?, warna = ?, status = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n@app.route(\"/tangani/<int:id>\")\ndef tangani(id):\n    conn = connectdb()\n    conn.execute(\"UPDATE pasien_igd SET status = 'Sudah Ditangani' WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM pasien_igd WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.nama }}</td><td>{{ r.umur }}</td><td>{{ r.suhu }}</td><td>{{ r.nyeri }}</td><td>{{ r.kesadaran }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.zona }}</span></td><td>{{ r.status }}</td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> {% if r.status != 'Sudah Ditangani' %}<a href=\"{{ url_for('tangani', id=r.id) }}\" class='btn ok'>Sudah Ditangani</a>{% endif %} <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"9\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Nama Pasien:</label>\n        <input type=\"text\" name=\"nama\" value=\"{{ form.get('nama', '') }}\" placeholder=\"Nama pasien\" required>\n        <label>Umur (0-120):</label>\n        <input type=\"number\" name=\"umur\" value=\"{{ form.get('umur', '') }}\" min=\"0\" max=\"120\" required>\n        <label>Suhu Tubuh (°C, 34-43):</label>\n        <input type=\"text\" name=\"suhu\" value=\"{{ form.get('suhu', '') }}\" placeholder=\"Contoh: 38.5\" required>\n        <label>Skala Nyeri (1-10):</label>\n        <input type=\"number\" name=\"nyeri\" value=\"{{ form.get('nyeri', '') }}\" min=\"1\" max=\"10\" required>\n        <label>Tingkat Kesadaran:</label>\n        <select name=\"kesadaran\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Sadar Penuh\" {% if (form.get(\"kesadaran\")) == 'Sadar Penuh' %}selected{% endif %}>Sadar Penuh</option>\n            <option value=\"Lemas/Pusing\" {% if (form.get(\"kesadaran\")) == 'Lemas/Pusing' %}selected{% endif %}>Lemas/Pusing</option>\n            <option value=\"Pingsan\" {% if (form.get(\"kesadaran\")) == 'Pingsan' %}selected{% endif %}>Pingsan</option>\n        </select>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"kesadaran\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Sadar Penuh\" {% if (row.kesadaran) == 'Sadar Penuh' %}selected{% endif %}>Sadar Penuh</option>\n            <option value=\"Lemas/Pusing\" {% if (row.kesadaran) == 'Lemas/Pusing' %}selected{% endif %}>Lemas/Pusing</option>\n            <option value=\"Pingsan\" {% if (row.kesadaran) == 'Pingsan' %}selected{% endif %}>Pingsan</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 2 • Kondisi Triase Darurat",
          "q": "Berdasarkan `analisis_triase()`, jika pasien anak datang dengan `kesadaran = 'Sadar'` dan `nyeri = 3`, tetapi demam tinggi `suhu = 40.1`, masuk zona apa?",
          "opts": [
            "'Zona Merah (Darurat)', '#DC2626'",
            "'Zona Kuning (Segera)', '#FACC15'",
            "'Zona Hijau (Stabil)', '#16A34A'",
            "Ditolak validasi"
          ],
          "ans": 0,
          "right": "Karena memakai `or`, kondisi `suhu >= 39.5` bernilai True (40.1 >= 39.5) -> langsung masuk Zona Merah!",
          "wrong": [
            "",
            "39.5 ke atas langsung Darurat.",
            "Suhu sudah melewati ambang 39.5.",
            "40.1 masih dalam rentang valid 34.0 - 43.0°C."
          ],
          "code": {
            "file": "app.py",
            "start": 28,
            "hl": [
              2
            ],
            "lines": [
              "def analisis_triase(suhu, nyeri, kesadaran):",
              "    if kesadaran == \"Pingsan\" or nyeri >= 8 or suhu >= 39.5:",
              "        return \"Zona Merah (Darurat)\", \"#DC2626\"",
              "    elif kesadaran == \"Lemas/Pusing\" or 5 <= nyeri <= 7 or suhu >= 38.0:",
              "        return \"Zona Kuning (Segera)\", \"#FACC15\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi Umur & Nyeri",
          "q": "Di `proses_input()` folder 05, validasi `0 <= umur <= 120` dan `1 <= nyeri <= 10` menggunakan blok `try-except`. Mengapa?",
          "opts": [
            "Agar jika perawat salah ketik huruf di kolom angka (atau angka di luar batas), aplikasi memunculkan alert merah tanpa crash 500",
            "Supaya pasien bayi umur 0 tahun ditolak",
            "Agar nyeri bisa bernilai desimal 5.5",
            "Untuk membulatkan suhu tubuh"
          ],
          "ans": 0,
          "right": "Umur `0` (bayi baru lahir) tetap valid berkat `0 <= umur`, dan salah ketik huruf ditangani rapi oleh `except ValueError:`.",
          "wrong": [
            "",
            "0 termasuk valid (`0 <= umur`).",
            "Nyeri memakai `int()`, khusus bilangan bulat 1-10.",
            "Suhu tubuh memakai `float()`."
          ],
          "code": {
            "file": "app.py",
            "start": 46,
            "hl": [
              1,
              3
            ],
            "lines": [
              "umur = int(umur_s); nyeri = int(nyeri_s)",
              "if not (0 <= umur <= 120) or not (1 <= nyeri <= 10):",
              "    return None, \"Umur (0-120) dan skala nyeri (1-10) harus valid!\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Status Antrean Awal",
          "q": "Saat pasien baru ditambahkan lewat `/add` (`existing=None`), apa nilai kolom `status` yang tersimpan ke `igd_klinik.db`?",
          "opts": [
            "'Menunggu Dokter'",
            "'Sudah Ditangani'",
            "'Zona Merah (Darurat)'",
            "'-'"
          ],
          "ans": 0,
          "right": "`status = existing['status'] if existing else 'Menunggu Dokter'` otomatis memberi status awal `'Menunggu Dokter'` saat INSERT baru.",
          "wrong": [
            "",
            "Berubah menjadi 'Sudah Ditangani' setelah klik tombol aksi cepat `/tangani/<id>`.",
            "Itu kolom `zona`, bukan `status`.",
            "Bukan strip."
          ],
          "code": {
            "file": "app.py",
            "start": 58,
            "hl": [
              2
            ],
            "lines": [
              "zona, warna = analisis_triase(suhu, nyeri, kesadaran)",
              "status = existing[\"status\"] if existing else \"Menunggu Dokter\"",
              "return (nama, umur, suhu, nyeri, kesadaran, zona, warna, status), None"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Fungsi existing=row Saat Edit",
          "q": "Mengapa saat perawat mengedit umur pasien yang SUDAH `'Sudah Ditangani'` lewat `/edit/<id>`, statusnya TIDAK balik lagi jadi `'Menunggu Dokter'`?",
          "opts": [
            "Karena `/edit` mengirim `existing=row` sehingga baris `existing['status'] if existing else ...` mempertahankan status lamanya",
            "Karena UPDATE tidak menyertakan kolom status",
            "Karena tombol Tangani mengunci halaman Edit",
            "Karena HTML mengirim status lewat input"
          ],
          "ans": 0,
          "right": "Melempar `existing=row` ke `proses_input` adalah pola pintar agar `/add` mendapat status awal sementara `/edit` mempertahankan progres layanan!",
          "wrong": [
            "",
            "UPDATE menyertakan semua kolom termasuk status.",
            "Edit tetap bisa dibuka.",
            "Status tidak ada di form edit.html."
          ],
          "code": {
            "file": "app.py",
            "start": 59,
            "hl": [
              1,
              2
            ],
            "lines": [
              "status = existing[\"status\"] if existing else \"Menunggu Dokter\"",
              "# Di /add dipanggil proses_input() -> existing=None",
              "# Di /edit dipanggil proses_input(existing=row)"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Aksi Cepat /tangani/<int:id>",
          "q": "Apa yang dikerjakan route `/tangani/<int:id>` ketika perawat mengklik tombol `'Sudah Ditangani'` di baris pasien?",
          "opts": [
            "Menjalankan UPDATE set `status = 'Sudah Ditangani'` untuk ID pasien itu, lalu commit & redirect kembali ke '/'",
            "Menghapus pasien dari database",
            "Membuka halaman edit.html",
            "Mengubah warna zona pasien"
          ],
          "ans": 0,
          "right": "Aksi 1-klik langsung memperbarui status antrean tanpa perlu membuka form edit.",
          "wrong": [
            "",
            "Hapus itu route `/delete/<int:id>`.",
            "Bukan `/edit`.",
            "Zona tetap tersimpan sebagai riwayat triase."
          ],
          "code": {
            "file": "app.py",
            "start": 112,
            "hl": [
              2,
              3
            ],
            "lines": [
              "@app.route(\"/tangani/<int:id>\")",
              "def tangani(id):",
              "    conn = connectdb()",
              "    conn.execute(\"UPDATE pasien_igd SET status = 'Sudah Ditangani' WHERE id = ?\", (id,))",
              "    conn.commit(); conn.close(); return redirect(url_for(\"index\"))"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Ringkasan Antrean IGD",
          "q": "Saat 1 pasien diklik `'Sudah Ditangani'`, angka `Antrean Menunggu Dokter` di bagian atas halaman `/` otomatis berkurang 1. Dari mana angka itu dihitung?",
          "opts": [
            "SELECT COUNT(*) FROM pasien_igd WHERE status = 'Menunggu Dokter'",
            "SELECT SUM(umur) FROM pasien_igd",
            "SELECT COUNT(*) FROM pasien_igd",
            "Dihitung di JavaScript browser"
          ],
          "ans": 0,
          "right": "Query di `index()` menghitung ulang pasien yang `status`-nya masih `'Menunggu Dokter'` setiap kali halaman dimuat.",
          "wrong": [
            "",
            "Bukan jumlah umur.",
            "COUNT(*) tanpa WHERE menghitung semua pasien termasuk yang sudah selesai.",
            "Dihitung langsung oleh SQLite."
          ],
          "code": {
            "file": "app.py",
            "start": 72,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COUNT(*) FROM pasien_igd WHERE status = 'Menunggu Dokter'\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Menyembunyikan Tombol",
          "q": "Lihat kondisi Jinja2 pada kolom Aksi di `index.html`. Mengapa tombol `'Sudah Ditangani'` otomatis hilang untuk pasien yang sudah ditangani dokter?",
          "opts": [
            "Karena dibungkus `{% if r.status != 'Sudah Ditangani' %}` — jadi tombol hanya tampil jika status belum ditangani!",
            "Karena CSS mengubah opacity menjadi 0",
            "Karena baris tersebut terhapus",
            "Karena Python menghapus file template"
          ],
          "ans": 0,
          "right": "Kontrol tampilan Jinja2 menjaga antarmuka bersih sehingga tombol yang sudah diklik tidak muncul dua kali.",
          "wrong": [
            "",
            "Tag `<a>` benar-benar tidak dirender ke HTML.",
            "Data riwayat tetap tampil di tabel.",
            "Template tidak pernah dihapus."
          ],
          "code": {
            "file": "templates/index.html",
            "start": 27,
            "hl": [
              1
            ],
            "lines": [
              "{% if r.status != 'Sudah Ditangani' %}<a href=\"{{ url_for('tangani', id=r.id) }}\" class='btn ok'>Sudah Ditangani</a>{% endif %}"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi Suhu Tubuh",
          "q": "Apa tujuan baris `.replace(',', '.')` pada pembacaan `suhu` pasien?",
          "opts": [
            "Mengubah ketikan `'38,5'` (koma) menjadi `'38.5'` (titik) agar `float()` bisa membacanya tanpa ValueError",
            "Menghapus angka di belakang koma",
            "Membulatkan ke 39",
            "Menambah simbol °C"
          ],
          "ans": 0,
          "right": "Di Indonesia koma sering dipakai untuk desimal; `.replace(',', '.')` membuat input `38,5` tidak ditolak sebagai huruf.",
          "wrong": [
            "",
            "Tetap menyimpan angka desimalnya.",
            "Tidak membulatkan.",
            "Jika ditambah °C justru gagal `float()`."
          ],
          "code": {
            "file": "app.py",
            "start": 40,
            "hl": [
              1,
              2
            ],
            "lines": [
              "suhu_s = request.form.get(\"suhu\", \"\").strip().replace(\",\", \".\")",
              "suhu = float(suhu_s)"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Whitelist Tingkat Kesadaran",
          "q": "Jika dropdown `kesadaran` bernilai kosong `''`, mengapa Python menolak meski cuma 1 baris `if kesadaran not in (...)`?",
          "opts": [
            "String kosong `''` tidak termasuk di dalam tuple `('Sadar', 'Lemas/Pusing', 'Pingsan')`, sehingga langsung return error!",
            "Tuple tidak boleh kosong",
            "Kesadaran wajib angka",
            "SQLite menolak string pendek"
          ],
          "ans": 0,
          "right": "`not in (...)` sekaligus menjamin input bukan kosong maupun nilai palsu dari Inspect Element.",
          "wrong": [
            "",
            "Yang dicek adalah isi `kesadaran`.",
            "Kesadaran bertipe teks.",
            "Teks `'-'` sah di SQLite."
          ],
          "code": {
            "file": "app.py",
            "start": 52,
            "hl": [
              1
            ],
            "lines": [
              "if kesadaran not in (\"Sadar\", \"Lemas/Pusing\", \"Pingsan\"):",
              "    return None, \"Status kesadaran wajib dipilih!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Pencarian Nama / Zona",
          "q": "Pada query `WHERE nama LIKE ? OR zona LIKE ?`, jika perawat mengetik `'Merah'` di kotak Cari, apa yang tampil?",
          "opts": [
            "Semua pasien yang nama ATAU zonanya mengandung kata `'Merah'` (misal seluruh pasien Zona Merah)",
            "Hanya pasien bernama Merah",
            "Kosong karena LIKE case-sensitive",
            "Hanya pasien yang sudah ditangani"
          ],
          "ans": 0,
          "right": "Karena query mencari di kolom `nama` sekaligus `zona` dengan `%Merah%`, fitur cari sekaligus bisa dipakai mencari zona darurat!",
          "wrong": [
            "",
            "Tidak harus nama persis.",
            "LIKE di SQLite default-nya case-insensitive untuk huruf ASCII.",
            "Semua status cocok bila zona mengandung 'Merah'."
          ],
          "code": {
            "file": "app.py",
            "start": 65,
            "hl": [
              2
            ],
            "lines": [
              "if q:",
              "    rows = conn.execute(\"SELECT * FROM pasien_igd WHERE nama LIKE ? OR zona LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        }
      ]
    },
    {
      "id": "buku",
      "num": 6,
      "badge": "KASUS #06 • FOLDER 06 (MODUL 15 + UCP 2)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/06 Peminjaman Buku Perpustakaan",
      "title": "Sirkulasi & Peminjaman Buku",
      "source": "FlaskSQLite_118 + Perpus",
      "color": "#15803d",
      "targetMin": 40,
      "story": "Perpustakaan prodi ingin meningkatkan modul web daftar buku menjadi sistem sirkulasi peminjaman buku berbasis Flask + SQLite. Petugas dapat mencatat buku yang dipinjam mahasiswa, menghitung prioritas penagihan berdasarkan durasi pinjam (atau keterlambatan) dengan aturan bertingkat, serta mengubah status kembali saat buku dikembalikan.",
      "schema": "CREATE TABLE IF NOT EXISTS peminjaman (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    judul TEXT NOT NULL,\n    peminjam TEXT NOT NULL,\n    nim TEXT NOT NULL,\n    durasi INTEGER NOT NULL,\n    kondisi TEXT NOT NULL,\n    prioritas TEXT NOT NULL,\n    warna TEXT NOT NULL,\n    status TEXT NOT NULL\n);",
      "reqs": [
        "1) Judul Buku (input text)",
        "2) Nama Peminjam (input text)",
        "3) NIM Peminjam (input text)",
        "4) Durasi Pinjam dalam Hari (input bilangan bulat 1 - 30)",
        "5) Kondisi Buku Saat Keluar (dropdown <select>: 'Baik', 'Sedikit Rusak', 'Koleksi Langka') Rancang fungsi evaluasi_peminjaman(durasi, kondisi) yang mengembalikan 2 nilai sekaligus (prioritas_pantau, kode_warna):",
        "**Aturan:** 1. Jika durasi >= 14 or kondisi == 'Koleksi Langka' -> ('Prioritas Tinggi', '#DC2626') [Merah]",
        "**Aturan:** 2. Jika 7 <= durasi <= 13 -> ('Prioritas Sedang', '#FACC15')                         [Kuning]",
        "**Aturan:** 3. Jika durasi < 7 -> ('Prioritas Rendah', '#16A34A')                                [Hijau]",
        "- Judul buku dan nama peminjam tidak boleh kosong.",
        "- NIM wajib angka 5 - 15 digit.",
        "- Durasi pinjam wajib bilangan bulat antara 1 - 30.",
        "- Kondisi buku wajib dipilih dari dropdown.",
        "- Status awal 'Dipinjam'; tambahkan route /kembali/<int:id> untuk mengubah status menjadi 'Dikembalikan'.",
        "- Tambahkan kolom pencarian Judul/Peminjam (?q=), Edit (/edit/<int:id>), dan Hapus (/delete/<int:id>)."
      ],
      "steps": [
        "Tahap 1 — Buka folder `06 Peminjaman Buku Perpustakaan`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `peminjaman`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def evaluasi_peminjaman(durasi, kondisi):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, dan tombol 1-klik `/kembali/<int:id>` (ubah status -> 'Dikembalikan'), lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"perpustakaan.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS peminjaman (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            judul TEXT NOT NULL,\n            peminjam TEXT NOT NULL,\n            nim TEXT NOT NULL,\n            durasi INTEGER NOT NULL,\n            kondisi TEXT NOT NULL,\n            prioritas TEXT NOT NULL,\n            warna TEXT NOT NULL,\n            status TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef evaluasi_peminjaman(durasi, kondisi):\n    if durasi >= 14 or kondisi == \"Koleksi Langka\":\n        return \"Prioritas Tinggi\", \"#DC2626\"\n    elif 7 <= durasi <= 13:\n        return \"Prioritas Sedang\", \"#FACC15\"\n    else:\n        return \"Prioritas Rendah\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        judul = request.form.get(\"judul\", \"\").strip()\n        peminjam = request.form.get(\"peminjam\", \"\").strip()\n        nim = request.form.get(\"nim\", \"\").strip()\n        dur_s = request.form.get(\"durasi\", \"\").strip()\n        kondisi = request.form.get(\"kondisi\", \"\").strip()\n\n        if not judul or not peminjam:\n            return None, \"Judul buku dan nama peminjam tidak boleh kosong!\"\n        if not nim.isdigit() or not (5 <= len(nim) <= 15):\n            return None, \"NIM wajib berupa angka 5 - 15 digit!\"\n        try:\n            durasi = int(dur_s)\n            if not (1 <= durasi <= 30):\n                return None, \"Durasi pinjam harus bilangan bulat 1 - 30 hari!\"\n        except ValueError:\n            return None, \"Durasi pinjam harus bilangan bulat 1 - 30!\"\n        if kondisi not in (\"Baik\", \"Sedikit Rusak\", \"Koleksi Langka\"):\n            return None, \"Kondisi buku wajib dipilih!\"\n\n        prioritas, warna = evaluasi_peminjaman(durasi, kondisi)\n        status = existing[\"status\"] if existing else \"Dipinjam\"\n        return (judul, peminjam, nim, durasi, kondisi, prioritas, warna, status), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM peminjaman WHERE judul LIKE ? OR peminjam LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM peminjaman ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM peminjaman WHERE status = 'Dipinjam'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO peminjaman (judul, peminjam, nim, durasi, kondisi, prioritas, warna, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM peminjaman WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE peminjaman SET judul = ?, peminjam = ?, nim = ?, durasi = ?, kondisi = ?, prioritas = ?, warna = ?, status = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n@app.route(\"/kembali/<int:id>\")\ndef kembali(id):\n    conn = connectdb()\n    conn.execute(\"UPDATE peminjaman SET status = 'Dikembalikan' WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM peminjaman WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.judul }}</td><td>{{ r.peminjam }}</td><td>{{ r.nim }}</td><td>{{ r.durasi }}</td><td>{{ r.kondisi }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.prioritas }}</span></td><td>{{ r.status }}</td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> {% if r.status != 'Dikembalikan' %}<a href=\"{{ url_for('kembali', id=r.id) }}\" class='btn ok'>Dikembalikan</a>{% endif %} <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"9\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Judul Buku:</label>\n        <input type=\"text\" name=\"judul\" value=\"{{ form.get('judul', '') }}\" placeholder=\"Judul buku\" required>\n        <label>Nama Peminjam:</label>\n        <input type=\"text\" name=\"peminjam\" value=\"{{ form.get('peminjam', '') }}\" placeholder=\"Nama peminjam\" required>\n        <label>NIM Peminjam:</label>\n        <input type=\"text\" name=\"nim\" value=\"{{ form.get('nim', '') }}\" placeholder=\"5-15 digit angka\" required>\n        <label>Durasi Pinjam (1-30 hari):</label>\n        <input type=\"number\" name=\"durasi\" value=\"{{ form.get('durasi', '') }}\" min=\"1\" max=\"30\" required>\n        <label>Kondisi Buku:</label>\n        <select name=\"kondisi\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Baik\" {% if (form.get(\"kondisi\")) == 'Baik' %}selected{% endif %}>Baik</option>\n            <option value=\"Sedikit Rusak\" {% if (form.get(\"kondisi\")) == 'Sedikit Rusak' %}selected{% endif %}>Sedikit Rusak</option>\n            <option value=\"Koleksi Langka\" {% if (form.get(\"kondisi\")) == 'Koleksi Langka' %}selected{% endif %}>Koleksi Langka</option>\n        </select>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"kondisi\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Baik\" {% if (row.kondisi) == 'Baik' %}selected{% endif %}>Baik</option>\n            <option value=\"Sedikit Rusak\" {% if (row.kondisi) == 'Sedikit Rusak' %}selected{% endif %}>Sedikit Rusak</option>\n            <option value=\"Koleksi Langka\" {% if (row.kondisi) == 'Koleksi Langka' %}selected{% endif %}>Koleksi Langka</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 1 • Host & Port Flask",
          "code": {
            "file": "FlaskSQLite_118/app.py",
            "start": 68,
            "hl": [
              3
            ],
            "lines": [
              "if __name__ == '__main__':",
              "    init_db()",
              "    app.run(host='0.0.0.0', port=6001, debug=True)"
            ]
          },
          "q": "Lihat baris 70 pada kode asli `FlaskSQLite_118/app.py` di atas: `app.run(host='0.0.0.0', port=6001, debug=True)`. Apa fungsi parameter `debug=True` saat kamu mengerjakan ujian 90 menit?",
          "opts": [
            "Menghapus database setiap 5 menit",
            "Server otomatis restart saat kamu Save kode di VS Code & menampilkan pesan detail error jika terjadi kesalahan Python",
            "Memaksa browser membuka port 80",
            "Mengunci database agar tidak bisa di-edit"
          ],
          "ans": 1,
          "right": "debug=True memberikan fitur auto-reload tiap kali file .py disimpan dan menampilkan interactive traceback di browser saat ada bug.",
          "wrong": [
            "",
            "",
            "Port tetap sesuai argumen port=6001.",
            "Tidak mengunci database."
          ]
        },
        {
          "stage": "Tahap 2 • Evaluasi Dua Parameter",
          "code": {
            "file": "app.py",
            "start": 20,
            "hl": [
              2
            ],
            "lines": [
              "def evaluasi_peminjaman(durasi, kondisi):",
              "    if durasi >= 14 or kondisi == 'Koleksi Langka': return 'Prioritas Tinggi', '#DC2626'",
              "    elif 7 <= durasi <= 13:                         return 'Prioritas Sedang', '#FACC15'",
              "    return 'Prioritas Rendah', '#16A34A'"
            ]
          },
          "q": "Mahasiswa meminjam buku selama `3 hari` saja, tetapi kondisinya `'Koleksi Langka'`. Apa hasil fungsi di atas?",
          "opts": [
            "('Prioritas Tinggi', '#DC2626')",
            "('Prioritas Sedang', '#FACC15')",
            "('Prioritas Rendah', '#16A34A')",
            "Error TypeError"
          ],
          "ans": 0,
          "right": "Operator `or` bernilai True bila salah satu syarat benar: kondisi == 'Koleksi Langka' True -> langsung masuk cabang 1 ('Prioritas Tinggi', '#DC2626').",
          "wrong": [
            "",
            "3 hari tidak masuk 7-13, dan kondisi sudah memenuhi cabang 1.",
            "Koleksi Langka diprioritaskan meski durasinya singkat.",
            "Kedua parameter bertipe valid."
          ]
        },
        {
          "stage": "Tahap 2 • Perbandingan Rentang Python",
          "code": {
            "file": "app.py",
            "start": 21,
            "hl": [
              2
            ],
            "lines": [
              "if durasi >= 14 or kondisi == 'Koleksi Langka': return 'Prioritas Tinggi', '#DC2626'",
              "elif 7 <= durasi <= 13:                         return 'Prioritas Sedang', '#FACC15'"
            ]
          },
          "q": "Di file UCP 2 lama sempat ada jebakan salah ketik `elif durasi <= 7 - 5:`. Mengapa cara benar untuk rentang 7 sampai 13 adalah `7 <= durasi <= 13`?",
          "opts": [
            "Karena 7 - 5 dianggap pengurangan angka menjadi 2, sedangkan chained comparison `7 <= durasi <= 13` mengecek >= 7 dan <= 13 sekaligus",
            "Karena tanda <= hanya boleh dipakai sekali di HTML",
            "Karena durasi bertipe float",
            "Supaya angka 14 ikut termasuk"
          ],
          "ans": 0,
          "right": "Di Python, tanda '-' adalah operator aritmatika kurang! Rentang angka wajib ditulis `7 <= durasi <= 13` (atau `durasi >= 7 and durasi <= 13`).",
          "wrong": [
            "",
            "Ini kode Python, boleh dipakai beruntun.",
            "durasi di sini integer.",
            "Angka 14 masuk cabang pertama (>= 14)."
          ]
        },
        {
          "stage": "Tahap 4 • Guard 404 pada Edit",
          "code": {
            "file": "app.py",
            "start": 55,
            "hl": [
              3
            ],
            "lines": [
              "@app.route('/edit/<int:id>', methods=['GET', 'POST'])",
              "def edit(id):",
              "    conn = connectdb()",
              "    book = conn.execute('SELECT * FROM peminjaman WHERE id = ?', (id,)).fetchone()",
              "    if not book: conn.close(); return 'Buku tidak ditemukan', 404"
            ]
          },
          "q": "Baris 59 (`if not book: conn.close(); return 'Buku tidak ditemukan', 404`) fungsinya untuk apa?",
          "opts": [
            "Jika user mengakses /edit/999 yang ID-nya tidak ada, fetchone() bernilai None -> hentikan dengan pesan 404 sebelum crash di template edit.html",
            "Menghapus buku jika tidak ditemukan",
            "Memaksa pindah ke /add",
            "Mengubah buku menjadi Koleksi Langka"
          ],
          "ans": 0,
          "right": "Mencegah error `AttributeError / UndefinedError` pada {{ book.judul }} ketika hasil query fetchone() bernilai None.",
          "wrong": [
            "",
            "Query hanya SELECT, tidak menghapus apa pun.",
            "Mengembalikan respon HTTP 404 langsung.",
            "Tidak mengubah isi database."
          ]
        },
        {
          "stage": "Tahap 4 • Tombol Kembalikan",
          "code": {
            "file": "app.py",
            "start": 75,
            "hl": [
              2
            ],
            "lines": [
              "@app.route('/kembali/<int:id>')",
              "def kembali(id):",
              "    conn = connectdb()",
              "    conn.execute(\"UPDATE peminjaman SET status='Dikembalikan' WHERE id=?\", (id,))",
              "    conn.commit(); conn.close(); return redirect(url_for('index'))"
            ]
          },
          "q": "Kenapa `conn.execute(...)` pada baris 77 memakai kutip ganda di luar dan kutip tunggal untuk `'Dikembalikan'` di dalam?",
          "opts": [
            "Karena di SQL string teks wajib diapit kutip tunggal `'Dikembalikan'`, sedangkan di Python pembungkus luarnya memakai kutip ganda agar tidak bentrok",
            "Karena Flask mewajibkan kutip ganda di semua route",
            "Agar SQL menganggapnya kolom baru",
            "Karena Python tidak mendukung kutip tunggal"
          ],
          "ans": 0,
          "right": "Jika luar dan dalam sama-sama kutip tunggal, string Python akan terpotong di tengah dan menimbulkan SyntaxError.",
          "wrong": [
            "",
            "Python mendukung kutip tunggal maupun ganda.",
            "Teks di dalam '...' di SQL adalah nilai string.",
            "Python mendukung keduanya."
          ]
        },
        {
          "stage": "Tahap 5 • Pre-fill Edit Input",
          "code": {
            "file": "templates/edit.html",
            "start": 1,
            "hl": [
              2
            ],
            "lines": [
              "<form method='post'>",
              "  <input type='text' name='judul' value='{{ book.judul }}' required>",
              "  <button type='submit'>Update</button>",
              "</form>"
            ]
          },
          "q": "Jika pada form edit.html kamu lupa menulis `value='{{ book.judul }}'`, apa yang dilihat user saat membuka halaman Edit?",
          "opts": [
            "Kotak input muncul kosong sehingga user harus mengetik ulang judul buku dari awal",
            "Server error 500",
            "Judul buku otomatis terhapus dari database",
            "Tombol Update tidak bisa diklik"
          ],
          "ans": 0,
          "right": "Atribut value='{{ book.judul }}' mengisi teks lama ke dalam kotak input saat halaman Edit dibuka via GET.",
          "wrong": [
            "",
            "Tidak menimbulkan error, hanya UX form jadi kosong.",
            "DB baru berubah saat POST Update.",
            "Tombol tetap bisa diklik."
          ]
        },
        {
          "stage": "Tahap 5 • Selected pada Dropdown Edit",
          "code": {
            "file": "templates/edit.html",
            "start": 4,
            "hl": [
              2
            ],
            "lines": [
              "<select name='kondisi' required>",
              "  <option value='Sedikit Rusak' {% if book.kondisi == 'Sedikit Rusak' %}selected{% endif %}>Sedikit Rusak</option>",
              "</select>"
            ]
          },
          "q": "Apa kegunaan potongan Jinja2 `{% if book.kondisi == 'Sedikit Rusak' %}selected{% endif %}` di dalam `<option>`?",
          "opts": [
            "Mengunci dropdown agar tidak bisa diganti lagi",
            "Menampilkan pilihan dropdown yang sebelumnya tersimpan di database sudah langsung terpilih saat form Edit dibuka",
            "Menghapus opsi selain 'Sedikit Rusak'",
            "Mengirim nilai ke GET URL"
          ],
          "ans": 1,
          "right": "Berbeda dengan <input value='...'>, elemen <select> menentukan nilai terpilih lewat atribut `selected` pada tag <option> yang cocok.",
          "wrong": [
            "User tetap bisa memilih opsi lain sebelum klik Update.",
            "",
            "Opsi lain tetap ada.",
            "Form tetap memakai POST."
          ]
        },
        {
          "stage": "Tahap 5 • Tampilan Browser Card",
          "img": "assets/mp/crop_browser_card.png",
          "q": "Pada tampilan kartu Daftar Buku (`FlaskSQLite_118`) di atas, ketika tombol '+ Tambah Buku' ditekan, apa method HTTP yang dikirim browser dan fungsi apa yang merespons?",
          "opts": [
            "HTTP POST -> delete()",
            "HTTP GET -> add() mengembalikan render_template('add.html')",
            "HTTP GET -> index()",
            "HTTP POST -> edit()"
          ],
          "ans": 1,
          "right": "Klik link <a href=\"{{ url_for('add') }}\"> mengirim HTTP GET ke /add, sehingga add() menjalankan `return render_template('add.html')`.",
          "wrong": [
            "Klik link HTML <a> selalu mengirim GET.",
            "",
            "url_for('add') mengarah ke /add, bukan /.",
            "Edit dipanggil dari tombol Edit."
          ]
        },
        {
          "stage": "Tahap 4 • Cek Error Saat Edit",
          "code": {
            "file": "app.py",
            "start": 63,
            "hl": [
              2
            ],
            "lines": [
              "if not judul or not peminjam or not nim.isdigit() or not dur_s.isdigit() or not (1 <= int(dur_s) <= 30):",
              "    conn.close(); return render_template('edit.html', book=book, error='Input edit invalid!')"
            ]
          },
          "q": "Mengapa saat validasi di edit() gagal, kita tetap wajib mengirim `book=book` ke `render_template('edit.html', ...)`?",
          "opts": [
            "Karena di dalam file edit.html terdapat {{ book.judul }} dll; jika lupa kirim book=book akan muncul UndefinedError!",
            "Agar SQLite menghapus data buku lama",
            "Supaya pesan error berwarna hijau",
            "Untuk mengalihkan browser ke halaman lain"
          ],
          "ans": 0,
          "right": "Template edit.html mengakses variabel `book` untuk mengisi nilai awal form, jadi setiap render edit.html harus menyertakan book=book.",
          "wrong": [
            "",
            "Tidak menyentuh DELETE.",
            "Warna error diatur CSS.",
            "render_template tidak mengalihkan URL."
          ]
        },
        {
          "stage": "Tahap 5 • Konfirmasi Hapus JavaScript",
          "code": {
            "file": "templates/index.html",
            "start": 1,
            "hl": [
              2
            ],
            "lines": [
              "<a href=\"{{ url_for('delete', id=book.id) }}\"",
              "   onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a>"
            ]
          },
          "q": "Apa yang terjadi jika konselor menekan tombol `Cancel` pada popup `confirm('Yakin hapus data ini?')`?",
          "opts": [
            "confirm() mengembalikan False sehingga aksi link `href` dibatalkan & data TIDAK terhapus",
            "Tetap menghapus data lalu kembali ke index",
            "Membuka halaman Edit",
            "Menutup tab browser"
          ],
          "ans": 0,
          "right": "`return confirm(...)` mengembalikan True jika OK (link jalan ke /delete/id) dan False jika Cancel (browser membatalkan navigasi link).",
          "wrong": [
            "",
            "Jika False browser membatalkan perpindahan ke /delete/id.",
            "Tidak mengarah ke Edit.",
            "Tidak menutup tab."
          ]
        }
      ]
    },
    {
      "id": "bengkel",
      "num": 7,
      "badge": "KASUS #07 • FOLDER 07 (BENGKEL MOTOR)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/07 Servis Bengkel Motor",
      "title": "Antrean Servis Bengkel Motor",
      "source": "Servis Bengkel Motor",
      "color": "#c2410c",
      "targetMin": 35,
      "story": "Bengkel motor membutuhkan aplikasi web berbasis Flask + SQLite untuk mencatat kendaraan pelanggan yang masuk, mengklasifikasikan tingkat urgensi pengerjaan dari skala kerusakan dan jenis servis, mencatat estimasi biaya ke database, dan melacak pekerjaan mekanik hingga selesai.",
      "schema": "CREATE TABLE IF NOT EXISTS servis (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    plat TEXT NOT NULL,\n    pemilik TEXT NOT NULL,\n    jenis TEXT NOT NULL,\n    kerusakan INTEGER NOT NULL,\n    biaya INTEGER NOT NULL,\n    kategori TEXT NOT NULL,\n    warna TEXT NOT NULL,\n    status TEXT NOT NULL\n);",
      "reqs": [
        "1) Plat Nomor Kendaraan (input text, otomatis uppercase saat disimpan)",
        "2) Nama Pemilik (input text)",
        "3) Jenis Servis (dropdown <select>: 'Ganti Oli', 'Servis Ringan', 'Tune Up', 'Turun Mesin')",
        "4) Tingkat Kerusakan skala 1 - 10 (input bilangan bulat)",
        "5) Estimasi Biaya dalam Rupiah (input bilangan bulat >= 10000) Rancang fungsi cek_urgensi_servis(kerusakan, jenis) yang mengembalikan 2 nilai sekaligus (kategori_servis, kode_warna):",
        "**Aturan:** 1. Jika kerusakan >= 8 or jenis == 'Turun Mesin' -> ('Servis Berat', '#DC2626')    [Merah]",
        "**Aturan:** 2. Jika 5 <= kerusakan <= 7 or jenis == 'Tune Up' -> ('Servis Sedang', '#FACC15') [Kuning]",
        "**Aturan:** 3. Selain itu -> ('Servis Ringan', '#16A34A')                                     [Hijau]",
        "- Plat nomor dan nama pemilik tidak boleh kosong (panjang plat min 4 karakter).",
        "- Jenis servis wajib dipilih dari dropdown.",
        "- Tingkat kerusakan wajib bilangan bulat 1 - 10.",
        "- Estimasi biaya wajib bilangan bulat >= 10000.",
        "- Status awal 'Dikerjakan'; tombol Selesai (/selesai/<int:id>) mengubah status menjadi 'Selesai'.",
        "- Sediakan pencarian Plat Nomor, Edit data biaya/keluhan, dan Hapus."
      ],
      "steps": [
        "Tahap 1 — Buka folder `07 Servis Bengkel Motor`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `servis`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def cek_urgensi_servis(kerusakan, jenis):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, dan tombol 1-klik `/selesai/<int:id>` (ubah status -> 'Selesai'), lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"bengkel.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS servis (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            plat TEXT NOT NULL,\n            pemilik TEXT NOT NULL,\n            jenis TEXT NOT NULL,\n            kerusakan INTEGER NOT NULL,\n            biaya INTEGER NOT NULL,\n            kategori TEXT NOT NULL,\n            warna TEXT NOT NULL,\n            status TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef cek_urgensi_servis(kerusakan, jenis):\n    if kerusakan >= 8 or jenis == \"Turun Mesin\":\n        return \"Servis Berat\", \"#DC2626\"\n    elif 5 <= kerusakan <= 7 or jenis == \"Tune Up\":\n        return \"Servis Sedang\", \"#FACC15\"\n    else:\n        return \"Servis Ringan\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        plat = request.form.get(\"plat\", \"\").strip().upper()\n        pemilik = request.form.get(\"pemilik\", \"\").strip()\n        jenis = request.form.get(\"jenis\", \"\").strip()\n        rusak_s = request.form.get(\"kerusakan\", \"\").strip()\n        biaya_s = request.form.get(\"biaya\", \"\").strip()\n\n        if len(plat) < 4 or not pemilik:\n            return None, \"Plat nomor (min 4 karakter) & nama pemilik wajib diisi!\"\n        if jenis not in (\"Ganti Oli\", \"Servis Ringan\", \"Tune Up\", \"Turun Mesin\"):\n            return None, \"Jenis servis wajib dipilih!\"\n        try:\n            kerusakan = int(rusak_s)\n            if not (1 <= kerusakan <= 10):\n                return None, \"Tingkat kerusakan harus bulat 1 - 10!\"\n        except ValueError:\n            return None, \"Tingkat kerusakan harus bulat 1 - 10!\"\n        if not biaya_s.isdigit() or int(biaya_s) < 10000:\n            return None, \"Estimasi biaya wajib angka bulat minimal Rp 10.000!\"\n        biaya = int(biaya_s)\n\n        kategori, warna = cek_urgensi_servis(kerusakan, jenis)\n        status = existing[\"status\"] if existing else \"Dikerjakan\"\n        return (plat, pemilik, jenis, kerusakan, biaya, kategori, warna, status), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM servis WHERE plat LIKE ? OR pemilik LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM servis ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM servis WHERE status = 'Dikerjakan'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO servis (plat, pemilik, jenis, kerusakan, biaya, kategori, warna, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM servis WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE servis SET plat = ?, pemilik = ?, jenis = ?, kerusakan = ?, biaya = ?, kategori = ?, warna = ?, status = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n@app.route(\"/selesai/<int:id>\")\ndef selesai(id):\n    conn = connectdb()\n    conn.execute(\"UPDATE servis SET status = 'Selesai' WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM servis WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.plat }}</td><td>{{ r.pemilik }}</td><td>{{ r.jenis }}</td><td>{{ r.kerusakan }}</td><td>{{ r.biaya }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.kategori }}</span></td><td>{{ r.status }}</td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> {% if r.status != 'Selesai' %}<a href=\"{{ url_for('selesai', id=r.id) }}\" class='btn ok'>Selesai</a>{% endif %} <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"9\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Plat Nomor:</label>\n        <input type=\"text\" name=\"plat\" value=\"{{ form.get('plat', '') }}\" placeholder=\"Minimal 4 karakter\" required>\n        <label>Nama Pemilik:</label>\n        <input type=\"text\" name=\"pemilik\" value=\"{{ form.get('pemilik', '') }}\" placeholder=\"Nama pemilik\" required>\n        <label>Jenis Servis:</label>\n        <select name=\"jenis\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Ganti Oli\" {% if (form.get(\"jenis\")) == 'Ganti Oli' %}selected{% endif %}>Ganti Oli</option>\n            <option value=\"Servis Ringan\" {% if (form.get(\"jenis\")) == 'Servis Ringan' %}selected{% endif %}>Servis Ringan</option>\n            <option value=\"Tune Up\" {% if (form.get(\"jenis\")) == 'Tune Up' %}selected{% endif %}>Tune Up</option>\n            <option value=\"Turun Mesin\" {% if (form.get(\"jenis\")) == 'Turun Mesin' %}selected{% endif %}>Turun Mesin</option>\n        </select>\n        <label>Tingkat Kerusakan (1-10):</label>\n        <input type=\"number\" name=\"kerusakan\" value=\"{{ form.get('kerusakan', '') }}\" min=\"1\" max=\"10\" required>\n        <label>Estimasi Biaya (Rp >=10000):</label>\n        <input type=\"number\" name=\"biaya\" value=\"{{ form.get('biaya', '') }}\" min=\"10000\" required>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"jenis\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Ganti Oli\" {% if (row.jenis) == 'Ganti Oli' %}selected{% endif %}>Ganti Oli</option>\n            <option value=\"Servis Ringan\" {% if (row.jenis) == 'Servis Ringan' %}selected{% endif %}>Servis Ringan</option>\n            <option value=\"Tune Up\" {% if (row.jenis) == 'Tune Up' %}selected{% endif %}>Tune Up</option>\n            <option value=\"Turun Mesin\" {% if (row.jenis) == 'Turun Mesin' %}selected{% endif %}>Turun Mesin</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 1 • Normalisasi Plat Kapital",
          "q": "Mengapa di `proses_input()` Bengkel Motor kita menulis `plat = request.form.get('plat', '').strip().upper()`?",
          "opts": [
            "Agar ketikan `'ab 1234 xy'` otomatis dirapikan dan disimpan konsisten menjadi huruf besar `'AB 1234 XY'`",
            "Supaya angka plat ikut hilang",
            "Karena SQLite melarang huruf kecil",
            "Untuk mengecek biaya servis"
          ],
          "ans": 0,
          "right": "`.strip()` membuang spasi luar dan `.upper()` menyeragamkan plat nomor menjadi huruf kapital.",
          "wrong": [
            "",
            "Angka tetap utuh saat `.upper()`.",
            "SQLite boleh simpan huruf kecil.",
            "Biaya divalidasi terpisah."
          ],
          "code": {
            "file": "app.py",
            "start": 38,
            "hl": [
              1
            ],
            "lines": [
              "plat = request.form.get(\"plat\", \"\").strip().upper()"
            ]
          }
        },
        {
          "stage": "Tahap 2 • Aturan Servis Berat",
          "q": "Motor masuk bengkel dengan `kerusakan = 3` (ringan), tetapi jenis servis yang dipilih `'Turun Mesin'`. Apa kategori & warna keluarannya?",
          "opts": [
            "'Servis Berat', '#DC2626'",
            "'Servis Sedang', '#FACC15'",
            "'Servis Ringan', '#16A34A'",
            "Error karena kerusakan < 5"
          ],
          "ans": 0,
          "right": "Operator `or` membuat syarat kanan `jenis == 'Turun Mesin'` langsung True -> `'Servis Berat', '#DC2626'`.",
          "wrong": [
            "",
            "Turun Mesin otomatis kategori Berat.",
            "Meski kerusakan 3, Turun Mesin diprioritaskan Berat.",
            "Skala 1-10 valid semua."
          ],
          "code": {
            "file": "app.py",
            "start": 28,
            "hl": [
              2
            ],
            "lines": [
              "def cek_urgensi_servis(kerusakan, jenis):",
              "    if kerusakan >= 8 or jenis == \"Turun Mesin\": return \"Servis Berat\", \"#DC2626\"",
              "    elif 5 <= kerusakan <= 7 or jenis == \"Tune Up\": return \"Servis Sedang\", \"#FACC15\"",
              "    return \"Servis Ringan\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi Biaya >= 0",
          "q": "Jika petugas kasir bengkel salah ketik `biaya = '-50000'` (negatif) atau `'gratis'`, apa respon fungsi `proses_input()`?",
          "opts": [
            "Menolak simpan dan mengembalikan error 'Estimasi biaya dan skala kerusakan harus valid!'",
            "Menyimpan biaya 0 rupiah",
            "Memotong tagihan lain Rp 50.000",
            "Crash DivisionByZeroError"
          ],
          "ans": 0,
          "right": "`int('-50000')` masuk syarat `not (biaya >= 0)`, sedangkan `'gratis'` memicu `ValueError` — keduanya dihentikan sebelum INSERT.",
          "wrong": [
            "",
            "Tidak pernah menyimpan angka negatif.",
            "Tidak memengaruhi baris lain.",
            "Tidak ada pembagian."
          ],
          "code": {
            "file": "app.py",
            "start": 46,
            "hl": [
              2,
              3
            ],
            "lines": [
              "try:",
              "    kerusakan = int(rusak_s); biaya = int(biaya_s)",
              "    if not (1 <= kerusakan <= 10) or biaya < 0:",
              "        return None, \"Skala kerusakan 1-10 dan biaya >= 0!\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Status Awal Dikerjakan",
          "q": "Ketika data servis motor baru disimpan lewat `/add`, apa isi kolom `status` awalnya?",
          "opts": [
            "'Dikerjakan'",
            "'Selesai'",
            "'Belum Diambil'",
            "Kosong NULL"
          ],
          "ans": 0,
          "right": "Pekerjaan bengkel yang baru didaftarkan langsung diberi `status = 'Dikerjakan'` saat `existing` adalah None.",
          "wrong": [
            "",
            "Berubah menjadi 'Selesai' setelah klik tombol Selesai.",
            "Itu untuk kasus Lost & Found.",
            "Kolom status bertipe TEXT NOT NULL."
          ],
          "code": {
            "file": "app.py",
            "start": 56,
            "hl": [
              2
            ],
            "lines": [
              "kategori, warna = cek_urgensi_servis(kerusakan, jenis)",
              "status = existing[\"status\"] if existing else \"Dikerjakan\"",
              "return (plat, pemilik, jenis, kerusakan, biaya, kategori, warna, status), None"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Aksi Cepat /selesai/<int:id>",
          "q": "Apa beda klik tombol hijau `'Selesai'` (`/selesai/1`) dengan klik `'Edit'` (`/edit/1`) di tabel Bengkel?",
          "opts": [
            "'/selesai/1' langsung 1-klik mengubah status='Selesai' tanpa buka form; '/edit/1' membuka form edit keluhan/biaya",
            "Keduanya menghapus motor dari database",
            "'/selesai/1' menaikkan biaya servis 10%",
            "Tidak ada perbedaan"
          ],
          "ans": 0,
          "right": "Memisahkan tombol aksi cepat `/selesai/<id>` memudahkan mekanik menyelesaikan antrean cukup 1 klik saja.",
          "wrong": [
            "",
            "Hapus itu `/delete/<id>`.",
            "Biaya tidak diubah.",
            "Route dan fungsinya jelas berbeda."
          ],
          "code": {
            "file": "app.py",
            "start": 112,
            "hl": [
              1,
              3
            ],
            "lines": [
              "@app.route(\"/selesai/<int:id>\")",
              "def selesai(id):",
              "    conn = connectdb()",
              "    conn.execute(\"UPDATE servis SET status = 'Selesai' WHERE id = ?\", (id,))",
              "    conn.commit(); conn.close(); return redirect(url_for(\"index\"))"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Ringkasan Antrean Mekanik",
          "q": "Pada halaman utama Bengkel, teks `'Motor Sedang Dikerjakan: 3'` dihitung dengan query SQL...",
          "opts": [
            "SELECT COUNT(*) FROM servis WHERE status = 'Dikerjakan'",
            "SELECT SUM(biaya) FROM servis",
            "SELECT * FROM servis",
            "SELECT COUNT(*) FROM servis"
          ],
          "ans": 0,
          "right": "Filter `WHERE status = 'Dikerjakan'` membuat motor yang sudah Selesai tidak ikut terhitung sebagai antrean aktif.",
          "wrong": [
            "",
            "Itu menghitung total omzet Rp.",
            "Itu mengambil semua baris untuk tabel.",
            "Tanpa WHERE, motor yang sudah Selesai ikut dihitung."
          ],
          "code": {
            "file": "app.py",
            "start": 72,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COUNT(*) FROM servis WHERE status = 'Dikerjakan'\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Pencarian Plat / Pemilik",
          "q": "Bagaimana cara kasir mencari motor berdasarkan Plat Nomor ATAU Nama Pemilik lewat bar pencarian?",
          "opts": [
            "Mengetik kata kunci di kotak Cari -> dikirim lewat GET `?q=...` -> `WHERE plat LIKE ? OR pemilik LIKE ?`",
            "Mengirim POST ke /delete",
            "Membuka halaman /edit",
            "Mengubah app.py langsung"
          ],
          "ans": 0,
          "right": "Pencarian multi-kolom (`OR`) memudahkan kasir mengetik potongan plat `'AB'` atau nama `'Andi'` pada kotak yang sama.",
          "wrong": [
            "",
            "POST delete menghapus data.",
            "Edit mengubah 1 record.",
            "Pencarian dinamis tanpa edit kode."
          ],
          "code": {
            "file": "app.py",
            "start": 65,
            "hl": [
              2
            ],
            "lines": [
              "if q:",
              "    rows = conn.execute(\"SELECT * FROM servis WHERE plat LIKE ? OR pemilik LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Mempertahankan Pilihan Jenis Servis saat Edit",
          "q": "Di `templates/edit.html`, bagian kode mana yang memastikan opsi `'Tune Up'` langsung terpilih otomatis saat membuka halaman Edit?",
          "opts": [
            "{% if (row.jenis) == 'Tune Up' %}selected{% endif %}",
            "value='{{ row.jenis }}'",
            "required='Tune Up'",
            "{{ url_for('edit') }}"
          ],
          "ans": 0,
          "right": "Elemen `<select>` tidak memakai `value=...` di tag select, melainkan atribut `selected` pada `<option>` yang nilainya cocok dengan `row.jenis`.",
          "wrong": [
            "",
            "`value=` hanya bekerja di `<input>`.",
            "Tidak ada atribut seperti itu.",
            "Itu hanya untuk URL form/link."
          ],
          "code": {
            "file": "templates/edit.html",
            "start": 18,
            "hl": [
              2,
              3
            ],
            "lines": [
              "<select name=\"jenis\" required>",
              "    <option value=\"Servis Ringan\" {% if (row.jenis) == 'Servis Ringan' %}selected{% endif %}>Servis Ringan</option>",
              "    <option value=\"Tune Up\" {% if (row.jenis) == 'Tune Up' %}selected{% endif %}>Tune Up</option>"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Konfirmasi Sebelum Hapus",
          "q": "Jika mekanik tidak sengaja mengklik tombol merah `'Hapus'` lalu menekan `'Cancel'` pada kotak dialog browser, apa yang terjadi?",
          "opts": [
            "`onclick=\"return confirm(...)\"` mengembalikan False sehingga link `/delete/<id>` batal dikunjungi & data aman",
            "Data tetap terhapus setengah",
            "Server menutup terminal",
            "Motor otomatis jadi 'Selesai'"
          ],
          "ans": 0,
          "right": "`return confirm(...)` di HTML bertindak sebagai konfirmasi terakhir di sisi browser sebelum berpindah ke route `/delete/<id>`.",
          "wrong": [
            "",
            "Route `/delete` sama sekali tidak dipanggil.",
            "Server tidak terpengaruh.",
            "Status tidak berubah."
          ],
          "code": {
            "file": "templates/index.html",
            "start": 27,
            "hl": [
              1
            ],
            "lines": [
              "<a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a>"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Panjang Plat Minimal",
          "q": "Mengapa di validasi plat kita mengecek `len(plat) < 3`?",
          "opts": [
            "Menolak input kosong `''` maupun plat terlalu singkat seperti `'A'` atau `'12'`",
            "Membatasi plat maksimal 3 huruf",
            "Menghapus angka dari plat",
            "Memaksa plat jadi huruf kecil"
          ],
          "ans": 0,
          "right": "`len(plat) < 3` memastikan plat minimal punya 3 karakter valid setelah spasi pinggir dibuang `.strip()`.",
          "wrong": [
            "",
            "Minimal 3 karakter, bukan maksimal.",
            "Tidak menghapus angka.",
            "`.upper()` membuat huruf besar."
          ],
          "code": {
            "file": "app.py",
            "start": 42,
            "hl": [
              1
            ],
            "lines": [
              "if len(plat) < 3 or not pemilik:",
              "    return None, \"Plat nomor (min 3 karakter) dan nama pemilik wajib diisi!\""
            ]
          }
        }
      ]
    },
    {
      "id": "nilai",
      "num": 8,
      "badge": "KASUS #08 • FOLDER 08 (NILAI BOBOT)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/08 Penilaian Kelulusan Mahasiswa",
      "title": "Rekap Nilai & Predikat Kelulusan",
      "source": "Rekap Nilai & Grade",
      "color": "#7c3aed",
      "targetMin": 35,
      "story": "Dosen pengampu praktikum ingin membuat aplikasi web Flask + SQLite untuk menginput nilai komponen mahasiswa (Tugas, UTS, UAS), menghitung nilai akhir berbobot secara otomatis, menentukan grade serta warna status kelulusan dengan aturan bertingkat, lalu menyimpannya ke database.",
      "schema": "CREATE TABLE IF NOT EXISTS nilai (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama TEXT NOT NULL,\n    nim TEXT NOT NULL,\n    matkul TEXT NOT NULL,\n    tugas REAL NOT NULL,\n    uts REAL NOT NULL,\n    uas REAL NOT NULL,\n    akhir REAL NOT NULL,\n    grade TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama Mahasiswa (input text)",
        "2) NIM (input text)",
        "3) Mata Kuliah (dropdown <select>: 'Pemrograman Multiplatform', 'Pengembangan Aplikasi Mobile', 'Basis Data')",
        "4) Nilai Tugas (0 - 100)",
        "5) Nilai UTS (0 - 100)",
        "6) Nilai UAS (0 - 100) Hitung nilai_akhir = round(0.30*tugas + 0.30*uts + 0.40*uas, 2), lalu buat fungsi tentukan_grade(akhir) yang mengembalikan 2 nilai sekaligus (label_grade, kode_warna):",
        "**Aturan:** 1. Jika akhir >= 80 -> ('A - Lulus Memuaskan', '#16A34A') [Hijau]",
        "**Aturan:** 2. Jika akhir >= 65 -> ('B/C - Lulus Cukup', '#FACC15')   [Kuning]",
        "**Aturan:** 3. Jika akhir < 65  -> ('D/E - Tidak Lulus', '#DC2626')   [Merah]",
        "- Nama tidak kosong & tanpa angka; NIM wajib angka 5 - 15 digit.",
        "- Mata kuliah wajib dipilih dari dropdown.",
        "- Nilai Tugas, UTS, dan UAS masing-masing wajib angka 0 - 100.",
        "- Hentikan simpan jika ada nilai < 0 atau > 100 atau bukan angka.",
        "- Saat /edit/<int:id>, nilai_akhir dan label_grade WAJIB dihitung ulang otomatis!",
        "- Tampilkan rata-rata kelas atau jumlah mahasiswa Lulus di atas tabel pada halaman '/'."
      ],
      "steps": [
        "Tahap 1 — Buka folder `08 Penilaian Kelulusan Mahasiswa`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `nilai`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def tentukan_grade(akhir):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"nilai_kuliah.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS nilai (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            nama TEXT NOT NULL,\n            nim TEXT NOT NULL,\n            matkul TEXT NOT NULL,\n            tugas REAL NOT NULL,\n            uts REAL NOT NULL,\n            uas REAL NOT NULL,\n            akhir REAL NOT NULL,\n            grade TEXT NOT NULL,\n            warna TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef tentukan_grade(akhir):\n    if akhir >= 80:\n        return \"A - Lulus Memuaskan\", \"#16A34A\"\n    elif akhir >= 65:\n        return \"B/C - Lulus Cukup\", \"#FACC15\"\n    else:\n        return \"D/E - Tidak Lulus\", \"#DC2626\"\n\n\ndef proses_input(existing=None):\n        nama = request.form.get(\"nama\", \"\").strip()\n        nim = request.form.get(\"nim\", \"\").strip()\n        matkul = request.form.get(\"matkul\", \"\").strip()\n        t_s = request.form.get(\"tugas\", \"\").strip().replace(\",\", \".\")\n        m_s = request.form.get(\"uts\", \"\").strip().replace(\",\", \".\")\n        f_s = request.form.get(\"uas\", \"\").strip().replace(\",\", \".\")\n\n        if not nama or any(c.isdigit() for c in nama):\n            return None, \"Nama wajib diisi dan tanpa angka!\"\n        if not nim.isdigit() or not (5 <= len(nim) <= 15):\n            return None, \"NIM wajib angka 5 - 15 digit!\"\n        if matkul not in (\"Pemrograman Multiplatform\", \"Pengembangan Aplikasi Mobile\", \"Basis Data\"):\n            return None, \"Mata kuliah wajib dipilih!\"\n        try:\n            tugas = float(t_s); uts = float(m_s); uas = float(f_s)\n            if not all(0.0 <= x <= 100.0 for x in (tugas, uts, uas)):\n                return None, \"Nilai Tugas, UTS, dan UAS wajib 0 - 100!\"\n        except ValueError:\n            return None, \"Nilai Tugas, UTS, dan UAS harus berupa angka!\"\n\n        akhir = round(0.30 * tugas + 0.30 * uts + 0.40 * uas, 2)\n        grade, warna = tentukan_grade(akhir)\n        return (nama, nim, matkul, tugas, uts, uas, akhir, grade, warna), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM nilai WHERE nama LIKE ? OR nim LIKE ? OR matkul LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM nilai ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM nilai WHERE akhir >= 65\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO nilai (nama, nim, matkul, tugas, uts, uas, akhir, grade, warna) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM nilai WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE nilai SET nama = ?, nim = ?, matkul = ?, tugas = ?, uts = ?, uas = ?, akhir = ?, grade = ?, warna = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM nilai WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.nama }}</td><td>{{ r.nim }}</td><td>{{ r.matkul }}</td><td>{{ r.tugas }}</td><td>{{ r.uts }}</td><td>{{ r.uas }}</td><td>{{ r.akhir }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.grade }}</span></td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"10\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Nama Mahasiswa:</label>\n        <input type=\"text\" name=\"nama\" value=\"{{ form.get('nama', '') }}\" placeholder=\"Nama lengkap\" required>\n        <label>NIM:</label>\n        <input type=\"text\" name=\"nim\" value=\"{{ form.get('nim', '') }}\" placeholder=\"5-15 digit angka\" required>\n        <label>Mata Kuliah:</label>\n        <select name=\"matkul\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Pemrograman Multiplatform\" {% if (form.get(\"matkul\")) == 'Pemrograman Multiplatform' %}selected{% endif %}>Pemrograman Multiplatform</option>\n            <option value=\"Pengembangan Aplikasi Mobile\" {% if (form.get(\"matkul\")) == 'Pengembangan Aplikasi Mobile' %}selected{% endif %}>Pengembangan Aplikasi Mobile</option>\n            <option value=\"Basis Data\" {% if (form.get(\"matkul\")) == 'Basis Data' %}selected{% endif %}>Basis Data</option>\n        </select>\n        <label>Nilai Tugas (0-100):</label>\n        <input type=\"text\" name=\"tugas\" value=\"{{ form.get('tugas', '') }}\" placeholder=\"0-100\" required>\n        <label>Nilai UTS (0-100):</label>\n        <input type=\"text\" name=\"uts\" value=\"{{ form.get('uts', '') }}\" placeholder=\"0-100\" required>\n        <label>Nilai UAS (0-100):</label>\n        <input type=\"text\" name=\"uas\" value=\"{{ form.get('uas', '') }}\" placeholder=\"0-100\" required>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"matkul\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Pemrograman Multiplatform\" {% if (row.matkul) == 'Pemrograman Multiplatform' %}selected{% endif %}>Pemrograman Multiplatform</option>\n            <option value=\"Pengembangan Aplikasi Mobile\" {% if (row.matkul) == 'Pengembangan Aplikasi Mobile' %}selected{% endif %}>Pengembangan Aplikasi Mobile</option>\n            <option value=\"Basis Data\" {% if (row.matkul) == 'Basis Data' %}selected{% endif %}>Basis Data</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 2 • Urutan Kondisi if-elif",
          "code": {
            "file": "app.py",
            "start": 20,
            "hl": [
              2,
              3,
              4
            ],
            "lines": [
              "def tentukan_grade(akhir):",
              "    if akhir >= 80:   return 'A - Lulus Memuaskan', '#16A34A'",
              "    elif akhir >= 65: return 'B/C - Lulus Cukup', '#FACC15'",
              "    return 'D/E - Tidak Lulus', '#DC2626'"
            ]
          },
          "q": "Seorang mahasiswa memperoleh `akhir = 85`. Mengapa jika `if akhir >= 65:` diletakkan paling atas sebelum `>= 80`, hasilnya menjadi salah?",
          "opts": [
            "Karena 85 >= 65 bernilai True sehingga langsung masuk B/C dan cabang >= 80 di bawahnya tidak pernah diperiksa!",
            "Karena Python melarang membandingkan angka 80",
            "Karena `round()` selalu membulatkan 85 ke 65",
            "Karena warna kuning hanya berlaku di HTML"
          ],
          "ans": 0,
          "right": "Di if-elif berurutan, kondisi terbesar (>= 80) harus selalu di posisi teratas agar tidak 'ketelan' syarat >= 65.",
          "wrong": [
            "",
            "Bebas membandingkan angka.",
            "round(x, 2) membulatkan 2 desimal.",
            "Kode hex disimpan ke DB."
          ]
        },
        {
          "stage": "Tahap 3 • Validasi all() Python",
          "code": {
            "file": "app.py",
            "start": 40,
            "hl": [
              2
            ],
            "lines": [
              "assert nama and not any(c.isdigit() for c in nama) and nim.isdigit() and 5 <= len(nim) <= 15",
              "assert matkul and all(0 <= x <= 100 for x in (t, m, f))"
            ]
          },
          "q": "Jika `tugas = 80`, `uts = 90`, `uas = 105` (melebihi 100), bagaimana hasil `all(0 <= x <= 100 for x in (t, m, f))`?",
          "opts": [
            "True karena tugas & uts valid",
            "False karena ada 1 nilai (105) di luar 0-100, sehingga assert gagal & simpan dibatalkan",
            "Menghitung rata-rata 91.6",
            "Memotong 105 menjadi 100"
          ],
          "ans": 1,
          "right": "all(...) mengembalikan False begitu salah satu elemen di tuple (t, m, f) tidak memenuhi 0 <= x <= 100.",
          "wrong": [
            "all() menuntut SEMUA elemen True (beda dengan any()).",
            "",
            "Bukan rata-rata.",
            "Tidak memotong nilai."
          ]
        },
        {
          "stage": "Tahap 2 • Rumus Pembobotan & round()",
          "code": {
            "file": "app.py",
            "start": 46,
            "hl": [
              1
            ],
            "lines": [
              "akhir = round(0.30 * t + 0.30 * m + 0.40 * f, 2)",
              "grade, warna = tentukan_grade(akhir)"
            ]
          },
          "q": "Jika `t = 80`, `m = 70`, `f = 90`, berapa nilai `akhir` dan `grade`?",
          "opts": [
            "80.0 -> 'B/C - Lulus Cukup'",
            "81.0 -> 'A - Lulus Memuaskan'",
            "78.0 -> 'B/C - Lulus Cukup'",
            "64.0 -> 'D/E - Tidak Lulus'"
          ],
          "ans": 1,
          "right": "0.3*80 (24) + 0.3*70 (21) + 0.4*90 (36) = 81.0. Karena 81.0 >= 80 -> 'A - Lulus Memuaskan'.",
          "wrong": [
            "80 juga >= 80 (A), namun hitungannya 81.0.",
            "",
            "Salah hitung bobot.",
            "Jauh di atas 65."
          ]
        },
        {
          "stage": "Tahap 4 • SQLite Filter Angka >=",
          "code": {
            "file": "app.py",
            "start": 29,
            "hl": [
              1
            ],
            "lines": [
              "lulus = conn.execute('SELECT COUNT(*) FROM nilai WHERE akhir >= 65').fetchone()[0]"
            ]
          },
          "q": "Apa kegunaan klausa `WHERE akhir >= 65` pada query COUNT(*) di atas?",
          "opts": [
            "Menghapus nilai mahasiswa di bawah 65",
            "Menghitung hanya mahasiswa yang nilai akhirnya minimal 65 (lulus) untuk ditampilkan di ringkasan dashboard",
            "Mengurutkan nilai dari terbesar ke 65",
            "Mengubah batas grade A menjadi 65"
          ],
          "ans": 1,
          "right": "Menyaring baris pada perhitungan COUNT(*) sehingga hanya baris dengan akhir >= 65 yang dihitung.",
          "wrong": [
            "SELECT tidak pernah menghapus data.",
            "",
            "Pengurutan memakai ORDER BY.",
            "Batas grade diatur di fungsi tentukan_grade()."
          ]
        },
        {
          "stage": "Tahap 5 • Jinja2 {% else %} Pada Kosong",
          "code": {
            "file": "templates/index.html",
            "start": 1,
            "hl": [
              4
            ],
            "lines": [
              "{% for r in rows %}",
              "  <tr><td>{{ r.nim }}</td><td>{{ r.nama }}</td><td>{{ r.akhir }}</td><td>{{ r.grade }}</td></tr>",
              "{% else %}",
              "  <tr><td colspan='4' style='text-align:center'>Belum ada nilai mahasiswa.</td></tr>",
              "{% endfor %}"
            ]
          },
          "q": "Pada baris 4, apa fungsi atribut HTML `colspan='4'` di dalam tabel kosong?",
          "opts": [
            "Menggabungkan 4 kolom tabel menjadi 1 sel lebar agar tulisan 'Belum ada nilai mahasiswa' rapi di tengah",
            "Membuat 4 baris tambahan secara otomatis",
            "Mengulang teks sebanyak 4 kali",
            "Membatasi input hanya 4 huruf"
          ],
          "ans": 0,
          "right": "Karena tabel punya 4 kolom (NIM, Nama, Akhir, Grade), colspan='4' menggabungkan ke-4 kolom pada baris placeholder kosong tersebut.",
          "wrong": [
            "",
            "Menggabungkan kolom, bukan menambah baris.",
            "Menampilkan teks 1 kali.",
            "colspan adalah atribut tata letak tabel HTML."
          ]
        },
        {
          "stage": "Tahap 3 • Error Input Huruf di Float",
          "code": {
            "file": "app.py",
            "start": 39,
            "hl": [
              2
            ],
            "lines": [
              "try:",
              "    t = float(request.form.get('tugas','').strip().replace(',','.'))",
              "except (ValueError, AssertionError):",
              "    return render_template('add.html', error='Nilai 0-100 wajib valid!')"
            ]
          },
          "q": "Jika user mengisi `tugas = 'bagus'` lalu submit form, blok kode mana yang menangkap errornya?",
          "opts": [
            "Blok `AssertionError`",
            "Blok `ValueError` karena float('bagus') gagal mengonversi huruf menjadi angka",
            "Blok SQLite `OperationalError`",
            "Error tidak tertangkap sehingga muncul crash 500"
          ],
          "ans": 1,
          "right": "float('bagus') gagal parsing angka dan langsung melempar ValueError yang tertangkap `except (ValueError, AssertionError):`.",
          "wrong": [
            "AssertionError terjadi bila angka berhasil diparse namun melanggar `assert 0 <= x <= 100`.",
            "",
            "Tidak mencapai SQLite.",
            "Sudah aman di dalam blok try-except."
          ]
        },
        {
          "stage": "Tahap 4 • Edit Menghitung Ulang",
          "img": "assets/mp/crop_logic_rules.png",
          "q": "Dalam fungsi aturan bertingkat seperti sorotan kode di atas, apa kesalahan fatal yang sering dibuat saat menulis route `/edit/<int:id>` pada kasus Nilai atau Klinik?",
          "opts": [
            "Lupa memanggil ulang fungsi tentukan_grade() / prediksi() sebelum UPDATE sehingga skor/grade di database jadi tidak cocok dengan nilai barunya",
            "Memakai method POST pada form edit",
            "Menggunakan WHERE id = ?",
            "Menutup koneksi dengan conn.close()"
          ],
          "ans": 0,
          "right": "Setiap kali nilai komponen diubah di /edit/<id>, fungsi penentu grade/risiko WAJIB dipanggil lagi agar kolom akhir/grade ikut terupdate.",
          "wrong": [
            "",
            "Edit POST sudah benar.",
            "WHERE id = ? wajib agar tidak mengupdate semua baris.",
            "conn.close() praktik yang tepat."
          ]
        },
        {
          "stage": "Tahap 2 • Tipe Data round(..., 2)",
          "code": {
            "file": "app.py",
            "start": 46,
            "hl": [
              1
            ],
            "lines": [
              "akhir = round(0.30 * 81 + 0.30 * 73 + 0.40 * 88, 2)"
            ]
          },
          "q": "Apa kegunaan argumen angka `, 2` pada fungsi `round(..., 2)`?",
          "opts": [
            "Mengalikan nilai akhir dengan 2",
            "Membulatkan hasil desimal agar tampil rapi maksimal 2 angka di belakang koma (mencegah angka float panjang seperti 81.4000000001)",
            "Membagi nilai menjadi 2 bagian",
            "Mengambil 2 baris data teratas"
          ],
          "ans": 1,
          "right": "Aritmatika float biner terkadang menghasilkan ekor '.400000000001'. `round(..., 2)` merapikannya jadi maksimal 2 angka di belakang koma.",
          "wrong": [
            "",
            "",
            "Itu pembagian /.",
            "Itu SQL LIMIT 2."
          ]
        },
        {
          "stage": "Tahap 1 • Apa Itu Tuple Exception",
          "code": {
            "file": "app.py",
            "start": 44,
            "hl": [
              1
            ],
            "lines": [
              "except (ValueError, AssertionError):",
              "    return render_template('add.html', error='Input invalid!')"
            ]
          },
          "q": "Mengapa `except` pada baris tersebut menulis `(ValueError, AssertionError)` di dalam tanda kurung?",
          "opts": [
            "Untuk menangkap dua jenis error sekaligus (gagal konversi float/int ATAU gagal pengecekan rentang assert) dengan 1 blok penanganan",
            "Karena Flask mewajibkan minimal 2 exception di setiap fungsi",
            "Agar error dikirim ke database",
            "Supaya Python mengulang input otomatis"
          ],
          "ans": 0,
          "right": "Satu tuple di `except (...)` memungkinkan kita menangani gagal parsing angka (ValueError) maupun gagal syarat rentang (AssertionError) secara seragam.",
          "wrong": [
            "",
            "Boleh 1 exception saja jika tidak memakai assert.",
            "Hanya merender pesan error HTML.",
            "Tidak mengulang otomatis."
          ]
        },
        {
          "stage": "Tahap 5 • Koneksi Form Tugas To-Do",
          "code": {
            "file": "app.py",
            "start": 1,
            "hl": [
              2
            ],
            "lines": [
              "if sisa_hari <= 2 or (sisa_hari <= 4 and kesulitan == 'Sulit'):",
              "    return 'Kerjakan Sekarang!', '#DC2626'"
            ]
          },
          "q": "Pada variasi studi kasus **To-Do Tugas Kuliah** (Folder 15), jika `sisa_hari = 3` dan `kesulitan = 'Sulit'`, apa hasilnya berdasarkan kode di atas?",
          "opts": [
            "'Kerjakan Sekarang!' (#DC2626)",
            "'Segera Cicil' (#FACC15)",
            "'Masih Terkendali' (#16A34A)",
            "False"
          ],
          "ans": 0,
          "right": "Syarat kanan `(3 <= 4 and 'Sulit' == 'Sulit')` bernilai True! Karena operator luarnya `or`, cabang pertama langsung terpenuhi.",
          "wrong": [
            "",
            "Jika kesulitannya 'Mudah', baru masuk cabang berikutnya.",
            "Masih Terkendali jika > 7.",
            "Mengembalikan tuple (teks, warna)."
          ]
        }
      ]
    },
    {
      "id": "posyandu",
      "num": 9,
      "badge": "KASUS #09 • FOLDER 09 (BMI FLOAT)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/09 Kalkulator Gizi BMI Posyandu",
      "title": "Pemantauan Status Gizi & BMI Posyandu",
      "source": "Kalkulator BMI Posyandu",
      "color": "#0d9488",
      "targetMin": 35,
      "story": "Kader Posyandu memerlukan sistem web sederhana berbasis Flask + SQLite untuk mencatat hasil penimbangan rutin balita/pasien, menghitung nilai Indeks Massa Tubuh (BMI), menentukan kategori status gizi bertingkat beserta kode warna perhatian, dan menampilkan tabel riwayat pemeriksaan.",
      "schema": "CREATE TABLE IF NOT EXISTS pemeriksaan (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama TEXT NOT NULL,\n    usia REAL NOT NULL,\n    berat REAL NOT NULL,\n    tinggi REAL NOT NULL,\n    pola_makan TEXT NOT NULL,\n    bmi REAL NOT NULL,\n    kategori TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama Pasien (input text)",
        "2) Usia dalam Tahun (input angka desimal/bulat 1 - 100)",
        "3) Berat Badan dalam kg (input angka 5.0 - 250.0)",
        "4) Tinggi Badan dalam cm (input angka 50.0 - 230.0)",
        "5) Pola Makan Harian (dropdown <select>: 'Teratur', 'Kurang Teratur', 'Tidak Teratur') Hitung bmi = `round(berat / ((tinggi / 100) ** 2), 1)`, lalu buat fungsi status_gizi(bmi, pola_makan) yang mengembalikan 2 nilai sekaligus (kategori_gizi, kode_warna):",
        "**Aturan:** 1. Jika bmi < 18.5 or bmi >= 30.0 -> ('Risiko Gizi / Obesitas', '#DC2626')  [Merah]",
        "**Aturan:** 2. Jika 25.0 <= bmi < 30.0 -> ('Berlebih / Perlu Pantau', '#FACC15')       [Kuning]",
        "**Aturan:** 3. Jika 18.5 <= bmi < 25.0 -> ('Gizi Ideal / Normal', '#16A34A')           [Hijau]",
        "- Nama pasien wajib diisi dan tanpa angka.",
        "- Usia wajib angka antara 1 - 100.",
        "- Berat badan wajib angka 5.0 - 250.0 kg.",
        "- Tinggi badan wajib angka 50.0 - 230.0 cm (anti pembagian nol!).",
        "- Pola makan wajib dipilih dari dropdown.",
        "- Simpan nilai BMI beserta kategori & kode warna ke SQLite, tampilkan pada tabel '/' + badge warna.",
        "- Sediakan fitur Edit (/edit/<int:id>) hitung ulang BMI dan Hapus (/delete/<int:id>)."
      ],
      "steps": [
        "Tahap 1 — Buka folder `09 Kalkulator Gizi BMI Posyandu`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `pemeriksaan`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def status_gizi(bmi, pola_makan):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"posyandu.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS pemeriksaan (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            nama TEXT NOT NULL,\n            usia REAL NOT NULL,\n            berat REAL NOT NULL,\n            tinggi REAL NOT NULL,\n            pola_makan TEXT NOT NULL,\n            bmi REAL NOT NULL,\n            kategori TEXT NOT NULL,\n            warna TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef status_gizi(bmi, pola_makan):\n    if bmi < 18.5 or bmi >= 30.0:\n        return \"Risiko Gizi / Obesitas\", \"#DC2626\"\n    elif 25.0 <= bmi < 30.0:\n        return \"Berlebih / Perlu Pantau\", \"#FACC15\"\n    else:\n        return \"Gizi Ideal / Normal\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        nama = request.form.get(\"nama\", \"\").strip()\n        usia_s = request.form.get(\"usia\", \"\").strip().replace(\",\", \".\")\n        berat_s = request.form.get(\"berat\", \"\").strip().replace(\",\", \".\")\n        tinggi_s = request.form.get(\"tinggi\", \"\").strip().replace(\",\", \".\")\n        pola_makan = request.form.get(\"pola_makan\", \"\").strip()\n\n        if not nama or any(c.isdigit() for c in nama):\n            return None, \"Nama pasien wajib diisi dan tanpa angka!\"\n        try:\n            usia = float(usia_s); berat = float(berat_s); tinggi = float(tinggi_s)\n            if not (1 <= usia <= 100 and 5.0 <= berat <= 250.0 and 50.0 <= tinggi <= 230.0):\n                return None, \"Usia (1-100), Berat (5-250kg), Tinggi (50-230cm) harus valid!\"\n        except ValueError:\n            return None, \"Usia, Berat, dan Tinggi harus berupa angka!\"\n        if pola_makan not in (\"Teratur\", \"Kurang Teratur\", \"Tidak Teratur\"):\n            return None, \"Pola makan wajib dipilih!\"\n\n        bmi = round(berat / ((tinggi / 100) ** 2), 1)\n        kategori, warna = status_gizi(bmi, pola_makan)\n        return (nama, usia, berat, tinggi, pola_makan, bmi, kategori, warna), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM pemeriksaan WHERE nama LIKE ? OR kategori LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM pemeriksaan ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM pemeriksaan WHERE kategori = 'Risiko Gizi / Obesitas'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO pemeriksaan (nama, usia, berat, tinggi, pola_makan, bmi, kategori, warna) VALUES (?, ?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM pemeriksaan WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE pemeriksaan SET nama = ?, usia = ?, berat = ?, tinggi = ?, pola_makan = ?, bmi = ?, kategori = ?, warna = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM pemeriksaan WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.nama }}</td><td>{{ r.usia }}</td><td>{{ r.berat }}</td><td>{{ r.tinggi }}</td><td>{{ r.pola_makan }}</td><td>{{ r.bmi }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.kategori }}</span></td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"9\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Nama Pasien:</label>\n        <input type=\"text\" name=\"nama\" value=\"{{ form.get('nama', '') }}\" placeholder=\"Nama pasien\" required>\n        <label>Usia (1-100 tahun):</label>\n        <input type=\"text\" name=\"usia\" value=\"{{ form.get('usia', '') }}\" placeholder=\"Contoh: 24\" required>\n        <label>Berat Badan (kg, 5-250):</label>\n        <input type=\"text\" name=\"berat\" value=\"{{ form.get('berat', '') }}\" placeholder=\"Contoh: 62.5\" required>\n        <label>Tinggi Badan (cm, 50-230):</label>\n        <input type=\"text\" name=\"tinggi\" value=\"{{ form.get('tinggi', '') }}\" placeholder=\"Contoh: 170\" required>\n        <label>Pola Makan:</label>\n        <select name=\"pola_makan\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Teratur\" {% if (form.get(\"pola_makan\")) == 'Teratur' %}selected{% endif %}>Teratur</option>\n            <option value=\"Kurang Teratur\" {% if (form.get(\"pola_makan\")) == 'Kurang Teratur' %}selected{% endif %}>Kurang Teratur</option>\n            <option value=\"Tidak Teratur\" {% if (form.get(\"pola_makan\")) == 'Tidak Teratur' %}selected{% endif %}>Tidak Teratur</option>\n        </select>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"pola_makan\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Teratur\" {% if (row.pola_makan) == 'Teratur' %}selected{% endif %}>Teratur</option>\n            <option value=\"Kurang Teratur\" {% if (row.pola_makan) == 'Kurang Teratur' %}selected{% endif %}>Kurang Teratur</option>\n            <option value=\"Tidak Teratur\" {% if (row.pola_makan) == 'Tidak Teratur' %}selected{% endif %}>Tidak Teratur</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 2 • Rumus Matematika BMI",
          "q": "Di kasus Posyandu, tinggi badan diinput dalam satuan **sentimeter** (misal `160`), sementara rumus BMI pakai **meter** (kg/m²). Bagaimana cara Python mengubahnya di kode di atas?",
          "opts": [
            "`tinggi_m = tinggi / 100.0; bmi = round(berat / (tinggi_m ** 2), 2)`",
            "`bmi = berat / tinggi`",
            "`bmi = berat * tinggi / 100`",
            "`bmi = tinggi - berat`"
          ],
          "ans": 0,
          "right": "Konversi cm ke meter dibagi `100.0`, dikuadratkan dengan `** 2`, lalu dibulatkan 2 desimal dengan `round(..., 2)`.",
          "wrong": [
            "",
            "Tanpa bagi 100, tinggi 160 dianggap 160 meter -> BMI 0.002!",
            "Rumus salah.",
            "Rumus salah."
          ],
          "code": {
            "file": "app.py",
            "start": 54,
            "hl": [
              1,
              2
            ],
            "lines": [
              "tinggi_m = tinggi / 100.0",
              "bmi = round(berat / (tinggi_m ** 2), 2)",
              "kategori, warna = status_gizi(bmi, pola_makan)"
            ]
          }
        },
        {
          "stage": "Tahap 2 • Evaluasi Risiko Kurus vs Obesitas",
          "q": "Pasien Posyandu memiliki hasil `bmi = 17.2` (terlalu kurus). Berdasarkan `status_gizi()`, kategori & warna apa yang didapat?",
          "opts": [
            "'Risiko Gizi / Obesitas', '#DC2626'",
            "'Berlebih / Perlu Pantau', '#FACC15'",
            "'Gizi Ideal / Normal', '#16A34A'",
            "Error"
          ],
          "ans": 0,
          "right": "Cabang pertama mengecek `if bmi < 18.5 or bmi >= 30.0:` — karena `17.2 < 18.5` True, ia langsung ditandai merah perlu perhatian!",
          "wrong": [
            "",
            "Kuning untuk BMI 25.0 s.d. < 30.0.",
            "Ideal itu 18.5 s.d. < 25.0.",
            "Valid dikembalikan."
          ],
          "code": {
            "file": "app.py",
            "start": 28,
            "hl": [
              2
            ],
            "lines": [
              "def status_gizi(bmi, pola_makan):",
              "    if bmi < 18.5 or bmi >= 30.0: return \"Risiko Gizi / Obesitas\", \"#DC2626\"",
              "    elif 25.0 <= bmi < 30.0: return \"Berlebih / Perlu Pantau\", \"#FACC15\"",
              "    return \"Gizi Ideal / Normal\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Cegah Pembagian Nol (ZeroDivision)",
          "q": "Mengapa validasi `40 <= tinggi <= 250` dan `2 <= berat <= 300` sangat krusial sebelum rumus `berat / (tinggi_m ** 2)` jalan?",
          "opts": [
            "Selain mencegah data mustahil (tinggi 0 cm), batas `tinggi >= 40` menjamin tidak akan pernah terjadi `ZeroDivisionError` (pembagian nol)!",
            "Karena SQLite hanya menyimpan angka 40-250",
            "Supaya umur balita ikut terbaca",
            "Agar BMI selalu di atas 30"
          ],
          "ans": 0,
          "right": "Kalau `tinggi = 0` sempat lolos ke rumus `berat / (0 ** 2)`, server langsung crash `ZeroDivisionError`! Batas >= 40 mencegahnya total.",
          "wrong": [
            "",
            "SQLite tidak membatasi angka 40-250.",
            "Usia dicek terpisah.",
            "BMI menyesuaikan berat & tinggi asli."
          ],
          "code": {
            "file": "app.py",
            "start": 46,
            "hl": [
              2
            ],
            "lines": [
              "usia = float(usia_s); berat = float(berat_s); tinggi = float(tinggi_s)",
              "if not (0.5 <= usia <= 100) or not (2 <= berat <= 300) or not (40 <= tinggi <= 250):",
              "    return None, \"Usia, berat (2-300 kg), dan tinggi (40-250 cm) harus logis!\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Nama Tanpa Angka",
          "q": "Jika kader salah mengisi kolom Nama menjadi `'Siti 2'` atau mengosongkannya, fungsi `proses_input()` me-return `(None, 'Nama wajib diisi tanpa angka!')`. Apa yang dilakukan `add()`?",
          "opts": [
            "Berhenti sebelum connectdb()/INSERT dan menampilkan pesan error di `add.html`",
            "Tetap menyimpan ke database dengan nama None",
            "Mengubah 'Siti 2' menjadi 'Siti'",
            "Redirect ke '/' tanpa pesan"
          ],
          "ans": 0,
          "right": "`if error: return render_template('add.html', error=error, form=request.form)` langsung menghentikan proses simpan.",
          "wrong": [
            "",
            "Data tidak boleh masuk ke DB kalau ada error.",
            "Tidak memotong nama.",
            "Redirect hanya dilakukan saat simpan sukses."
          ],
          "code": {
            "file": "app.py",
            "start": 82,
            "hl": [
              2,
              3
            ],
            "lines": [
              "data, error = proses_input()",
              "if error:",
              "    return render_template(\"add.html\", error=error, form=request.form)"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Pertahankan Input Form Saat Error",
          "q": "Lihat `form=request.form` pada `render_template('add.html', error=error, form=request.form)` dan `value=\"{{ form.get('nama', '') }}\"` di HTML. Apa gunanya?",
          "opts": [
            "Supaya data yang sudah terlanjur diketik kader (misal Nama & Berat) TIDAK hilang bersih saat muncul pesan error!",
            "Menghapus semua input jadi kosong",
            "Mengirim password rahasia",
            "Menyimpan form ke SQLite"
          ],
          "ans": 0,
          "right": "UX ramah pengguna: saat satu kolom salah ketik, ketikan di kolom lain tetap aman muncul kembali untuk langsung diperbaiki.",
          "wrong": [
            "",
            "Justru menjaga agar tidak terhapus.",
            "Bukan password.",
            "Belum disimpan ke SQLite."
          ],
          "code": {
            "file": "templates/add.html",
            "start": 12,
            "hl": [
              2
            ],
            "lines": [
              "<label>Nama Anak / Pasien:</label>",
              "<input type=\"text\" name=\"nama\" value=\"{{ form.get('nama', '') }}\" required>"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Tipe Kolom FLOAT vs REAL",
          "q": "Semua kolom numerik di Posyandu (`usia`, `berat`, `tinggi`, `bmi`) memakai `REAL NOT NULL` di SQLite. Kenapa tidak `INTEGER` saja?",
          "opts": [
            "Karena di Posyandu berat balita sering desimal (misal 11.4 kg), tinggi 85.5 cm, usia 2.5 tahun, dan BMI 19.38",
            "Karena INTEGER tidak bisa dikalikan",
            "Karena Python tidak punya tipe int",
            "Supaya berubah jadi string"
          ],
          "ans": 0,
          "right": "Jika pakai `INTEGER`, angka `11.4 kg` bisa terpotong atau ditolak saat validasi bilangan bulat.",
          "wrong": [
            "",
            "Integer bisa dikalikan.",
            "Python punya `int` dan `float`.",
            "Tetap angka numerik di SQLite."
          ],
          "code": {
            "file": "app.py",
            "start": 14,
            "hl": [
              4
            ],
            "lines": [
              "CREATE TABLE IF NOT EXISTS pemeriksaan (",
              "    id INTEGER PRIMARY KEY AUTOINCREMENT, nama TEXT NOT NULL,",
              "    usia REAL NOT NULL, berat REAL NOT NULL, tinggi REAL NOT NULL, bmi REAL NOT NULL, ... )"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Ringkasan Kasus Gizi Risiko",
          "q": "Query ringkasan di `index()` menghitung `WHERE kategori = 'Risiko Gizi / Obesitas'`. Apa yang terjadi jika database baru pertama kali dijalankan (masih kosong)?",
          "opts": [
            "`COUNT(*)` mengembalikan `0` dengan aman tanpa error `None`",
            "Error ZeroDivisionError",
            "Mengembalikan None yang merusak HTML",
            "Otomatis menambah 1 data dummy"
          ],
          "ans": 0,
          "right": "`SELECT COUNT(*)` pada tabel kosong selalu menghasilkan integer `0`, sehingga tampilan ringkasan tetap rapi.",
          "wrong": [
            "",
            "Tidak ada pembagian.",
            "SUM bisa None tanpa COALESCE, tapi COUNT(*) selalu 0.",
            "Tidak menambah data palsu."
          ],
          "code": {
            "file": "app.py",
            "start": 72,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COUNT(*) FROM pemeriksaan WHERE kategori = 'Risiko Gizi / Obesitas'\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Hitung Ulang BMI di Edit",
          "q": "Kader mengedit tinggi anak pada data ID #1 di `/edit/1`. Di mana nilai `bmi`, `kategori`, dan `warna` dihitung ulang?",
          "opts": [
            "Di dalam `proses_input()` yang dipanggil oleh route `/edit/<int:id>` sebelum `UPDATE pemeriksaan SET ...`",
            "Browser menghitungnya lewat CSS",
            "User harus menghitung manual di kalkulator lalu mengetik BMI",
            "Tidak bisa dihitung ulang saat edit"
          ],
          "ans": 0,
          "right": "Karena `/edit` memanggil fungsi yang sama (`proses_input()`), perubahan berat atau tinggi otomatis memperbarui kolom `bmi`, `kategori`, dan `warna` sekaligus.",
          "wrong": [
            "",
            "CSS hanya mengatur tampilan.",
            "Otomatis dihitung Python.",
            "Langsung terupdate bersih."
          ],
          "code": {
            "file": "app.py",
            "start": 96,
            "hl": [
              2,
              3
            ],
            "lines": [
              "if request.method == \"POST\":",
              "    data, error = proses_input(existing=row)",
              "    conn.execute(\"UPDATE pemeriksaan SET nama=?, ..., bmi=?, kategori=?, warna=? WHERE id=?\", (*data, id))"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Pola Makan Dropdown",
          "q": "Apa yang terjadi jika user memilih `'Kurang Sayur/Protein'` di `<select name='pola_makan'>`?",
          "opts": [
            "Lolos validasi tuple `('Seimbang', 'Tinggi Gula/Lemak', 'Kurang Sayur/Protein')` dan tersimpan ke kolom `pola_makan`",
            "Ditolak error validasi",
            "Mengubah BMI menjadi 0",
            "Menghapus baris pasien"
          ],
          "ans": 0,
          "right": "Pilihan cocok persis dengan salah satu anggota tuple whitelist di Python maupun `<option>` di HTML.",
          "wrong": [
            "",
            "Sudah terdaftar resmi.",
            "Rumus BMI tetap dari berat & tinggi.",
            "Tidak menyentuh DELETE."
          ],
          "code": {
            "file": "app.py",
            "start": 51,
            "hl": [
              1
            ],
            "lines": [
              "if pola_makan not in (\"Seimbang\", \"Tinggi Gula/Lemak\", \"Kurang Sayur/Protein\"):",
              "    return None, \"Pola makan wajib dipilih!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Pencarian Berdasarkan Nama atau Kategori",
          "q": "Jika di bar pencarian kader mengetik `'Ideal'`, mengapa baris berstatus `'Gizi Ideal / Normal'` langsung muncul?",
          "opts": [
            "Karena query `index()` memakai `WHERE nama LIKE ? OR kategori LIKE ?` dengan `(f'%{q}%', f'%{q}%')`",
            "Karena SQLite hanya mencari kolom status",
            "Karena `q` otomatis jadi ID",
            "Karena order DESC"
          ],
          "ans": 0,
          "right": "Menempatkan `OR kategori LIKE ?` di query membuat satu kotak cari sekaligus bisa dipakai menyaring nama pasien maupun kategori gizi!",
          "wrong": [
            "",
            "Mencari di kedua kolom (nama & kategori).",
            "Tidak mengubah q menjadi ID.",
            "ORDER BY hanya mengatur urutan tampil."
          ],
          "code": {
            "file": "app.py",
            "start": 65,
            "hl": [
              2
            ],
            "lines": [
              "if q:",
              "    rows = conn.execute(\"SELECT * FROM pemeriksaan WHERE nama LIKE ? OR kategori LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        }
      ]
    },
    {
      "id": "lostfound",
      "num": 10,
      "badge": "KASUS #10 • FOLDER 10 (FORM INLINE /ambil)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/10 Lost and Found Barang Kampus",
      "title": "Lost & Found Barang Kampus",
      "source": "Lost & Found Kampus",
      "color": "#ea580c",
      "targetMin": 40,
      "story": "Pusat layanan mahasiswa kampus ingin membuat papan informasi digital berbasis Flask + SQLite untuk mencatat barang temuan, menilai tingkat urgensi pengumuman berdasarkan jenis & nilai barang, serta mencatat nama pengambil ketika barang sudah dikembalikan kepada pemiliknya.",
      "schema": "CREATE TABLE IF NOT EXISTS barang_temuan (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama_barang TEXT NOT NULL,\n    lokasi TEXT NOT NULL,\n    tanggal TEXT NOT NULL,\n    urgensi INTEGER NOT NULL,\n    prioritas TEXT NOT NULL,\n    warna TEXT NOT NULL,\n    status TEXT NOT NULL,\n    pengambil TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama Barang (input text)",
        "2) Lokasi Ditemukan (dropdown <select>: 'Gedung Kuliah', 'Perpustakaan', 'Masjid Kampus', 'Kantin', 'Area Parkir')",
        "3) Tanggal Ditemukan (input <input type='date'>)",
        "4) Tingkat Urgensi Barang skala 1 - 10 (input bulat: 1-4 rendah misal botol, 8-10 tinggi misal dompet/laptop) Rancang fungsi prioritas_temuan(urgensi, lokasi) yang mengembalikan 2 nilai sekaligus (label_prioritas, kode_warna):",
        "**Aturan:** 1. Jika urgensi >= 8 -> ('Sangat Penting (Siarkan)', '#DC2626')  [Merah]",
        "**Aturan:** 2. Jika 5 <= urgensi <= 7 -> ('Prioritas Sedang', '#FACC15')     [Kuning]",
        "**Aturan:** 3. Jika urgensi < 5 -> ('Umum / Reguler', '#16A34A')             [Hijau]",
        "- Nama barang tidak boleh kosong.",
        "- Lokasi ditemukan wajib dipilih dari dropdown.",
        "- Tanggal ditemukan wajib diisi (<input type='date'>).",
        "- Tingkat urgensi wajib bilangan bulat 1 - 10.",
        "- Saat tambah data baru, status awal = 'Belum Diambil' dan pengambil = '-'.",
        "- Sediakan route POST /ambil/<int:id> (form mini di baris tabel) yang memvalidasi nama pengambil tidak kosong lalu mengubah status = 'Sudah Diambil'."
      ],
      "steps": [
        "Tahap 1 — Buka folder `10 Lost and Found Barang Kampus`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `barang_temuan`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def prioritas_temuan(urgensi, lokasi):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, dan form mini `POST /ambil/<int:id>`, lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"lost_found.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS barang_temuan (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            nama_barang TEXT NOT NULL,\n            lokasi TEXT NOT NULL,\n            tanggal TEXT NOT NULL,\n            urgensi INTEGER NOT NULL,\n            prioritas TEXT NOT NULL,\n            warna TEXT NOT NULL,\n            status TEXT NOT NULL,\n            pengambil TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef prioritas_temuan(urgensi, lokasi):\n    if urgensi >= 8:\n        return \"Sangat Penting (Siarkan)\", \"#DC2626\"\n    elif 5 <= urgensi <= 7:\n        return \"Prioritas Sedang\", \"#FACC15\"\n    else:\n        return \"Umum / Reguler\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        nama_barang = request.form.get(\"nama_barang\", \"\").strip()\n        lokasi = request.form.get(\"lokasi\", \"\").strip()\n        tanggal = request.form.get(\"tanggal\", \"\").strip()\n        urg_s = request.form.get(\"urgensi\", \"\").strip()\n\n        if not nama_barang:\n            return None, \"Nama barang tidak boleh kosong!\"\n        if lokasi not in (\"Gedung Kuliah\", \"Perpustakaan\", \"Masjid Kampus\", \"Kantin\", \"Area Parkir\"):\n            return None, \"Lokasi ditemukan wajib dipilih!\"\n        if not tanggal:\n            return None, \"Tanggal ditemukan wajib diisi!\"\n        try:\n            urgensi = int(urg_s)\n            if not (1 <= urgensi <= 10):\n                return None, \"Tingkat urgensi harus bilangan bulat 1 - 10!\"\n        except ValueError:\n            return None, \"Tingkat urgensi harus bilangan bulat 1 - 10!\"\n\n        prioritas, warna = prioritas_temuan(urgensi, lokasi)\n        status = existing[\"status\"] if existing else \"Belum Diambil\"\n        pengambil = existing[\"pengambil\"] if existing else \"-\"\n        return (nama_barang, lokasi, tanggal, urgensi, prioritas, warna, status, pengambil), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM barang_temuan WHERE nama_barang LIKE ? OR lokasi LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM barang_temuan ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM barang_temuan WHERE status = 'Belum Diambil'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO barang_temuan (nama_barang, lokasi, tanggal, urgensi, prioritas, warna, status, pengambil) VALUES (?, ?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM barang_temuan WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE barang_temuan SET nama_barang = ?, lokasi = ?, tanggal = ?, urgensi = ?, prioritas = ?, warna = ?, status = ?, pengambil = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n@app.route(\"/ambil/<int:id>\", methods=[\"POST\"])\ndef ambil(id):\n    pengambil = request.form.get(\"pengambil\", \"\").strip()\n    if pengambil:\n        conn = connectdb()\n        conn.execute(\"UPDATE barang_temuan SET status = 'Sudah Diambil', pengambil = ? WHERE id = ?\", (pengambil, id))\n        conn.commit()\n        conn.close()\n    return redirect(url_for(\"index\"))\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM barang_temuan WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.nama_barang }}</td><td>{{ r.lokasi }}</td><td>{{ r.tanggal }}</td><td>{{ r.urgensi }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.prioritas }}</span></td><td>{{ r.status }}</td><td>{{ r.pengambil }}</td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> {% if r.status == 'Belum Diambil' %}<form method='post' action=\"{{ url_for('ambil', id=r.id) }}\" class='inline-form'><input type='text' name='pengambil' placeholder='Pengambil' required><button type='submit' class='btn ok'>Ambil</button></form>{% endif %} <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"9\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Nama Barang:</label>\n        <input type=\"text\" name=\"nama_barang\" value=\"{{ form.get('nama_barang', '') }}\" placeholder=\"Contoh: Dompet Hitam\" required>\n        <label>Lokasi Ditemukan:</label>\n        <select name=\"lokasi\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Gedung Kuliah\" {% if (form.get(\"lokasi\")) == 'Gedung Kuliah' %}selected{% endif %}>Gedung Kuliah</option>\n            <option value=\"Perpustakaan\" {% if (form.get(\"lokasi\")) == 'Perpustakaan' %}selected{% endif %}>Perpustakaan</option>\n            <option value=\"Masjid Kampus\" {% if (form.get(\"lokasi\")) == 'Masjid Kampus' %}selected{% endif %}>Masjid Kampus</option>\n            <option value=\"Kantin\" {% if (form.get(\"lokasi\")) == 'Kantin' %}selected{% endif %}>Kantin</option>\n            <option value=\"Area Parkir\" {% if (form.get(\"lokasi\")) == 'Area Parkir' %}selected{% endif %}>Area Parkir</option>\n        </select>\n        <label>Tanggal Ditemukan:</label>\n        <input type=\"date\" name=\"tanggal\" value=\"{{ form.get('tanggal', '') }}\" required>\n        <label>Tingkat Urgensi (1-10):</label>\n        <input type=\"number\" name=\"urgensi\" value=\"{{ form.get('urgensi', '') }}\" min=\"1\" max=\"10\" required>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"lokasi\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Gedung Kuliah\" {% if (row.lokasi) == 'Gedung Kuliah' %}selected{% endif %}>Gedung Kuliah</option>\n            <option value=\"Perpustakaan\" {% if (row.lokasi) == 'Perpustakaan' %}selected{% endif %}>Perpustakaan</option>\n            <option value=\"Masjid Kampus\" {% if (row.lokasi) == 'Masjid Kampus' %}selected{% endif %}>Masjid Kampus</option>\n            <option value=\"Kantin\" {% if (row.lokasi) == 'Kantin' %}selected{% endif %}>Kantin</option>\n            <option value=\"Area Parkir\" {% if (row.lokasi) == 'Area Parkir' %}selected{% endif %}>Area Parkir</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 3 • Nilai Default Server Saat INSERT",
          "code": {
            "file": "app.py",
            "start": 41,
            "hl": [
              2
            ],
            "lines": [
              "conn.execute('INSERT INTO barang_temuan (nama_barang,lokasi,tanggal,urgensi,prioritas,warna,status,pengambil) VALUES (?,?,?,?,?,?,?,?)',",
              "             (barang, lokasi, tgl, int(urg_s), prio, w, 'Belum Diambil', '-'))"
            ]
          },
          "q": "Mengapa `status` dan `pengambil` langsung diisi `'Belum Diambil'` dan `'-'` di Python meskipun tidak ada inputnya di form add.html?",
          "opts": [
            "Karena saat barang pertama ditemukan tentu belum ada pengambilnya, dan kolom di tabel DB bertipe NOT NULL sehingga wajib diberi nilai awal",
            "Karena SQLite tidak bisa menyimpan nama orang saat INSERT",
            "Agar user tidak perlu mengisi tanggal",
            "Supaya otomatis masuk kategori Umum"
          ],
          "ans": 0,
          "right": "Menetapkan nilai awal konsisten di Python mencegah IntegrityError (NOT NULL) sekaligus menjaga form tambah tetap ringkas.",
          "wrong": [
            "",
            "SQLite bisa menyimpan nama saat diperlukan.",
            "Tanggal tetap diisi dari form.",
            "Kategori diatur oleh prioritas_temuan."
          ]
        },
        {
          "stage": "Tahap 4 • Input Tanggal HTML",
          "code": {
            "file": "templates/add.html",
            "start": 1,
            "hl": [
              2
            ],
            "lines": [
              "<label>Tanggal Ditemukan:</label>",
              "<input type='date' name='tanggal' required>"
            ]
          },
          "q": "Apa format string tanggal yang otomatis dikirim oleh `<input type='date'>` ketika form disubmit ke Flask?",
          "opts": [
            "29/12/2026",
            "2026-12-29",
            "Desember 29, 2026",
            "Angka timestamp"
          ],
          "ans": 1,
          "right": "Standar HTML5 <input type='date'> selalu mengirim string format ISO `'YYYY-MM-DD'` ke `request.form['tanggal']`.",
          "wrong": [
            "Tampilannya di browser bisa DD/MM/YYYY, namun nilai yang dikirim ke server selalu YYYY-MM-DD.",
            "",
            "Bukan format teks bulan.",
            "Mengirim string tanggal ISO."
          ]
        },
        {
          "stage": "Tahap 5 • Method Route Form Mini",
          "code": {
            "file": "app.py",
            "start": 46,
            "hl": [
              1
            ],
            "lines": [
              "@app.route('/ambil/<int:id>', methods=['POST'])",
              "def ambil(id):",
              "    pengambil = request.form.get('pengambil', '').strip()"
            ]
          },
          "q": "Jika seseorang mengetik langsung URL `http://127.0.0.1:5000/ambil/1` di address bar browser (request GET), apa respons Flask untuk route di atas?",
          "opts": [
            "Langsung mengubah status barang jadi Sudah Diambil",
            "405 Method Not Allowed (karena hanya methods=['POST'] yang diizinkan, GET tidak terdaftar)",
            "200 OK halaman kosong",
            "404 Not Found"
          ],
          "ans": 1,
          "right": "Route /ambil/<id> hanya menerima POST (dari form mini submit). Mengaksesnya via address bar (GET) langsung ditolak 405!",
          "wrong": [
            "Tidak akan jalan karena GET tidak diizinkan.",
            "",
            "Ditolak 405 sebelum masuk fungsi ambil().",
            "Path URL ada, yang ditolak adalah HTTP Method-nya."
          ]
        },
        {
          "stage": "Tahap 4 • Mengapa Pakai action= pada Form Inline",
          "code": {
            "file": "templates/index.html",
            "start": 3,
            "hl": [
              1
            ],
            "lines": [
              "<form method='post' action=\"{{ url_for('ambil', id=r.id) }}\">",
              "  <input type='text' name='pengambil' required>",
              "  <button type='submit'>Ambil</button>",
              "</form>"
            ]
          },
          "q": "Mengapa `<form>` di baris tabel index.html WAJIB menulis `action=\"{{ url_for('ambil', id=r.id) }}\"`, tidak boleh dikosongkan?",
          "opts": [
            "Jika action dikosongkan, form akan mengirim POST ke URL saat ini ('/'), padahal '/' belum tentu menerima POST dan tidak membawa ID barangnya!",
            "Karena tombol <button> error tanpa action",
            "Supaya CSS flex bisa bekerja",
            "Agar SQLite membuka database lain"
          ],
          "ans": 0,
          "right": "Form di dalam index.html ('/') harus mengarahkan POST-nya ke endpoint target `/ambil/<id>` sambil menyertakan `id=r.id` baris yang bersangkutan.",
          "wrong": [
            "",
            "Tag <button> tidak memengaruhi atribut form action.",
            "CSS tidak bergantung pada action URL.",
            "Database tetap sama."
          ]
        },
        {
          "stage": "Tahap 1 • Perubahan Skema Database",
          "code": {
            "file": "app.py",
            "start": 13,
            "hl": [
              2
            ],
            "lines": [
              "conn.execute('''CREATE TABLE IF NOT EXISTS barang_temuan (",
              "    id INTEGER PRIMARY KEY AUTOINCREMENT, nama_barang TEXT NOT NULL, ... )''')"
            ]
          },
          "q": "Saat latihan kamu sudah menjalankan `app.py` (file `lost_found.db` terbuat). Lalu kamu menambah 1 kolom baru `kategori TEXT` di query CREATE TABLE di atas, tapi saat disubmit muncul error `table barang_temuan has no column named kategori`. Solusi tercepatnya?",
          "opts": [
            "Restart VS Code tanpa menghapus apa pun",
            "Hapus file `lost_found.db` yang lama lalu jalankan `python app.py` ulang agar tabel dibuat baru dengan kolom lengkap",
            "Ubah method POST menjadi GET",
            "Ganti nama app.py menjadi main.py"
          ],
          "ans": 1,
          "right": "CREATE TABLE IF NOT EXISTS tidak mengubah struktur file .db yang sudah ada; menghapus file .db lama saat pengembangan langsung membuat tabel baru.",
          "wrong": [
            "Restart tidak mengubah struktur tabel di .db.",
            "",
            "Bukan masalah HTTP method.",
            "Nama file Python tidak mengubah skema SQLite."
          ]
        },
        {
          "stage": "Tahap 3 • Guard Pengambil Tidak Kosong",
          "code": {
            "file": "app.py",
            "start": 46,
            "hl": [
              3
            ],
            "lines": [
              "def ambil(id):",
              "    pengambil = request.form.get('pengambil', '').strip()",
              "    if pengambil:",
              "        conn = connectdb()",
              "        conn.execute(\"UPDATE barang_temuan SET status='Sudah Diambil', pengambil=? WHERE id=?\", (pengambil, id))"
            ]
          },
          "q": "Jika user menginput spasi saja `'   '` pada kolom pengambil, bagaimana perilaku kode di atas?",
          "opts": [
            "Menyimpan status 'Sudah Diambil' dengan pengambil kosong",
            "`.strip()` mengubah `'   '` menjadi string kosong `''`, `if pengambil:` bernilai False sehingga UPDATE tidak dijalankan!",
            "Memicu ValueError",
            "Menghapus baris barang"
          ],
          "ans": 1,
          "right": "`.strip()` membersihkan spasi murni menjadi string kosong falsy `''`, sehingga `if pengambil:` melindungi tabel dari nama kosong.",
          "wrong": [
            "UPDATE berada di dalam blok if.",
            "",
            "Tidak ada konversi int() sehingga tidak ada ValueError.",
            "Tidak menyentuh DELETE."
          ]
        },
        {
          "stage": "Tahap 2 • Aturan Urgensi 1-10",
          "code": {
            "file": "app.py",
            "start": 20,
            "hl": [
              2,
              3
            ],
            "lines": [
              "def prioritas_temuan(urgensi, lokasi):",
              "    if urgensi >= 8:      return 'Sangat Penting', '#DC2626'",
              "    elif 5 <= urgensi <= 7: return 'Prioritas Sedang', '#FACC15'",
              "    return 'Umum', '#16A34A'"
            ]
          },
          "q": "Dompet berisi KTM & uang ditemukan dengan `urgensi = 9`. Hasil `(prioritas, warna)` yang tersimpan adalah...",
          "opts": [
            "('Sangat Penting', '#DC2626')",
            "('Prioritas Sedang', '#FACC15')",
            "('Umum', '#16A34A')",
            "('Belum Diambil', '-')"
          ],
          "ans": 0,
          "right": "9 >= 8 memenuhi cabang pertama ('Sangat Penting', '#DC2626').",
          "wrong": [
            "",
            "Sedang untuk 5-7.",
            "Umum untuk < 5.",
            "Itu nilai untuk kolom status dan pengambil."
          ]
        },
        {
          "stage": "Tahap 5 • Kondisi Tampilan Status",
          "code": {
            "file": "templates/index.html",
            "start": 1,
            "hl": [
              1,
              4
            ],
            "lines": [
              "{% if r.status == 'Belum Diambil' %}",
              "  <form method='post' action=\"{{ url_for('ambil', id=r.id) }}\">...</form>",
              "{% else %}",
              "  Diambil oleh: <b>{{ r.pengambil }}</b>",
              "{% endif %}"
            ]
          },
          "q": "Setelah barang #1 diambil oleh 'Rina', tampilan apa yang otomatis menggantikan form mini pada baris barang #1 setelah redirect ke '/'?",
          "opts": [
            "Form input nama pengambil tetap muncul kosong",
            "Teks 'Diambil oleh: Rina' karena r.status kini 'Sudah Diambil'",
            "Baris barang #1 menghilang dari tabel",
            "Halaman error template"
          ],
          "ans": 1,
          "right": "Karena r.status sekarang bukan 'Belum Diambil', Jinja2 masuk ke blok {% else %} dan menampilkan nama pengambil yang tersimpan.",
          "wrong": [
            "Kondisi {% if r.status == 'Belum Diambil' %} bernilai False.",
            "",
            "Baris tetap ada di DB sampai diklik Hapus.",
            "Sintaks Jinja2 valid."
          ]
        },
        {
          "stage": "Tahap 3 • Efek Kombinasi .isdigit() & Rentang",
          "code": {
            "file": "app.py",
            "start": 39,
            "hl": [
              1
            ],
            "lines": [
              "if not barang or not lokasi or not tgl or not urg_s.isdigit() or not (1 <= int(urg_s) <= 10):",
              "    return render_template('add.html', error='Data wajib diisi!')"
            ]
          },
          "q": "Mengapa ekspresi `not urg_s.isdigit() or not (1 <= int(urg_s) <= 10)` AMAN dan TIDAK error saat `urg_s = 'abc'`?",
          "opts": [
            "Karena Python memakai short-circuit evaluation: begitu `not 'abc'.isdigit()` bernilai True, bagian kanan `int('abc')` TIDAK dieksekusi!",
            "Karena int('abc') menghasilkan 0 di Python",
            "Karena tanda `or` mengubah huruf menjadi angka",
            "Karena Flask menangkap ValueError secara otomatis"
          ],
          "ans": 0,
          "right": "Short-circuit evaluation pada operator `or` langsung mengembalikan True dari kondisi kiri sehingga `int(urg_s)` di sebelah kanan aman dari ValueError.",
          "wrong": [
            "",
            "int('abc') selalu melempar ValueError bila sempat dijalankan.",
            "Tidak ada konversi otomatis.",
            "Tanpa try-except, ValueError akan memicu 500 error."
          ]
        },
        {
          "stage": "Tahap 1 • Konsep Dasar SQLite INSERT vs UPDATE",
          "img": "assets/mp/crop_flask_initdb.png",
          "q": "Berdasarkan skema tabel seperti sorotan kode di atas: menambah barang baru di `/add` memakai perintah SQL ______, sedangkan mencatat pengambil di `/ambil/<id>` memakai ______.",
          "opts": [
            "SELECT ... ; DELETE ...",
            "INSERT INTO ... ; UPDATE ... SET ... WHERE id=?",
            "UPDATE ... ; INSERT INTO ...",
            "CREATE TABLE ... ; SELECT ..."
          ],
          "ans": 1,
          "right": "Data baru ditambahkan dengan INSERT INTO; mengubah kolom status/pengambil pada baris yang sudah ada memakai UPDATE ... WHERE id=?.",
          "wrong": [
            "SELECT membaca, DELETE menghapus.",
            "",
            "Terbalik antara tambah baris baru dan ubah baris lama.",
            "CREATE untuk membuat skema tabel."
          ]
        }
      ]
    },
    {
      "id": "parkir",
      "num": 11,
      "badge": "KASUS #11 • FOLDER 11 (TARIF + MAX)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/11 Sistem Parkir Kampus",
      "title": "Sistem Parkir & Deteksi Overstay",
      "source": "Parkir & Overstay",
      "color": "#b45309",
      "targetMin": 35,
      "story": "Pos keamanan gerbang kampus membutuhkan sistem web Flask + SQLite untuk mencatat kendaraan yang keluar masuk area parkir, menghitung tarif parkir otomatis sesuai durasi & jenis kendaraan, mendeteksi indikasi overstay bertingkat, serta menampilkan total pemasukan parkir.",
      "schema": "CREATE TABLE IF NOT EXISTS parkir (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    plat TEXT NOT NULL,\n    jenis TEXT NOT NULL,\n    area TEXT NOT NULL,\n    lama_jam INTEGER NOT NULL,\n    biaya INTEGER NOT NULL,\n    status TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      "reqs": [
        "1) Plat Nomor Kendaraan (input text, ubah ke huruf kapital)",
        "2) Jenis Kendaraan (dropdown <select>: 'Motor' Rp 2000/jam, 'Mobil' Rp 5000/jam)",
        "3) Area Parkir (dropdown <select>: 'Gerbang Barat', 'Gerbang Timur', 'Basement')",
        "4) Lama Parkir dalam Jam (input bilangan bulat 1 - 48) Hitung biaya = min(lama * tarif, maks_harian) dengan maks Motor Rp 20000 & Mobil Rp 50000, lalu rancang fungsi status_parkir(jenis, lama) mengembalikan 2 nilai (kategori_durasi, kode_warna):",
        "**Aturan:** 1. Jika lama > 10 -> ('Overstay / Cek Keamanan', '#DC2626')  [Merah]",
        "**Aturan:** 2. Jika 5 <= lama <= 10 -> ('Parkir Lama', '#FACC15')        [Kuning]",
        "**Aturan:** 3. Jika lama < 5 -> ('Parkir Normal', '#16A34A')             [Hijau]",
        "- Plat nomor tidak boleh kosong (minimal 4 karakter).",
        "- Jenis kendaraan dan area parkir wajib dipilih dari dropdown.",
        "- Lama parkir wajib bilangan bulat 1 - 48 jam; hentikan simpan jika invalid.",
        "- Halaman '/' menampilkan total pemasukan (COALESCE(SUM(biaya), 0)) di atas tabel.",
        "- Sediakan pencarian Plat Nomor (?q=), Edit data, dan Hapus data."
      ],
      "steps": [
        "Tahap 1 — Buka folder `11 Sistem Parkir Kampus`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `parkir`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def status_parkir(jenis, lama):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"parkir.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS parkir (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            plat TEXT NOT NULL,\n            jenis TEXT NOT NULL,\n            area TEXT NOT NULL,\n            lama_jam INTEGER NOT NULL,\n            biaya INTEGER NOT NULL,\n            status TEXT NOT NULL,\n            warna TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef status_parkir(jenis, lama):\n    tarif = 2000 if jenis == \"Motor\" else 5000\n    maks = 20000 if jenis == \"Motor\" else 50000\n    biaya = min(lama * tarif, maks)\n    if lama > 10:\n        st, warna = \"Overstay / Cek Keamanan\", \"#DC2626\"\n    elif 5 <= lama <= 10:\n        st, warna = \"Parkir Lama\", \"#FACC15\"\n    else:\n        st, warna = \"Parkir Normal\", \"#16A34A\"\n    return biaya, st, warna\n\n\ndef proses_input(existing=None):\n        plat = request.form.get(\"plat\", \"\").strip().upper()\n        jenis = request.form.get(\"jenis\", \"\").strip()\n        area = request.form.get(\"area\", \"\").strip()\n        jam_s = request.form.get(\"lama_jam\", \"\").strip()\n\n        if len(plat) < 4:\n            return None, \"Plat nomor wajib diisi minimal 4 karakter!\"\n        if jenis not in (\"Motor\", \"Mobil\"):\n            return None, \"Jenis kendaraan wajib dipilih!\"\n        if area not in (\"Gerbang Barat\", \"Gerbang Timur\", \"Basement\"):\n            return None, \"Area parkir wajib dipilih!\"\n        try:\n            lama_jam = int(jam_s)\n            if not (1 <= lama_jam <= 48):\n                return None, \"Lama parkir harus bulat 1 - 48 jam!\"\n        except ValueError:\n            return None, \"Lama parkir harus bulat 1 - 48 jam!\"\n\n        biaya, status, warna = status_parkir(jenis, lama_jam)\n        return (plat, jenis, area, lama_jam, biaya, status, warna), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM parkir WHERE plat LIKE ? OR area LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM parkir ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COALESCE(SUM(biaya), 0) FROM parkir\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO parkir (plat, jenis, area, lama_jam, biaya, status, warna) VALUES (?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM parkir WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE parkir SET plat = ?, jenis = ?, area = ?, lama_jam = ?, biaya = ?, status = ?, warna = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM parkir WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.plat }}</td><td>{{ r.jenis }}</td><td>{{ r.area }}</td><td>{{ r.lama_jam }}</td><td>{{ r.biaya }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.status }}</span></td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"8\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Plat Nomor:</label>\n        <input type=\"text\" name=\"plat\" value=\"{{ form.get('plat', '') }}\" placeholder=\"Minimal 4 karakter\" required>\n        <label>Jenis Kendaraan:</label>\n        <select name=\"jenis\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Motor\" {% if (form.get(\"jenis\")) == 'Motor' %}selected{% endif %}>Motor</option>\n            <option value=\"Mobil\" {% if (form.get(\"jenis\")) == 'Mobil' %}selected{% endif %}>Mobil</option>\n        </select>\n        <label>Area Parkir:</label>\n        <select name=\"area\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Gerbang Barat\" {% if (form.get(\"area\")) == 'Gerbang Barat' %}selected{% endif %}>Gerbang Barat</option>\n            <option value=\"Gerbang Timur\" {% if (form.get(\"area\")) == 'Gerbang Timur' %}selected{% endif %}>Gerbang Timur</option>\n            <option value=\"Basement\" {% if (form.get(\"area\")) == 'Basement' %}selected{% endif %}>Basement</option>\n        </select>\n        <label>Lama Parkir (1-48 jam):</label>\n        <input type=\"number\" name=\"lama_jam\" value=\"{{ form.get('lama_jam', '') }}\" min=\"1\" max=\"48\" required>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"jenis\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Motor\" {% if (row.jenis) == 'Motor' %}selected{% endif %}>Motor</option>\n            <option value=\"Mobil\" {% if (row.jenis) == 'Mobil' %}selected{% endif %}>Mobil</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 2 • Fungsi min() untuk Batas Tarif",
          "code": {
            "file": "app.py",
            "start": 20,
            "hl": [
              3,
              4
            ],
            "lines": [
              "def hitung_parkir(jenis, jam):",
              "    tarif = 2000 if jenis == 'Motor' else 5000",
              "    maks = 20000 if jenis == 'Motor' else 50000",
              "    biaya = min(jam * tarif, maks)"
            ]
          },
          "q": "Pengendara Motor parkir selama `14 jam`. Berapa `biaya` dan status dari fungsi `hitung_parkir('Motor', 14)`?",
          "opts": [
            "(28000, 'Overstay / Cek', '#DC2626')",
            "(20000, 'Overstay / Cek', '#DC2626')",
            "(20000, 'Parkir Lama', '#FACC15')",
            "(50000, 'Overstay / Cek', '#DC2626')"
          ],
          "ans": 1,
          "right": "14 * 2000 = 28.000, lalu min(28000, 20000) menguncinya pada batas maksimal harian 20.000. Karena 14 > 10 -> 'Overstay / Cek'.",
          "wrong": [
            "Lupa efek pembatasan min(..., maks).",
            "",
            "14 > 10 masuk Overstay, bukan 5-10.",
            "50.000 untuk Mobil."
          ]
        },
        {
          "stage": "Tahap 3 • Normalisasi String Plat Nomor",
          "code": {
            "file": "app.py",
            "start": 40,
            "hl": [
              1
            ],
            "lines": [
              "plat = request.form.get('plat', '').strip().upper()",
              "if len(plat) < 4:"
            ]
          },
          "q": "Jika kasir mengetik `'  ab 4512 xy  '` (huruf kecil + spasi di pinggir), apa yang disimpan oleh baris yang disorot?",
          "opts": [
            "'ab 4512 xy'",
            "'AB 4512 XY'",
            "'AB4512XY'",
            "'ab'"
          ],
          "ans": 1,
          "right": ".strip() membuang spasi di awal & akhir (spasi tengah tetap ada), lalu .upper() mengubah seluruh huruf menjadi kapital 'AB 4512 XY'.",
          "wrong": [
            "Sudah diubah kapital oleh .upper().",
            "",
            "Spasi di tengah tetap dipertahankan.",
            "Tidak memotong huruf."
          ]
        },
        {
          "stage": "Tahap 2 • Variasi Sensor Raspberry Pi (Folder 02)",
          "code": {
            "file": "app.py (Kasus 02)",
            "start": 1,
            "hl": [
              2,
              3
            ],
            "lines": [
              "def evaluasi_ruangan(suhu, kelembapan, lokasi):",
              "    if suhu >= 35.0 or kelembapan >= 85: return 'Bahaya Overheat', '#DC2626'",
              "    elif suhu >= 28.0 or kelembapan >= 70: return 'Waspada Hangat', '#FACC15'",
              "    else: return 'Normal Aman', '#16A34A'"
            ]
          },
          "q": "Pada variasi studi kasus **Monitoring Ruangan Raspberry Pi** (Folder 02), jika `suhu = 26.5` tetapi `kelembapan = 88`, status apa yang keluar?",
          "opts": [
            "'Normal Aman' (#16A34A)",
            "'Waspada Hangat' (#FACC15)",
            "'Bahaya Overheat' (#DC2626)",
            "Error TypeError"
          ],
          "ans": 2,
          "right": "Operator `or` bernilai True bila salah satu ambang terlewati: kelembapan 88 >= 85 langsung memicu cabang 1 'Bahaya Overheat'!",
          "wrong": [
            "Suhu aman, tapi kelembapan tinggi.",
            "88 juga >= 85 sehingga tertangkap cabang pertama lebih dulu.",
            "",
            "26.5 float dan 88 int valid dibandingkan."
          ]
        },
        {
          "stage": "Tahap 3 • Validasi Panjang Minimum Plat",
          "code": {
            "file": "app.py",
            "start": 44,
            "hl": [
              1
            ],
            "lines": [
              "if len(plat) < 4 or jenis not in ('Motor', 'Mobil'):",
              "    return render_template('add.html', error='Plat min 4 huruf!')"
            ]
          },
          "q": "Apa kegunaan pengecekan `len(plat) < 4` setelah `plat.strip()` dijalankan?",
          "opts": [
            "Memastikan plat nomor tidak boleh kosong maupun terlalu pendek seperti 'A' atau 'AB'",
            "Membatasi plat nomor maksimal 4 huruf saja",
            "Memaksa user mengetik 4 baris",
            "Menghitung jumlah motor di parkir.db"
          ],
          "ans": 0,
          "right": "len(plat) < 4 menolak input panjang 0, 1, 2, atau 3 karakter sehingga plat minimal 4 karakter.",
          "wrong": [
            "",
            "Minimal 4 huruf, bukan maksimal 4.",
            "len() menghitung panjang string, bukan baris.",
            "Itu COUNT(*)."
          ]
        },
        {
          "stage": "Tahap 4 • Pencarian Plat Case-Insensitive",
          "code": {
            "file": "app.py",
            "start": 31,
            "hl": [
              1
            ],
            "lines": [
              "q = request.args.get('q', '').strip().upper()",
              "rows = conn.execute('SELECT * FROM parkir WHERE plat LIKE ?', (f'%{q}%',)).fetchall()"
            ]
          },
          "q": "Mengapa baris 31 ikut memanggil `.upper()` pada kata pencarian `q`, padahal LIKE di SQLite umumnya tidak membedakan besar-kecil?",
          "opts": [
            "Agar tampilan input `value='{{ q }}'` dan konsistensi dengan kolom `plat` yang disimpan kapital tetap rapi",
            "Karena LIKE di SQLite akan crash tanpa .upper()",
            "Supaya mencari hanya area parkir",
            "Untuk membalik urutan huruf plat"
          ],
          "ans": 0,
          "right": "Menjaga keseragaman format pencarian dengan nilai kapital di DB sekaligus menampilkan teks rapi di kotak search.",
          "wrong": [
            "",
            "LIKE tidak crash tanpa .upper().",
            "Mencari di kolom plat.",
            "Itu [::-1]."
          ]
        },
        {
          "stage": "Tahap 4 • Query Agregat SUM",
          "code": {
            "file": "app.py",
            "start": 34,
            "hl": [
              1
            ],
            "lines": [
              "total = conn.execute('SELECT COALESCE(SUM(biaya), 0) FROM parkir').fetchone()[0]"
            ]
          },
          "q": "Bagaimana cara mengubah query di atas jika penguji saat interview memintamu menghitung **hanya total pendapatan dari 'Motor'**?",
          "opts": [
            "SELECT COALESCE(SUM(biaya), 0) FROM parkir WHERE jenis = 'Motor'",
            "SELECT SUM(Motor) FROM parkir",
            "SELECT COUNT(*) FROM parkir WHERE jenis = 'Motor'",
            "UPDATE parkir SET biaya = 0"
          ],
          "ans": 0,
          "right": "Cukup tambahkan filter `WHERE jenis = 'Motor'` di akhir query SUM(biaya)!",
          "wrong": [
            "",
            "Tidak ada kolom bernama Motor.",
            "COUNT(*) menghitung jumlah kendaraan, bukan nominal Rp.",
            "Itu perintah ubah data."
          ]
        },
        {
          "stage": "Tahap 3 • Ternary Expression Python",
          "code": {
            "file": "app.py",
            "start": 21,
            "hl": [
              1,
              2
            ],
            "lines": [
              "tarif = 2000 if jenis == 'Motor' else 5000",
              "maks = 20000 if jenis == 'Motor' else 50000"
            ]
          },
          "q": "Apa nama pola penulisan `2000 if jenis == 'Motor' else 5000` dan apa hasilnya jika `jenis == 'Mobil'`?",
          "opts": [
            "Looping for -> hasil 2000",
            "Ternary conditional expression (if-else 1 baris) -> hasil 5000",
            "List comprehension -> hasil [2000, 5000]",
            "Lambda function -> hasil None"
          ],
          "ans": 1,
          "right": "Conditional expression 1 baris menyingkat 4 baris if-else biasa: jika jenis bukan 'Motor', langsung memilih nilai setelah `else` yaitu 5000.",
          "wrong": [
            "Bukan loop.",
            "",
            "List pakai kurung siku [...].",
            "Lambda memakai kata kunci lambda."
          ]
        },
        {
          "stage": "Tahap 5 • Validasi Dropdown Area",
          "code": {
            "file": "app.py",
            "start": 44,
            "hl": [
              1
            ],
            "lines": [
              "if len(plat) < 4 or jenis not in ('Motor', 'Mobil') or area not in ('Barat', 'Timur', 'Basement'):",
              "    return render_template('add.html', error='Input wajib valid!')"
            ]
          },
          "q": "Mengapa jika kita menambah opsi baru `'Utara'` di `<select name='area'>` pada add.html, kita WAJIB ikut menambah `'Utara'` di tuple Python pada baris 44?",
          "opts": [
            "Jika lupa menambahkannya di tuple Python, setiap user yang memilih 'Utara' akan ditolak validasi `area not in (...)`!",
            "Karena HTML tidak mengizinkan 4 option",
            "Agar SQLite menghapus kolom area",
            "Karena browser memblokir kata Utara"
          ],
          "ans": 0,
          "right": "Whitelist di Flask harus selalu sinkron dengan daftar <option> di HTML.",
          "wrong": [
            "",
            "HTML bebas punya banyak option.",
            "Tidak terkait struktur DB.",
            "Browser tidak memblokir teks apa pun."
          ]
        },
        {
          "stage": "Tahap 1 • Cek Rentang Jam Parkir",
          "code": {
            "file": "app.py",
            "start": 46,
            "hl": [
              2
            ],
            "lines": [
              "jam = int(jam_s)",
              "if not (1 <= jam <= 48):",
              "    return render_template('add.html', error='Lama parkir harus 1-48 jam!')"
            ]
          },
          "q": "Jika user memasukkan `lama_jam = 0`, apa yang terjadi pada kode di atas?",
          "opts": [
            "Disimpan dengan biaya Rp 0 dan status Normal",
            "`not (1 <= 0 <= 48)` bernilai True -> menampilkan pesan error 'Lama parkir harus 1-48 jam!' dan membatalkan INSERT",
            "Crash DivisionByZeroError",
            "Biaya menjadi 20000"
          ],
          "ans": 1,
          "right": "1 <= 0 adalah False, lalu `not False` menjadi True sehingga langsung masuk blok error dan me-return sebelum INSERT.",
          "wrong": [
            "Ditolak validasi.",
            "",
            "Tidak ada pembagian nol.",
            "Tidak tersimpan ke DB."
          ]
        },
        {
          "stage": "Tahap 5 • Alur Lengkap Saat Delete",
          "code": {
            "file": "app.py",
            "start": 55,
            "hl": [
              2,
              3
            ],
            "lines": [
              "@app.route('/delete/<int:id>')",
              "def delete(id):",
              "    conn = connectdb()",
              "    conn.execute('DELETE FROM parkir WHERE id = ?', (id,))",
              "    conn.commit(); conn.close(); return redirect(url_for('index'))"
            ]
          },
          "q": "Setelah 1 kendaraan dihapus lewat `/delete/2`, apa yang otomatis terjadi dengan angka `Total Pemasukan Parkir` di halaman utama?",
          "opts": [
            "Tetap memakai total lama sampai server di-restart",
            "Otomatis berkurang menyesuaikan sisa data di database karena redirect kembali memanggil index() yang menjalankan query SUM(biaya) ulang",
            "Menjadi 0 secara permanen",
            "Harus dihitung manual oleh admin"
          ],
          "ans": 1,
          "right": "Karena index() selalu membaca ulang data & menghitung SUM(biaya) dari SQLite tiap kali dibuka lewat GET '/', total pemasukan langsung akurat!",
          "wrong": [
            "Tidak di-cache; selalu query fresh dari SQLite.",
            "",
            "Hanya berkurang sejumlah biaya kendaraan #2.",
            "Terhitung otomatis oleh SQL."
          ]
        }
      ]
    },
    {
      "id": "kredit",
      "num": 12,
      "badge": "KASUS #12 • FOLDER 12 (RASIO & FILTER)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/12 Pengajuan Kredit UMKM",
      "title": "Evaluasi Kelayakan Kredit UMKM",
      "source": "Evaluasi Kredit UMKM",
      "color": "#4338ca",
      "targetMin": 35,
      "story": "Koperasi mahasiswa dan pelaku UMKM ingin membuat aplikasi web evaluasi kredit menggunakan Python Flask + SQLite untuk menilai permohonan pinjaman berdasarkan omzet usaha, nominal pinjaman, tenor, serta skor riwayat pembayaran dengan aturan keputusan bertingkat.",
      "schema": "CREATE TABLE IF NOT EXISTS pengajuan (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    pemohon TEXT NOT NULL,\n    usaha TEXT NOT NULL,\n    omzet INTEGER NOT NULL,\n    pinjaman INTEGER NOT NULL,\n    tenor TEXT NOT NULL,\n    skor INTEGER NOT NULL,\n    keputusan TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama Pemohon (input text)",
        "2) Nama Usaha (input text)",
        "3) Omzet Usaha per Bulan dalam Rupiah (input integer >= 500000)",
        "4) Nominal Pinjaman Diajukan dalam Rupiah (input integer >= 500000)",
        "5) Tenor Pinjaman (dropdown <select>: '6 Bulan', '12 Bulan', '24 Bulan')",
        "6) Skor Riwayat Kredit skala 1 - 10 (input bilangan bulat 1 - 10) Rancang fungsi evaluasi_kredit(omzet, pinjaman, skor) yang mengembalikan 2 nilai sekaligus (keputusan, kode_warna):",
        "**Aturan:** 1. Jika skor < 5 or pinjaman > (omzet * 6) -> ('Risiko Tinggi (Ditolak)', '#DC2626')  [Merah]",
        "**Aturan:** 2. Jika 5 <= skor <= 7 or pinjaman > (omzet * 3) -> ('Perlu Survei', '#FACC15')       [Kuning]",
        "**Aturan:** 3. Jika skor >= 8 and pinjaman <= (omzet * 3) -> ('Layak Disetujui', '#16A34A')       [Hijau]",
        "- Nama pemohon (tanpa angka) dan nama usaha tidak boleh kosong.",
        "- Omzet dan nominal pinjaman wajib bilangan bulat >= 500000.",
        "- Tenor wajib dipilih dari dropdown.",
        "- Skor riwayat wajib bilangan bulat 1 - 10.",
        "- Tampilkan tabel pengajuan di '/', filter keputusan, Edit nominal/skor (hitung ulang keputusan), dan Hapus."
      ],
      "steps": [
        "Tahap 1 — Buka folder `12 Pengajuan Kredit UMKM`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `pengajuan`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def evaluasi_kredit(omzet, pinjaman, skor):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=` + Filter `?filter=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"kredit_umkm.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS pengajuan (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            pemohon TEXT NOT NULL,\n            usaha TEXT NOT NULL,\n            omzet INTEGER NOT NULL,\n            pinjaman INTEGER NOT NULL,\n            tenor TEXT NOT NULL,\n            skor INTEGER NOT NULL,\n            keputusan TEXT NOT NULL,\n            warna TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef evaluasi_kredit(omzet, pinjaman, skor):\n    if skor < 5 or pinjaman > (omzet * 6):\n        return \"Risiko Tinggi (Ditolak)\", \"#DC2626\"\n    elif 5 <= skor <= 7 or pinjaman > (omzet * 3):\n        return \"Perlu Survei\", \"#FACC15\"\n    else:\n        return \"Layak Disetujui\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        pemohon = request.form.get(\"pemohon\", \"\").strip()\n        usaha = request.form.get(\"usaha\", \"\").strip()\n        omzet_s = request.form.get(\"omzet\", \"\").strip()\n        pinj_s = request.form.get(\"pinjaman\", \"\").strip()\n        tenor = request.form.get(\"tenor\", \"\").strip()\n        skor_s = request.form.get(\"skor\", \"\").strip()\n\n        if not pemohon or any(c.isdigit() for c in pemohon) or not usaha:\n            return None, \"Nama pemohon (tanpa angka) dan nama usaha wajib diisi!\"\n        if not omzet_s.isdigit() or int(omzet_s) < 500000 or not pinj_s.isdigit() or int(pinj_s) < 500000:\n            return None, \"Omzet & nominal pinjaman wajib angka >= Rp 500.000!\"\n        omzet = int(omzet_s); pinjaman = int(pinj_s)\n        if tenor not in (\"6 Bulan\", \"12 Bulan\", \"24 Bulan\"):\n            return None, \"Tenor pinjaman wajib dipilih!\"\n        try:\n            skor = int(skor_s)\n            if not (1 <= skor <= 10):\n                return None, \"Skor riwayat wajib bulat 1 - 10!\"\n        except ValueError:\n            return None, \"Skor riwayat wajib bulat 1 - 10!\"\n\n        keputusan, warna = evaluasi_kredit(omzet, pinjaman, skor)\n        return (pemohon, usaha, omzet, pinjaman, tenor, skor, keputusan, warna), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    flt = request.args.get(\"filter\", \"\").strip()\n    if flt in ('Layak Disetujui', 'Perlu Survei', 'Risiko Tinggi (Ditolak)'):\n        rows = conn.execute(\"SELECT * FROM pengajuan WHERE keputusan = ? ORDER BY id DESC\", (flt,)).fetchall()\n    elif q:\n        rows = conn.execute(\"SELECT * FROM pengajuan WHERE pemohon LIKE ? OR usaha LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM pengajuan ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM pengajuan WHERE keputusan = 'Layak Disetujui'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan, flt=flt)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO pengajuan (pemohon, usaha, omzet, pinjaman, tenor, skor, keputusan, warna) VALUES (?, ?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM pengajuan WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE pengajuan SET pemohon = ?, usaha = ?, omzet = ?, pinjaman = ?, tenor = ?, skor = ?, keputusan = ?, warna = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM pengajuan WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.pemohon }}</td><td>{{ r.usaha }}</td><td>{{ r.omzet }}</td><td>{{ r.pinjaman }}</td><td>{{ r.tenor }}</td><td>{{ r.skor }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.keputusan }}</span></td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"9\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Nama Pemohon:</label>\n        <input type=\"text\" name=\"pemohon\" value=\"{{ form.get('pemohon', '') }}\" placeholder=\"Nama pemohon\" required>\n        <label>Nama Usaha:</label>\n        <input type=\"text\" name=\"usaha\" value=\"{{ form.get('usaha', '') }}\" placeholder=\"Nama usaha UMKM\" required>\n        <label>Omzet / Bulan (Rp >=500rb):</label>\n        <input type=\"number\" name=\"omzet\" value=\"{{ form.get('omzet', '') }}\" min=\"500000\" required>\n        <label>Nominal Pinjaman (>=500rb):</label>\n        <input type=\"number\" name=\"pinjaman\" value=\"{{ form.get('pinjaman', '') }}\" min=\"500000\" required>\n        <label>Tenor Pinjaman:</label>\n        <select name=\"tenor\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"6 Bulan\" {% if (form.get(\"tenor\")) == '6 Bulan' %}selected{% endif %}>6 Bulan</option>\n            <option value=\"12 Bulan\" {% if (form.get(\"tenor\")) == '12 Bulan' %}selected{% endif %}>12 Bulan</option>\n            <option value=\"24 Bulan\" {% if (form.get(\"tenor\")) == '24 Bulan' %}selected{% endif %}>24 Bulan</option>\n        </select>\n        <label>Skor Riwayat Kredit (1-10):</label>\n        <input type=\"number\" name=\"skor\" value=\"{{ form.get('skor', '') }}\" min=\"1\" max=\"10\" required>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"tenor\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"6 Bulan\" {% if (row.tenor) == '6 Bulan' %}selected{% endif %}>6 Bulan</option>\n            <option value=\"12 Bulan\" {% if (row.tenor) == '12 Bulan' %}selected{% endif %}>12 Bulan</option>\n            <option value=\"24 Bulan\" {% if (row.tenor) == '24 Bulan' %}selected{% endif %}>24 Bulan</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 2 • Rasio Pinjaman terhadap Omzet",
          "q": "Di kasus Kredit UMKM (`evaluasi_kredit`), omzet bulanan usaha = `Rp 5.000.000`, `skor = 8` (bagus), tetapi pinjaman yang diajukan = `Rp 40.000.000` (8x omzet). Apa keputusannya?",
          "opts": [
            "'Risiko Tinggi (Ditolak)', '#DC2626'",
            "'Perlu Survei', '#FACC15'",
            "'Layak Disetujui', '#16A34A'",
            "Lolos karena skor >= 8"
          ],
          "ans": 0,
          "right": "`pinjaman > (omzet * 6)` -> `40jt > 30jt` bernilai True! Karena memakai `or`, cabang 1 langsung menolak meski skor kreditnya 8.",
          "wrong": [
            "",
            "Melebihi batas maksimal 6x omzet sehingga langsung cabang 1.",
            "Terlalu besar dibanding omzet.",
            "Skor bagus tidak mengalahkan syarat rasio maksimal 6x omzet."
          ],
          "code": {
            "file": "app.py",
            "start": 28,
            "hl": [
              2
            ],
            "lines": [
              "def evaluasi_kredit(omzet, pinjaman, skor):",
              "    if skor < 5 or pinjaman > (omzet * 6): return \"Risiko Tinggi (Ditolak)\", \"#DC2626\"",
              "    elif 5 <= skor <= 7 or pinjaman > (omzet * 3): return \"Perlu Survei\", \"#FACC15\"",
              "    return \"Layak Disetujui\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 2 • Uji Batas Kuning (Perlu Survei)",
          "q": "Jika `omzet = 10.000.000`, `pinjaman = 40.000.000` (4x omzet), dan `skor = 9`, mengapa keputusan akhirnya `'Perlu Survei'` (#FACC15)?",
          "opts": [
            "Tidak melanggar > 6x omzet, tapi masuk cabang `elif` syarat `pinjaman > (omzet * 3)` karena 40jt > 30jt!",
            "Karena skor 9 di bawah 10",
            "Karena 40jt < 10jt",
            "Karena tenor wajib 24 bulan"
          ],
          "ans": 0,
          "right": "Cabang 1 False (`9 >= 5` dan `40jt <= 60jt`). Masuk cabang 2 `elif`: `pinjaman > 30jt` bernilai True -> `'Perlu Survei'`.",
          "wrong": [
            "",
            "Skor 9 aman.",
            "40jt > 30jt.",
            "Tenor tidak masuk perhitungan `evaluasi_kredit`."
          ],
          "code": {
            "file": "app.py",
            "start": 29,
            "hl": [
              3
            ],
            "lines": [
              "if skor < 5 or pinjaman > (omzet * 6): return \"Risiko Tinggi (Ditolak)\", \"#DC2626\"",
              "elif 5 <= skor <= 7 or pinjaman > (omzet * 3): return \"Perlu Survei\", \"#FACC15\"",
              "else: return \"Layak Disetujui\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi Omzet & Pinjaman > 0",
          "q": "Apa akibatnya bila pelaku usaha mengisi `omzet = '0'` atau `pinjaman = '-500000'`?",
          "opts": [
            "Ditolak validasi `if omzet <= 0 or pinjaman <= 0 or not (1 <= skor <= 10):` dan simpan dibatalkan",
            "Disimpan dengan keputusan Layak",
            "Otomatis diubah jadi 1 juta",
            "Memicu DivisionByZeroError"
          ],
          "ans": 0,
          "right": "Bisnis tanpa omzet (> 0) atau pinjaman nol/negatif langsung dicegat oleh satpam validasi `proses_input()`.",
          "wrong": [
            "",
            "Berhenti sebelum memanggil `evaluasi_kredit`.",
            "Tidak mengubah angka otomatis.",
            "Tidak ada pembagian omzet."
          ],
          "code": {
            "file": "app.py",
            "start": 46,
            "hl": [
              2,
              3
            ],
            "lines": [
              "omzet = int(omz_s); pinjaman = int(pinj_s); skor = int(skor_s)",
              "if omzet <= 0 or pinjaman <= 0 or not (1 <= skor <= 10):",
              "    return None, \"Omzet (>0), pinjaman (>0), dan skor (1-10) harus valid!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Filter Keputusan di Index",
          "q": "Link `/?filter=Layak+Disetujui` pada halaman `/` menampilkan hanya pengajuan layak. Kolom & query SQL mana yang dijalankan?",
          "opts": [
            "SELECT * FROM pengajuan WHERE keputusan = ? ORDER BY id DESC",
            "SELECT * FROM pengajuan WHERE usaha LIKE ?",
            "UPDATE pengajuan SET keputusan = 'Layak Disetujui'",
            "DELETE FROM pengajuan WHERE keputusan = ?"
          ],
          "ans": 0,
          "right": "Di kasus 12, `filter_col` memeriksa `keputusan` (`'Layak Disetujui'`, `'Perlu Survei'`, `'Risiko Tinggi (Ditolak)'`) memakai parameterized query `?`.",
          "wrong": [
            "",
            "Itu pencarian `?q=`.",
            "Filter tidak mengubah isi database.",
            "Filter hanya membaca data."
          ],
          "code": {
            "file": "app.py",
            "start": 65,
            "hl": [
              2,
              3
            ],
            "lines": [
              "flt = request.args.get(\"filter\", \"\").strip()",
              "if flt in ('Layak Disetujui', 'Perlu Survei', 'Risiko Tinggi (Ditolak)'):",
              "    rows = conn.execute(\"SELECT * FROM pengajuan WHERE keputusan = ? ORDER BY id DESC\", (flt,)).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Prioritas Search vs Filter",
          "q": "Perhatikan blok `if flt in ...: ... elif q: ... else: ...` pada `index()`. Jika user mengklik tombol filter saat bar `q` kosong, blok mana yang jalan?",
          "opts": [
            "Blok pertama `if flt in ...` langsung jalan menyaring sesuai status keputusan yang dipilih",
            "Masuk ke `else` menampilkan semua data",
            "Error karena q kosong",
            "Masuk ke `elif q:`"
          ],
          "ans": 0,
          "right": "Saat tombol filter diklik, URL berubah menjadi `/?filter=...` tanpa `q`, sehingga blok `if flt in ...` aktif.",
          "wrong": [
            "",
            "Masuk `else` hanya kalau baik `filter` maupun `q` tidak diisi.",
            "q boleh kosong.",
            "`elif q:` hanya jalan kalau `flt` kosong."
          ],
          "code": {
            "file": "app.py",
            "start": 66,
            "hl": [
              2,
              4
            ],
            "lines": [
              "if flt in ('Layak Disetujui', 'Perlu Survei', 'Risiko Tinggi (Ditolak)'):",
              "    rows = conn.execute(\"SELECT * FROM pengajuan WHERE keputusan = ? ORDER BY id DESC\", (flt,)).fetchall()",
              "elif q:",
              "    rows = conn.execute(\"SELECT * FROM pengajuan WHERE pemohon LIKE ? OR usaha LIKE ? ORDER BY id DESC\", ...).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Menghitung Jumlah Disetujui",
          "q": "Angka ringkasan `'Pengajuan Layak Disetujui'` di halaman `/` dihitung dengan query SQL...",
          "opts": [
            "SELECT COUNT(*) FROM pengajuan WHERE keputusan = 'Layak Disetujui'",
            "SELECT SUM(pinjaman) FROM pengajuan",
            "SELECT AVG(skor) FROM pengajuan",
            "SELECT MAX(omzet) FROM pengajuan"
          ],
          "ans": 0,
          "right": "Query ringkasan menghitung berapa banyak pengajuan yang lolos dengan label `'Layak Disetujui'`.",
          "wrong": [
            "",
            "Itu menjumlah nominal pinjaman.",
            "Itu rata-rata skor.",
            "Itu omzet tertinggi."
          ],
          "code": {
            "file": "app.py",
            "start": 74,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COUNT(*) FROM pengajuan WHERE keputusan = 'Layak Disetujui'\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Whitelist Tenor Angsuran",
          "q": "Mengapa kolom `tenor` dicek dengan `if tenor not in ('6 Bulan', '12 Bulan', '24 Bulan'):`?",
          "opts": [
            "Memastikan nilai tenor yang dikirim POST benar-benar salah satu dari 3 pilihan resmi di dropdown",
            "Membatasi panjang nama usaha maksimal 6 huruf",
            "Menghapus angka bulan",
            "Menghitung bunga otomatis"
          ],
          "ans": 0,
          "right": "Whitelist dropdown menjaga konsistensi data pilihan angsuran dari modifikasi form liar.",
          "wrong": [
            "",
            "Bukan panjang nama usaha.",
            "Teks tetap `'12 Bulan'` utuh.",
            "Bunga tidak dihitung di skema ini."
          ],
          "code": {
            "file": "app.py",
            "start": 52,
            "hl": [
              1
            ],
            "lines": [
              "if tenor not in (\"6 Bulan\", \"12 Bulan\", \"24 Bulan\"):",
              "    return None, \"Tenor pinjaman wajib dipilih!\""
            ]
          }
        },
        {
          "stage": "Tahap 5 • Edit Menghitung Ulang Keputusan",
          "q": "Pelaku UMKM awalnya ditolak karena mengajukan Rp 80jt. Saat di-edit via `/edit/1` pinjamannya diturunkan menjadi Rp 15jt, kenapa badge merah otomatis jadi hijau?",
          "opts": [
            "Karena route `/edit/1` memanggil `proses_input()` yang mengeksekusi ulang `evaluasi_kredit()` dengan nominal pinjaman 15jt lalu menimpa hasil di DB",
            "Karena warna tidak disimpan di database",
            "Karena browser mengedit tabel secara offline",
            "Karena tombol Delete dijalankan"
          ],
          "ans": 0,
          "right": "Baik `keputusan` maupun `warna` tersimpan di tabel SQLite dan dihitung ulang tiap kali `UPDATE` pada `/edit/<id>` berhasil.",
          "wrong": [
            "",
            "Warna disimpan di kolom `warna` SQLite.",
            "Semua diproses server Flask.",
            "Delete tidak dipakai saat Edit."
          ],
          "code": {
            "file": "app.py",
            "start": 98,
            "hl": [
              1,
              2
            ],
            "lines": [
              "data, error = proses_input(existing=row)",
              "conn.execute(\"UPDATE pengajuan SET ... keputusan = ?, warna = ? WHERE id = ?\", (*data, id))"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Tombol Edit vs Reset Filter",
          "q": "Di bagian atas halaman `index.html`, tombol `Semua` pada bar filter mengarah ke `{{ url_for('index') }}`. Apa efeknya saat diklik?",
          "opts": [
            "Membuka `'/'` polos tanpa parameter `?filter=`, sehingga `index()` masuk cabang `else` menampilkan seluruh pengajuan",
            "Menghapus seluruh isi tabel SQLite",
            "Membuka halaman Tambah Data",
            "Mengurutkan dari skor terkecil"
          ],
          "ans": 0,
          "right": "URL kembali bersih ke `'/'` tanpa query string filter.",
          "wrong": [
            "",
            "Hanya membaca ulang semua data.",
            "Tambah Data itu `url_for('add')`.",
            "Tetap `ORDER BY id DESC`."
          ],
          "code": {
            "file": "templates/index.html",
            "start": 18,
            "hl": [
              2
            ],
            "lines": [
              "<div class='filters'>",
              "    <a href=\"{{ url_for('index') }}\" class='btn'>Semua</a>",
              "    <a href=\"{{ url_for('index', filter='Layak Disetujui') }}\" class='btn'>Layak Disetujui</a>"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Input Nama Pemohon & Usaha",
          "q": "Jika kolom `pemohon` atau `usaha` cuma diisi spasi `'   '`, mengapa validasi tetap menolaknya?",
          "opts": [
            "Karena `.strip()` di Python memangkas spasi pinggir sehingga `'   '.strip()` menjadi string kosong `''` yang falsy pada `if not pemohon`",
            "Karena SQLite menghapus spasi",
            "Karena HTML tidak punya tombol spasi",
            "Karena kode harus huruf besar"
          ],
          "ans": 0,
          "right": "Selalu panggil `.strip()` sebelum mengecek `if not variabel:` agar spasi kosong tidak lolos sebagai data valid.",
          "wrong": [
            "",
            "SQLite tidak otomatis trim spasi; Python-lah yang melakukan `.strip()`.",
            "User bisa mengetik spasi di HTML.",
            "Huruf kecil maupun besar boleh."
          ],
          "code": {
            "file": "app.py",
            "start": 38,
            "hl": [
              1,
              2,
              3
            ],
            "lines": [
              "pemohon = request.form.get(\"pemohon\", \"\").strip()",
              "usaha = request.form.get(\"usaha\", \"\").strip()",
              "if not pemohon or not usaha:"
            ]
          }
        }
      ]
    },
    {
      "id": "lab",
      "num": 13,
      "badge": "KASUS #13 • FOLDER 13 (INVENTARIS SUM)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/13 Inventaris Perangkat Lab",
      "title": "Inventaris & Kelayakan Perangkat Lab",
      "source": "Inventaris Perangkat Lab",
      "color": "#0f766e",
      "targetMin": 35,
      "story": "Laboratorium komputer fakultas membutuhkan web inventaris berbasis Flask + SQLite untuk mendata perangkat keras (PC, Router, Switch, Proyektor), mengevaluasi kelayakan perangkat berdasarkan tahun pengadaan dan kondisi fisik, serta mencatat peminjaman perangkat antar dosen/asisten.",
      "schema": "CREATE TABLE IF NOT EXISTS perangkat (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    kode TEXT NOT NULL,\n    nama TEXT NOT NULL,\n    kategori TEXT NOT NULL,\n    tahun INTEGER NOT NULL,\n    unit INTEGER NOT NULL,\n    kondisi TEXT NOT NULL,\n    status_aset TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      "reqs": [
        "1) Kode Alat (input text, contoh: LAB-01)",
        "2) Nama Perangkat (input text)",
        "3) Kategori (dropdown <select>: 'PC Desktop', 'Jaringan/Router', 'Proyektor', 'IoT/Raspberry Pi')",
        "4) Tahun Pembelian (input bilangan bulat 2010 - 2026)",
        "5) Jumlah Unit (input bilangan bulat 1 - 100)",
        "6) Kondisi Fisik (dropdown <select>: 'Baik', 'Perlu Servis', 'Rusak Berat') Rancang fungsi status_kelayakan(tahun, kondisi) yang mengembalikan 2 nilai sekaligus (status_aset, kode_warna):",
        "**Aturan:** 1. Jika kondisi == 'Rusak Berat' or tahun < 2018 -> ('Perlu Penggantian', '#DC2626')  [Merah]",
        "**Aturan:** 2. Jika kondisi == 'Perlu Servis' or tahun <= 2021 -> ('Perlu Maintenance', '#FACC15') [Kuning]",
        "**Aturan:** 3. Selain itu -> ('Siap Pakai', '#16A34A')                                            [Hijau]",
        "- Kode alat dan nama perangkat wajib diisi.",
        "- Kategori dan kondisi fisik wajib dipilih dari dropdown.",
        "- Tahun pembelian wajib bilangan bulat antara 2010 - 2026.",
        "- Jumlah unit wajib bilangan bulat antara 1 - 100.",
        "- Halaman '/' memiliki fitur Search (?q= kode/nama perangkat), tombol Edit, dan Hapus.",
        "- Tampilkan total seluruh unit alat di atas tabel."
      ],
      "steps": [
        "Tahap 1 — Buka folder `13 Inventaris Perangkat Lab`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `perangkat`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def status_kelayakan(tahun, kondisi):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"inventaris_lab.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS perangkat (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            kode TEXT NOT NULL,\n            nama TEXT NOT NULL,\n            kategori TEXT NOT NULL,\n            tahun INTEGER NOT NULL,\n            unit INTEGER NOT NULL,\n            kondisi TEXT NOT NULL,\n            status_aset TEXT NOT NULL,\n            warna TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef status_kelayakan(tahun, kondisi):\n    if kondisi == \"Rusak Berat\" or tahun < 2018:\n        return \"Perlu Penggantian\", \"#DC2626\"\n    elif kondisi == \"Perlu Servis\" or tahun <= 2021:\n        return \"Perlu Maintenance\", \"#FACC15\"\n    else:\n        return \"Siap Pakai\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        kode = request.form.get(\"kode\", \"\").strip().upper()\n        nama = request.form.get(\"nama\", \"\").strip()\n        kategori = request.form.get(\"kategori\", \"\").strip()\n        tahun_s = request.form.get(\"tahun\", \"\").strip()\n        unit_s = request.form.get(\"unit\", \"\").strip()\n        kondisi = request.form.get(\"kondisi\", \"\").strip()\n\n        if not kode or not nama:\n            return None, \"Kode alat dan nama perangkat wajib diisi!\"\n        if kategori not in (\"PC Desktop\", \"Jaringan/Router\", \"Proyektor\", \"IoT/Raspberry Pi\"):\n            return None, \"Kategori perangkat wajib dipilih!\"\n        try:\n            tahun = int(tahun_s); unit = int(unit_s)\n            if not (2010 <= tahun <= 2026) or not (1 <= unit <= 100):\n                return None, \"Tahun beli (2010-2026) dan jumlah unit (1-100) harus valid!\"\n        except ValueError:\n            return None, \"Tahun beli dan jumlah unit harus bilangan bulat!\"\n        if kondisi not in (\"Baik\", \"Perlu Servis\", \"Rusak Berat\"):\n            return None, \"Kondisi fisik wajib dipilih!\"\n\n        status_aset, warna = status_kelayakan(tahun, kondisi)\n        return (kode, nama, kategori, tahun, unit, kondisi, status_aset, warna), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM perangkat WHERE kode LIKE ? OR nama LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM perangkat ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COALESCE(SUM(unit), 0) FROM perangkat\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO perangkat (kode, nama, kategori, tahun, unit, kondisi, status_aset, warna) VALUES (?, ?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM perangkat WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE perangkat SET kode = ?, nama = ?, kategori = ?, tahun = ?, unit = ?, kondisi = ?, status_aset = ?, warna = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM perangkat WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.kode }}</td><td>{{ r.nama }}</td><td>{{ r.kategori }}</td><td>{{ r.tahun }}</td><td>{{ r.unit }}</td><td>{{ r.kondisi }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.status_aset }}</span></td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"9\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Kode Alat:</label>\n        <input type=\"text\" name=\"kode\" value=\"{{ form.get('kode', '') }}\" placeholder=\"Contoh: LAB-01\" required>\n        <label>Nama Perangkat:</label>\n        <input type=\"text\" name=\"nama\" value=\"{{ form.get('nama', '') }}\" placeholder=\"Contoh: Raspberry Pi 4\" required>\n        <label>Kategori:</label>\n        <select name=\"kategori\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"PC Desktop\" {% if (form.get(\"kategori\")) == 'PC Desktop' %}selected{% endif %}>PC Desktop</option>\n            <option value=\"Jaringan/Router\" {% if (form.get(\"kategori\")) == 'Jaringan/Router' %}selected{% endif %}>Jaringan/Router</option>\n            <option value=\"Proyektor\" {% if (form.get(\"kategori\")) == 'Proyektor' %}selected{% endif %}>Proyektor</option>\n            <option value=\"IoT/Raspberry Pi\" {% if (form.get(\"kategori\")) == 'IoT/Raspberry Pi' %}selected{% endif %}>IoT/Raspberry Pi</option>\n        </select>\n        <label>Tahun Beli (2010-2026):</label>\n        <input type=\"number\" name=\"tahun\" value=\"{{ form.get('tahun', '') }}\" min=\"2010\" max=\"2026\" required>\n        <label>Jumlah Unit (1-100):</label>\n        <input type=\"number\" name=\"unit\" value=\"{{ form.get('unit', '') }}\" min=\"1\" max=\"100\" required>\n        <label>Kondisi Fisik:</label>\n        <select name=\"kondisi\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Baik\" {% if (form.get(\"kondisi\")) == 'Baik' %}selected{% endif %}>Baik</option>\n            <option value=\"Perlu Servis\" {% if (form.get(\"kondisi\")) == 'Perlu Servis' %}selected{% endif %}>Perlu Servis</option>\n            <option value=\"Rusak Berat\" {% if (form.get(\"kondisi\")) == 'Rusak Berat' %}selected{% endif %}>Rusak Berat</option>\n        </select>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"kategori\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"PC Desktop\" {% if (row.kategori) == 'PC Desktop' %}selected{% endif %}>PC Desktop</option>\n            <option value=\"Jaringan/Router\" {% if (row.kategori) == 'Jaringan/Router' %}selected{% endif %}>Jaringan/Router</option>\n            <option value=\"Proyektor\" {% if (row.kategori) == 'Proyektor' %}selected{% endif %}>Proyektor</option>\n            <option value=\"IoT/Raspberry Pi\" {% if (row.kategori) == 'IoT/Raspberry Pi' %}selected{% endif %}>IoT/Raspberry Pi</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 2 • Kondisi Pengadaan Lama",
          "q": "Pada fungsi `status_kelayakan(tahun, kondisi)` Inventaris Lab, router dibeli tahun `2016` dan kondisi fisiknya ditulis `'Baik'`. Status apa yang keluar?",
          "opts": [
            "'Perlu Penggantian', '#DC2626'",
            "'Perlu Maintenance', '#FACC15'",
            "'Siap Pakai', '#16A34A'",
            "Ditolak validasi"
          ],
          "ans": 0,
          "right": "Cabang pertama memakai `or`: `tahun < 2018` (`2016 < 2018` True) langsung mengembalikan `'Perlu Penggantian', '#DC2626'`.",
          "wrong": [
            "",
            "2016 sudah di bawah batas 2018.",
            "Perangkat terlalu tua (< 2018) tetap ditandai merah.",
            "Tahun 2016 masuk rentang valid `2000 <= tahun <= 2026`."
          ],
          "code": {
            "file": "app.py",
            "start": 28,
            "hl": [
              2
            ],
            "lines": [
              "def status_kelayakan(tahun, kondisi):",
              "    if kondisi == \"Rusak Berat\" or tahun < 2018: return \"Perlu Penggantian\", \"#DC2626\"",
              "    elif kondisi == \"Perlu Servis\" or tahun <= 2021: return \"Perlu Maintenance\", \"#FACC15\"",
              "    return \"Siap Pakai\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Normalisasi Kode Aset",
          "q": "Pada baris `kode = request.form.get('kode', '').strip().upper()`, apa hasil akhirnya jika asisten lab mengetik `'  lab-pc-01 '`?",
          "opts": [
            "'LAB-PC-01'",
            "'lab-pc-01'",
            "'  LAB-PC-01 '",
            "Error ValueError"
          ],
          "ans": 0,
          "right": "`.strip()` membuang spasi di kiri-kanan, lalu `.upper()` mengubah semua huruf jadi kapital `'LAB-PC-01'`.",
          "wrong": [
            "",
            "`.upper()` mengkapitalkan huruf.",
            "`.strip()` menghapus spasi pinggir.",
            "String bebas diubah tanpa error."
          ],
          "code": {
            "file": "app.py",
            "start": 38,
            "hl": [
              1
            ],
            "lines": [
              "kode = request.form.get(\"kode\", \"\").strip().upper()"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi Tahun & Jumlah Unit",
          "q": "Jika asisten salah mengisi `tahun = '1980'` atau `unit = '0'`, mengapa aplikasi menolaknya sebelum menyentuh SQLite?",
          "opts": [
            "Karena tidak lolos syarat rentang `2000 <= tahun <= 2026` dan `1 <= unit <= 500` di `proses_input()`",
            "Karena `1980` dianggap teks",
            "Karena SQLite melarang angka 0",
            "Karena form memakai GET"
          ],
          "ans": 0,
          "right": "Validasi rentang menolak tahun pengadaan prasejarah dan jumlah unit nol/negatif agar inventaris akurat.",
          "wrong": [
            "",
            "1980 valid menjadi int, tapi ditolak oleh batas tahun.",
            "SQLite mengizinkan 0, logika bisnis kita yang melarangnya.",
            "Form tambah memakai POST."
          ],
          "code": {
            "file": "app.py",
            "start": 46,
            "hl": [
              2,
              3
            ],
            "lines": [
              "tahun = int(thn_s); unit = int(unit_s)",
              "if not (2000 <= tahun <= 2026) or not (1 <= unit <= 500):",
              "    return None, \"Tahun (2000-2026) dan jumlah unit (1-500) harus valid!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Ringkasan Total Unit COALESCE(SUM)",
          "q": "Pada halaman `/`, tertulis `'Total Unit Perangkat Terdata: ...'`. Mengapa query SQL memakai `COALESCE(SUM(unit), 0)` dan bukan `COUNT(*)`?",
          "opts": [
            "Karena 1 baris (misal PC Lab) bisa berisi `unit = 20`; `SUM(unit)` menjumlahkan total seluruh fisik unit, dan `COALESCE(..., 0)` mencegah hasil None saat kosong",
            "Karena COUNT(*) selalu error di SQLite",
            "Agar hanya PC saja yang dihitung",
            "Untuk mengalikan tahun dan unit"
          ],
          "ans": 0,
          "right": "Beda besar `COUNT(*)` (hitung jumlah baris jenis perangkat) vs `SUM(unit)` (jumlah total unit barang)! `COALESCE` mengganti `NULL` jadi `0`.",
          "wrong": [
            "",
            "COUNT(*) tidak error, cuma menghitung baris, bukan total unit.",
            "Semua kategori perangkat dijumlahkan.",
            "Tidak ada perkalian."
          ],
          "code": {
            "file": "app.py",
            "start": 72,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COALESCE(SUM(unit), 0) FROM perangkat\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Dua Dropdown di Satu Form",
          "q": "Form Inventaris Lab punya 2 `<select>` (`kategori` dan `kondisi`). Apa yang terjadi kalau `kategori` sudah dipilih tapi `kondisi` masih '-- Pilih --'?",
          "opts": [
            "Validasi Python menangkap `kondisi not in ('Baik', 'Perlu Servis', 'Rusak Berat')` dan menghentikan INSERT",
            "Otomatis dianggap 'Baik'",
            "Form tetap menyimpan tanpa kolom kondisi",
            "Browser mengganti nilainya menjadi 'PC/Laptop'"
          ],
          "ans": 0,
          "right": "Setiap dropdown punya tuple whitelist-nya sendiri sehingga keduanya wajib dipilih dengan nilai valid.",
          "wrong": [
            "",
            "Tidak ada tebak nilai default jika dropdown kosong.",
            "Kolom kondisi bertipe NOT NULL.",
            "Keduanya terpisah."
          ],
          "code": {
            "file": "app.py",
            "start": 51,
            "hl": [
              1,
              3
            ],
            "lines": [
              "if kategori not in (\"PC/Laptop\", \"Router/Switch\", \"Proyektor\", \"Kabel/Alat\"):",
              "    return None, \"Kategori perangkat wajib dipilih!\"",
              "if kondisi not in (\"Baik\", \"Perlu Servis\", \"Rusak Berat\"):",
              "    return None, \"Kondisi fisik wajib dipilih!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Pencarian Multi-Kolom",
          "q": "Query pencarian Inventaris Lab memeriksa `WHERE kode LIKE ? OR nama LIKE ?`. Parameter tuple `(f'%{q}%', f'%{q}%')` harus punya 2 elemen. Mengapa?",
          "opts": [
            "Karena di dalam string SQL terdapat 2 tanda tanya `?` (satu untuk `kode`, satu untuk `nama`) — jumlah tanda `?` dan elemen tuple wajib sama persis!",
            "Supaya query jalan 2 kali lebih cepat",
            "Karena SQLite mewajibkan minimal 2 kolom LIKE",
            "Agar kode error kalau nama kosong"
          ],
          "ans": 0,
          "right": "Jika ada 2 tanda `?` tapi tuple hanya berisi 1 item, SQLite langsung crash `sqlite3.ProgrammingError: Incorrect number of bindings`!",
          "wrong": [
            "",
            "Bukan soal kecepatan.",
            "1 tanda `?` sah bila hanya cari 1 kolom.",
            "Hanya memetakan posisi `?`."
          ],
          "code": {
            "file": "app.py",
            "start": 65,
            "hl": [
              2
            ],
            "lines": [
              "if q:",
              "    rows = conn.execute(\"SELECT * FROM perangkat WHERE kode LIKE ? OR nama LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Edit Tahun Pengadaan",
          "q": "Asisten mengedit kondisi proyektor tahun `2023` dari `'Perlu Servis'` menjadi `'Baik'` lewat `/edit/1`. Perubahan apa yang langsung terlihat di tabel utama?",
          "opts": [
            "`status_kelayakan()` otomatis menghitung ulang menjadi `'Siap Pakai'` dengan badge hijau `'#16A34A'`",
            "Badge tetap kuning sampai tahun diganti",
            "Unit proyektor bertambah 1",
            "Baris pindah ke paling bawah"
          ],
          "ans": 0,
          "right": "Kondisi `'Baik'` dan tahun `2023` (> 2021) tidak memicu cabang merah atau kuning, sehingga langsung berubah menjadi hijau `'Siap Pakai'`.",
          "wrong": [
            "",
            "Kondisi dan tahun dievaluasi ulang tiap Save Edit.",
            "Kolom unit hanya berubah kalau diinput baru.",
            "Tetap `ORDER BY id DESC`."
          ],
          "code": {
            "file": "app.py",
            "start": 96,
            "hl": [
              2,
              3
            ],
            "lines": [
              "if request.method == \"POST\":",
              "    data, error = proses_input(existing=row)",
              "    conn.execute(\"UPDATE perangkat SET ... status_aset = ?, warna = ? WHERE id = ?\", (*data, id))"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Tombol Reset Pencarian",
          "q": "Lihat kode `templates/index.html`: `{% if q %}<a href=\"{{ url_for('index') }}\" class='btn'>Reset</a>{% endif %}`. Kapan tombol Reset itu tampil?",
          "opts": [
            "Hanya ketika user sedang melakukan pencarian (variabel `q` tidak kosong)",
            "Selalu tampil setiap saat",
            "Hanya saat tabel kosong",
            "Saat tombol Hapus ditekan"
          ],
          "ans": 0,
          "right": "Ketika halaman `'/'` dibuka normal (`q == ''`), kondisi `{% if q %}` bernilai False sehingga UI tetap bersih tanpa tombol Reset yang tidak perlu.",
          "wrong": [
            "",
            "Hanya muncul saat ada query `q`.",
            "Saat tabel kosong tampil baris 'Belum ada data tersimpan'.",
            "Tidak terkait Hapus."
          ],
          "code": {
            "file": "templates/index.html",
            "start": 12,
            "hl": [
              3
            ],
            "lines": [
              "<form method=\"get\" action=\"{{ url_for('index') }}\" class=\"search-form\">",
              "    <input type=\"text\" name=\"q\" value=\"{{ q }}\" placeholder=\"Cari data...\">",
              "    <button type=\"submit\" class=\"btn\">Cari</button>",
              "    {% if q %}<a href=\"{{ url_for('index') }}\" class=\"btn\">Reset</a>{% endif %}",
              "</form>"
            ]
          }
        },
        {
          "stage": "Tahap 1 • Path Database Anti-Nyasar",
          "q": "Di bagian atas ke-15 `app.py`, kita menulis `BASE_DIR = os.path.dirname(os.path.abspath(__file__))` dan `DB_NAME = os.path.join(BASE_DIR, 'inventaris_lab.db')`. Apa tujuannya?",
          "opts": [
            "Memastikan file `.db` selalu dibuat di folder yang sama persis dengan `app.py`, tidak nyasar ke folder induk meski terminal dijalankan dari path lain",
            "Mengupload file .db ke GitHub",
            "Membuat tabel SQLite otomatis terenkripsi",
            "Mengubah nama app.py"
          ],
          "ans": 0,
          "right": "Triks VS Code yang sangat menyelamatkan saat ujian: kalau terminal kamu lagi terbuka di folder luar lalu nge-run `app.py`, `.db` tetap berada di dalam folder project!",
          "wrong": [
            "",
            "Lokal di komputer saja.",
            "Tidak mengenkripsi.",
            "Hanya menyusun path file."
          ],
          "code": {
            "file": "app.py",
            "start": 44,
            "hl": [
              2,
              3
            ],
            "lines": [
              "app = Flask(__name__)",
              "BASE_DIR = os.path.dirname(os.path.abspath(__file__))",
              "DB_NAME = os.path.join(BASE_DIR, \"inventaris_lab.db\")"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Menampilkan Nilai Lama pada 2 Dropdown Edit",
          "q": "Pada `templates/edit.html`, mengapa `<select name='kategori'>` dan `<select name='kondisi'>` masing-masing butuh blok `{% if row.kolom == ... %}selected{% endif %}`?",
          "opts": [
            "Supaya saat halaman Edit dibuka, kedua dropdown langsung menampilkan kategori dan kondisi lama yang tersimpan di DB, bukan balik ke `-- Pilih --`!",
            "Agar user tidak bisa mengubah kondisi",
            "Supaya warna CSS berubah",
            "Karena HTML melarang 2 select dalam 1 form"
          ],
          "ans": 0,
          "right": "Tanpa `selected`, setiap buka Edit user harus memilih ulang kedua dropdown meskipun cuma mau ubah 1 kolom saja.",
          "wrong": [
            "",
            "User bebas memilih ulang opsi lain sebelum Update.",
            "Tidak memengaruhi warna CSS.",
            "1 form boleh punya banyak select."
          ],
          "code": {
            "file": "templates/edit.html",
            "start": 27,
            "hl": [
              2,
              3
            ],
            "lines": [
              "<select name=\"kondisi\" required>",
              "    <option value=\"Baik\" {% if (row.kondisi) == 'Baik' %}selected{% endif %}>Baik</option>",
              "    <option value=\"Perlu Servis\" {% if (row.kondisi) == 'Perlu Servis' %}selected{% endif %}>Perlu Servis</option>"
            ]
          }
        }
      ]
    },
    {
      "id": "jaringan",
      "num": 14,
      "badge": "KASUS #14 • FOLDER 14 (NOC DIAGNOSTIK)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/14 Pelaporan Keamanan Jaringan",
      "title": "Diagnostik Kualitas & Gangguan Jaringan",
      "source": "Keamanan & Ping Jaringan",
      "color": "#be123c",
      "targetMin": 35,
      "story": "Divisi NOC jaringan kampus ingin membangun log diagnostik web sederhana memakai Flask + SQLite untuk mencatat laporan ping latency dan packet loss dari beberapa gedung, mengklasifikasikan keparahan gangguan secara otomatis, serta melacak laporan yang sudah selesai ditangani teknisi.",
      "schema": "CREATE TABLE IF NOT EXISTS log_jaringan (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    host TEXT NOT NULL,\n    gedung TEXT NOT NULL,\n    packet_loss REAL NOT NULL,\n    latency INTEGER NOT NULL,\n    diagnosa TEXT NOT NULL,\n    warna TEXT NOT NULL,\n    status TEXT NOT NULL\n);",
      "reqs": [
        "1) Host / IP Target (input text, contoh: 192.168.1.1)",
        "2) Lokasi Gedung (dropdown <select>: 'Gedung A', 'Gedung B', 'Perpustakaan', 'Asrama')",
        "3) Packet Loss dalam Persen (input angka 0.0 - 100.0)",
        "4) Rata-rata Latency dalam ms (input bilangan bulat 1 - 5000) Rancang fungsi diagnosa_jaringan(packet_loss, latency) yang mengembalikan 2 nilai sekaligus (status_jaringan, kode_warna):",
        "**Aturan:** 1. Jika packet_loss >= 15.0 or latency >= 250 -> ('Gangguan Berat', '#DC2626')   [Merah]",
        "**Aturan:** 2. Jika packet_loss >= 5.0 or latency >= 100 -> ('Koneksi Melambat', '#FACC15')  [Kuning]",
        "**Aturan:** 3. Selain itu -> ('Jaringan Stabil', '#16A34A')                                  [Hijau]",
        "- Host / IP target wajib diisi (tidak boleh kosong).",
        "- Lokasi gedung wajib dipilih dari dropdown.",
        "- Packet loss wajib angka (float) antara 0.0 - 100.0.",
        "- Latency wajib bilangan bulat antara 1 - 5000 ms.",
        "- Status penanganan awal = 'Open'; tambahkan route /tangani/<int:id> -> 'Resolved'.",
        "- Tambahkan pencarian gedung/IP, Edit log, dan Hapus log."
      ],
      "steps": [
        "Tahap 1 — Buka folder `14 Pelaporan Keamanan Jaringan`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `log_jaringan`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def diagnosa_jaringan(packet_loss, latency):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, dan tombol 1-klik `/tangani/<int:id>` (ubah status -> 'Resolved'), lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"jaringan.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS log_jaringan (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            host TEXT NOT NULL,\n            gedung TEXT NOT NULL,\n            packet_loss REAL NOT NULL,\n            latency INTEGER NOT NULL,\n            diagnosa TEXT NOT NULL,\n            warna TEXT NOT NULL,\n            status TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef diagnosa_jaringan(packet_loss, latency):\n    if packet_loss >= 15.0 or latency >= 250:\n        return \"Gangguan Berat\", \"#DC2626\"\n    elif packet_loss >= 5.0 or latency >= 100:\n        return \"Koneksi Melambat\", \"#FACC15\"\n    else:\n        return \"Jaringan Stabil\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        host = request.form.get(\"host\", \"\").strip()\n        gedung = request.form.get(\"gedung\", \"\").strip()\n        loss_s = request.form.get(\"packet_loss\", \"\").strip().replace(\",\", \".\")\n        lat_s = request.form.get(\"latency\", \"\").strip()\n\n        if not host:\n            return None, \"Host / IP target tidak boleh kosong!\"\n        if gedung not in (\"Gedung A\", \"Gedung B\", \"Perpustakaan\", \"Asrama\"):\n            return None, \"Lokasi gedung wajib dipilih!\"\n        try:\n            packet_loss = float(loss_s)\n            if not (0.0 <= packet_loss <= 100.0):\n                return None, \"Packet loss harus 0.0 - 100.0%!\"\n        except ValueError:\n            return None, \"Packet loss harus berupa angka!\"\n        try:\n            latency = int(lat_s)\n            if not (1 <= latency <= 5000):\n                return None, \"Latency harus bulat 1 - 5000 ms!\"\n        except ValueError:\n            return None, \"Latency harus bulat 1 - 5000 ms!\"\n\n        diagnosa, warna = diagnosa_jaringan(packet_loss, latency)\n        status = existing[\"status\"] if existing else \"Open\"\n        return (host, gedung, packet_loss, latency, diagnosa, warna, status), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM log_jaringan WHERE host LIKE ? OR gedung LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM log_jaringan ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM log_jaringan WHERE status = 'Open'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO log_jaringan (host, gedung, packet_loss, latency, diagnosa, warna, status) VALUES (?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM log_jaringan WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE log_jaringan SET host = ?, gedung = ?, packet_loss = ?, latency = ?, diagnosa = ?, warna = ?, status = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n@app.route(\"/tangani/<int:id>\")\ndef tangani(id):\n    conn = connectdb()\n    conn.execute(\"UPDATE log_jaringan SET status = 'Resolved' WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM log_jaringan WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.host }}</td><td>{{ r.gedung }}</td><td>{{ r.packet_loss }}</td><td>{{ r.latency }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.diagnosa }}</span></td><td>{{ r.status }}</td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> {% if r.status != 'Resolved' %}<a href=\"{{ url_for('tangani', id=r.id) }}\" class='btn ok'>Resolved</a>{% endif %} <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"8\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Host / IP Target:</label>\n        <input type=\"text\" name=\"host\" value=\"{{ form.get('host', '') }}\" placeholder=\"Contoh: 192.168.1.1\" required>\n        <label>Lokasi Gedung:</label>\n        <select name=\"gedung\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Gedung A\" {% if (form.get(\"gedung\")) == 'Gedung A' %}selected{% endif %}>Gedung A</option>\n            <option value=\"Gedung B\" {% if (form.get(\"gedung\")) == 'Gedung B' %}selected{% endif %}>Gedung B</option>\n            <option value=\"Perpustakaan\" {% if (form.get(\"gedung\")) == 'Perpustakaan' %}selected{% endif %}>Perpustakaan</option>\n            <option value=\"Asrama\" {% if (form.get(\"gedung\")) == 'Asrama' %}selected{% endif %}>Asrama</option>\n        </select>\n        <label>Packet Loss (%, 0-100):</label>\n        <input type=\"text\" name=\"packet_loss\" value=\"{{ form.get('packet_loss', '') }}\" placeholder=\"Contoh: 2.5\" required>\n        <label>Latency (ms, 1-5000):</label>\n        <input type=\"number\" name=\"latency\" value=\"{{ form.get('latency', '') }}\" min=\"1\" max=\"5000\" required>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"gedung\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Gedung A\" {% if (row.gedung) == 'Gedung A' %}selected{% endif %}>Gedung A</option>\n            <option value=\"Gedung B\" {% if (row.gedung) == 'Gedung B' %}selected{% endif %}>Gedung B</option>\n            <option value=\"Perpustakaan\" {% if (row.gedung) == 'Perpustakaan' %}selected{% endif %}>Perpustakaan</option>\n            <option value=\"Asrama\" {% if (row.gedung) == 'Asrama' %}selected{% endif %}>Asrama</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 2 • Diagnosa Packet Loss vs Latency",
          "q": "Sebuah switch di `Gedung C` memiliki `packet_loss = 2.0%` (kecil), tetapi ping `latency = 280 ms` (sangat lambat). Diagnosa apa yang keluar dari `diagnosa_jaringan`?",
          "opts": [
            "'Gangguan Berat', '#DC2626'",
            "'Koneksi Melambat', '#FACC15'",
            "'Jaringan Stabil', '#16A34A'",
            "Ditolak validasi"
          ],
          "ans": 0,
          "right": "Cabang pertama `if packet_loss >= 15.0 or latency >= 250:` langsung True karena `280 >= 250` -> `'Gangguan Berat'`!",
          "wrong": [
            "",
            "Latency sudah melewati batas berat >= 250 ms.",
            "Latency 280 ms sudah parah.",
            "Latency 280 valid (0-5000 ms)."
          ],
          "code": {
            "file": "app.py",
            "start": 28,
            "hl": [
              2
            ],
            "lines": [
              "def diagnosa_jaringan(packet_loss, latency):",
              "    if packet_loss >= 15.0 or latency >= 250: return \"Gangguan Berat\", \"#DC2626\"",
              "    elif packet_loss >= 5.0 or latency >= 100: return \"Koneksi Melambat\", \"#FACC15\"",
              "    return \"Jaringan Stabil\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi Persentase Packet Loss",
          "q": "Mengapa `packet_loss` divalidasi dengan `0 <= packet_loss <= 100` (pakai `float`) dan `latency` `0 <= latency <= 5000` (pakai `int`)?",
          "opts": [
            "Karena persentase packet loss tidak mungkin < 0% atau > 100%, dan ping latency bisa berbentuk bilangan bulat ms hingga 5000",
            "Karena float hanya bisa sampai 100",
            "Supaya `host` hanya angka",
            "Agar status langsung Resolved"
          ],
          "ans": 0,
          "right": "Validasi realistis mencegah input ngawur seperti packet loss `150%` atau latency `-20 ms` masuk ke log NOC.",
          "wrong": [
            "",
            "Float Python bebas melebihi 100.",
            "Host/IP bertipe string teks.",
            "Status awal selalu `'Open'`."
          ],
          "code": {
            "file": "app.py",
            "start": 46,
            "hl": [
              2,
              3
            ],
            "lines": [
              "packet_loss = float(loss_s); latency = int(lat_s)",
              "if not (0 <= packet_loss <= 100) or not (0 <= latency <= 5000):",
              "    return None, \"Packet loss (0-100%) & Latency (0-5000 ms) harus valid!\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Tiket Status Awal Open",
          "q": "Saat laporan gangguan jaringan pertama kali disubmit via `/add`, apa status tiket awalnya?",
          "opts": [
            "'Open'",
            "'Resolved'",
            "'Gangguan Berat'",
            "'Dipinjam'"
          ],
          "ans": 0,
          "right": "Setiap laporan baru dimulai dengan status `'Open'` hingga teknisi mengklik tombol 1-klik `/tangani/<id>`.",
          "wrong": [
            "",
            "Status `'Resolved'` didapat setelah klik `/tangani/<id>`.",
            "Itu kolom `diagnosa`, bukan `status`.",
            "Itu status kasus Perpustakaan."
          ],
          "code": {
            "file": "app.py",
            "start": 56,
            "hl": [
              2
            ],
            "lines": [
              "diagnosa, warna = diagnosa_jaringan(packet_loss, latency)",
              "status = existing[\"status\"] if existing else \"Open\"",
              "return (host, gedung, packet_loss, latency, diagnosa, warna, status), None"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Route Teknisi /tangani/<int:id>",
          "q": "Ketika teknisi klik tombol hijau `'Resolved'` di baris tiket gangguan, route `/tangani/<int:id>` menjalankan...",
          "opts": [
            "UPDATE log_jaringan SET status = 'Resolved' WHERE id = ? + commit() + redirect ke '/'",
            "DELETE FROM log_jaringan WHERE id = ?",
            "INSERT INTO log_jaringan VALUES ('Resolved')",
            "SELECT * FROM log_jaringan"
          ],
          "ans": 0,
          "right": "Route cepat memperbarui kolom `status` pada 1 ID tiket menjadi `'Resolved'`, mengunci ke disk pakai `commit()`, lalu redirect balik ke `'/'`.",
          "wrong": [
            "",
            "Tiket tidak dihapus supaya tetap jadi riwayat log NOC.",
            "Bukan INSERT baris baru.",
            "Harus UPDATE."
          ],
          "code": {
            "file": "app.py",
            "start": 112,
            "hl": [
              2,
              3
            ],
            "lines": [
              "@app.route(\"/tangani/<int:id>\")",
              "def tangani(id):",
              "    conn = connectdb()",
              "    conn.execute(\"UPDATE log_jaringan SET status = 'Resolved' WHERE id = ?\", (id,))",
              "    conn.commit(); conn.close(); return redirect(url_for(\"index\"))"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Ringkasan Tiket Belum Selesai",
          "q": "Saat 1 tiket diubah ke `'Resolved'`, mengapa angka `'Tiket Gangguan Belum Selesai (Open)'` langsung turun 1?",
          "opts": [
            "Karena `index()` menjalankan `SELECT COUNT(*) FROM log_jaringan WHERE status = 'Open'` setiap kali halaman dimuat ulang setelah redirect",
            "Karena JavaScript mengurangi 1 di browser",
            "Karena tiket Resolved langsung dihapus",
            "Karena latency diubah jadi 0"
          ],
          "ans": 0,
          "right": "Data ringkasan selalu fresh dibaca dari SQLite ketika `redirect(url_for('index'))` memanggil ulang fungsi `index()`.",
          "wrong": [
            "",
            "Diambil langsung dari SQLite.",
            "Tiket tetap tersimpan di DB.",
            "Latency tidak berubah."
          ],
          "code": {
            "file": "app.py",
            "start": 72,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COUNT(*) FROM log_jaringan WHERE status = 'Open'\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Cari Host / Gedung",
          "q": "Petugas NOC mengetik `'Gedung B'` di bar Search. Mengapa seluruh tiket dari Gedung B ikut tampil?",
          "opts": [
            "Karena query `index()` mencari di kedua kolom: `WHERE host LIKE ? OR gedung LIKE ?`",
            "Karena gedung adalah primary key",
            "Karena ada filter dropdown tersembunyi",
            "Karena ORDER BY gedung"
          ],
          "ans": 0,
          "right": "Menempatkan `OR gedung LIKE ?` di `search_cols` membuat kotak cari berlaku untuk Host/IP maupun nama Gedung.",
          "wrong": [
            "",
            "Primary key adalah `id`.",
            "Tidak ada filter khusus di kasus 14.",
            "Urutan tetap `ORDER BY id DESC`."
          ],
          "code": {
            "file": "app.py",
            "start": 65,
            "hl": [
              2
            ],
            "lines": [
              "if q:",
              "    rows = conn.execute(\"SELECT * FROM log_jaringan WHERE host LIKE ? OR gedung LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Menyembunyikan Tombol Resolved",
          "q": "Lihat `templates/index.html`. Mengapa tombol `'Resolved'` tidak tampil lagi pada tiket yang statusnya sudah `'Resolved'`?",
          "opts": [
            "Karena dibungkus kondisi Jinja2 `{% if r.status != 'Resolved' %} ... {% endif %}`",
            "Karena `class='btn ok'` menyembunyikan tombol",
            "Karena Python mengosongkan tabel",
            "Karena ID berubah jadi 0"
          ],
          "ans": 0,
          "right": "Jinja2 hanya mencetak tag `<a ...>Resolved</a>` ketika status baris belum `'Resolved'`.",
          "wrong": [
            "",
            "`btn ok` hanya memberi warna hijau tombol.",
            "Baris tetap tampil.",
            "ID tidak pernah berubah."
          ],
          "code": {
            "file": "templates/index.html",
            "start": 27,
            "hl": [
              1
            ],
            "lines": [
              "{% if r.status != 'Resolved' %}<a href=\"{{ url_for('tangani', id=r.id) }}\" class='btn ok'>Resolved</a>{% endif %}"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Input Koma Pada Packet Loss",
          "q": "Admin menginput `packet_loss = '7,5'` (koma). Baris mana yang membuat nilainya tetap valid terbaca menjadi `7.5`?",
          "opts": [
            "`.replace(\",\", \".\")` sebelum diparse oleh `float(loss_s)`",
            "`.isdigit()` pada `loss_s`",
            "`int(loss_s)`",
            "`upper()`"
          ],
          "ans": 0,
          "right": "Jika tanpa `.replace(',', '.')`, input `'7,5'` gagal diparse `float()` dan memicu `ValueError`.",
          "wrong": [
            "",
            "`'7.5'.isdigit()` justru bernilai False!",
            "Packet loss bertipe float, bukan int.",
            "Angka tidak berubah dengan upper()."
          ],
          "code": {
            "file": "app.py",
            "start": 40,
            "hl": [
              1,
              2
            ],
            "lines": [
              "loss_s = request.form.get(\"packet_loss\", \"\").strip().replace(\",\", \".\")",
              "packet_loss = float(loss_s)"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Modifikasi Dadakan Penguji",
          "q": "Saat interview, penguji minta: *'Tambahkan gedung baru: Gedung Pasca ke pilihan yang bisa didaftarkan!'*. File & bagian mana SAJA yang wajib kamu ubah?",
          "opts": [
            "Tambahkan `<option value='Gedung Pasca'>` di `add.html` & `edit.html`, LALU tambahkan `'Gedung Pasca'` ke tuple whitelist di `app.py`!",
            "Cukup tambah di add.html saja",
            "Cukup hapus log_jaringan.db",
            "Ubah port 5000 jadi 5001"
          ],
          "ans": 0,
          "right": "Kalau lupa nambah di tuple validasi `app.py`, user yang memilih 'Gedung Pasca' bakal terus ditolak pesan error!",
          "wrong": [
            "",
            "Akan ditolak `if gedung not in (...)` di `app.py`.",
            "Hapus DB tidak mengubah opsi form.",
            "Port tidak terkait dropdown."
          ],
          "code": {
            "file": "app.py",
            "start": 50,
            "hl": [
              1
            ],
            "lines": [
              "if gedung not in (\"Gedung A\", \"Gedung B\", \"Gedung C\", \"Perpustakaan\", \"Rektorat\"):",
              "    return None, \"Gedung wajib dipilih!\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Menolak Host/IP Kosong",
          "q": "Jika kolom `host` dibiarkan kosong dan user mengakali `required` via Inspect Element browser, bagaimana `app.py` mencegahnya?",
          "opts": [
            "`host = request.form.get('host', '').strip()` diikuti `if not host:` langsung me-return error di server",
            "Server error 500",
            "SQLite mengisi host dengan 'localhost'",
            "Browser menutup halaman"
          ],
          "ans": 0,
          "right": "Validasi server-side di Python adalah pengaman utama yang tidak bisa dilewati lewat Inspect Element.",
          "wrong": [
            "",
            "Tetap berjalan normal dengan pesan error rapi.",
            "Tidak ada autofill 'localhost'.",
            "Halaman tetap me-render form dengan pesan error."
          ],
          "code": {
            "file": "app.py",
            "start": 38,
            "hl": [
              1,
              2
            ],
            "lines": [
              "host = request.form.get(\"host\", \"\").strip()",
              "if not host:",
              "    return None, \"Host/IP tidak boleh kosong!\""
            ]
          }
        }
      ]
    },
    {
      "id": "tugas",
      "num": 15,
      "badge": "KASUS #15 • FOLDER 15 (TO-DO URUTAN)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/15 To-Do Deadline Tugas Kuliah",
      "title": "Manajemen Tugas Kuliah & Deadline",
      "source": "Manajemen Deadline Tugas",
      "color": "#6366f1",
      "targetMin": 35,
      "story": "Mahasiswa semester 5 membutuhkan aplikasi web To-Do List berbasis Flask + SQLite untuk mencatat tugas mata kuliah, menghitung tingkat urgensi pengerjaan secara bertingkat dari sisa hari menuju deadline dan tingkat kesulitan, serta menandai tugas yang telah diselesaikan.",
      "schema": "CREATE TABLE IF NOT EXISTS tugas (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    matkul TEXT NOT NULL,\n    judul_tugas TEXT NOT NULL,\n    sisa_hari INTEGER NOT NULL,\n    bobot INTEGER NOT NULL,\n    kesulitan TEXT NOT NULL,\n    prioritas TEXT NOT NULL,\n    warna TEXT NOT NULL,\n    status TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama Mata Kuliah (input text)",
        "2) Judul Tugas (input text)",
        "3) Sisa Hari Menuju Deadline (input bilangan bulat 0 - 60)",
        "4) Bobot Nilai Persen (input bilangan bulat 1 - 100)",
        "5) Tingkat Kesulitan (dropdown <select>: 'Mudah', 'Sedang', 'Sulit') Rancang fungsi hitung_urgensi(sisa_hari, kesulitan) yang mengembalikan 2 nilai sekaligus (prioritas_kerja, kode_warna):",
        "**Aturan:** 1. Jika sisa_hari <= 2 or (sisa_hari <= 4 and kesulitan == 'Sulit') -> ('Kerjakan Sekarang!', '#DC2626') [Merah]",
        "**Aturan:** 2. Jika sisa_hari <= 7 -> ('Segera Cicil', '#FACC15')                                                    [Kuning]",
        "**Aturan:** 3. Jika sisa_hari > 7 -> ('Masih Terkendali', '#16A34A')                                               [Hijau]",
        "- Mata kuliah dan judul tugas tidak boleh kosong.",
        "- Sisa hari deadline wajib bilangan bulat 0 - 60.",
        "- Bobot nilai wajib bilangan bulat 1 - 100.",
        "- Tingkat kesulitan wajib dipilih dari dropdown.",
        "- Status pengerjaan awal = 'Belum Selesai'; sediakan tombol 1-klik /selesai/<int:id> -> 'Selesai'.",
        "- Tampilkan tugas yang belum selesai paling atas / sediakan search mata kuliah + Edit + Hapus."
      ],
      "steps": [
        "Tahap 1 — Buka folder `15 To-Do Deadline Tugas Kuliah`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `tugas`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def hitung_urgensi(sisa_hari, kesulitan):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, dan tombol 1-klik `/selesai/<int:id>` (ubah status -> 'Selesai'), lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"tugas_kuliah.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS tugas (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            matkul TEXT NOT NULL,\n            judul_tugas TEXT NOT NULL,\n            sisa_hari INTEGER NOT NULL,\n            bobot INTEGER NOT NULL,\n            kesulitan TEXT NOT NULL,\n            prioritas TEXT NOT NULL,\n            warna TEXT NOT NULL,\n            status TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef hitung_urgensi(sisa_hari, kesulitan):\n    if sisa_hari <= 2 or (sisa_hari <= 4 and kesulitan == \"Sulit\"):\n        return \"Kerjakan Sekarang!\", \"#DC2626\"\n    elif sisa_hari <= 7:\n        return \"Segera Cicil\", \"#FACC15\"\n    else:\n        return \"Masih Terkendali\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        matkul = request.form.get(\"matkul\", \"\").strip()\n        judul_tugas = request.form.get(\"judul_tugas\", \"\").strip()\n        hari_s = request.form.get(\"sisa_hari\", \"\").strip()\n        bobot_s = request.form.get(\"bobot\", \"\").strip()\n        kesulitan = request.form.get(\"kesulitan\", \"\").strip()\n\n        if not matkul or not judul_tugas:\n            return None, \"Mata kuliah dan judul tugas tidak boleh kosong!\"\n        try:\n            sisa_hari = int(hari_s); bobot = int(bobot_s)\n            if not (0 <= sisa_hari <= 60) or not (1 <= bobot <= 100):\n                return None, \"Sisa hari (0-60) dan bobot nilai (1-100) harus valid!\"\n        except ValueError:\n            return None, \"Sisa hari dan bobot nilai harus bilangan bulat!\"\n        if kesulitan not in (\"Mudah\", \"Sedang\", \"Sulit\"):\n            return None, \"Tingkat kesulitan wajib dipilih!\"\n\n        prioritas, warna = hitung_urgensi(sisa_hari, kesulitan)\n        status = existing[\"status\"] if existing else \"Belum Selesai\"\n        return (matkul, judul_tugas, sisa_hari, bobot, kesulitan, prioritas, warna, status), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM tugas WHERE matkul LIKE ? OR judul_tugas LIKE ? ORDER BY CASE WHEN status = 'Belum Selesai' THEN 0 ELSE 1 END, id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM tugas ORDER BY CASE WHEN status = 'Belum Selesai' THEN 0 ELSE 1 END, id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM tugas WHERE status = 'Belum Selesai'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO tugas (matkul, judul_tugas, sisa_hari, bobot, kesulitan, prioritas, warna, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM tugas WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE tugas SET matkul = ?, judul_tugas = ?, sisa_hari = ?, bobot = ?, kesulitan = ?, prioritas = ?, warna = ?, status = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n@app.route(\"/selesai/<int:id>\")\ndef selesai(id):\n    conn = connectdb()\n    conn.execute(\"UPDATE tugas SET status = 'Selesai' WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM tugas WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.matkul }}</td><td>{{ r.judul_tugas }}</td><td>{{ r.sisa_hari }}</td><td>{{ r.bobot }}</td><td>{{ r.kesulitan }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.prioritas }}</span></td><td>{{ r.status }}</td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> {% if r.status != 'Selesai' %}<a href=\"{{ url_for('selesai', id=r.id) }}\" class='btn ok'>Selesai</a>{% endif %} <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"9\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Mata Kuliah:</label>\n        <input type=\"text\" name=\"matkul\" value=\"{{ form.get('matkul', '') }}\" placeholder=\"Contoh: Pemrograman Multiplatform\" required>\n        <label>Judul Tugas:</label>\n        <input type=\"text\" name=\"judul_tugas\" value=\"{{ form.get('judul_tugas', '') }}\" placeholder=\"Contoh: Web Flask CRUD\" required>\n        <label>Sisa Hari Deadline (0-60):</label>\n        <input type=\"number\" name=\"sisa_hari\" value=\"{{ form.get('sisa_hari', '') }}\" min=\"0\" max=\"60\" required>\n        <label>Bobot Nilai (%, 1-100):</label>\n        <input type=\"number\" name=\"bobot\" value=\"{{ form.get('bobot', '') }}\" min=\"1\" max=\"100\" required>\n        <label>Tingkat Kesulitan:</label>\n        <select name=\"kesulitan\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Mudah\" {% if (form.get(\"kesulitan\")) == 'Mudah' %}selected{% endif %}>Mudah</option>\n            <option value=\"Sedang\" {% if (form.get(\"kesulitan\")) == 'Sedang' %}selected{% endif %}>Sedang</option>\n            <option value=\"Sulit\" {% if (form.get(\"kesulitan\")) == 'Sulit' %}selected{% endif %}>Sulit</option>\n        </select>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"kesulitan\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Mudah\" {% if (row.kesulitan) == 'Mudah' %}selected{% endif %}>Mudah</option>\n            <option value=\"Sedang\" {% if (row.kesulitan) == 'Sedang' %}selected{% endif %}>Sedang</option>\n            <option value=\"Sulit\" {% if (row.kesulitan) == 'Sulit' %}selected{% endif %}>Sulit</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 2 • Kondisi Deadline + Kesulitan",
          "q": "Pada To-Do Deadline Tugas Kuliah, tugas `Multiplatform` punya `sisa_hari = 3` dan `kesulitan = 'Sulit'`. Prioritas & warna apa yang keluar?",
          "opts": [
            "'Kerjakan Sekarang!', '#DC2626'",
            "'Segera Cicil', '#FACC15'",
            "'Masih Terkendali', '#16A34A'",
            "None"
          ],
          "ans": 0,
          "right": "Meskipun `3` bukan `<= 2`, syarat kanan `(3 <= 4 and 'Sulit' == 'Sulit')` True! Karena operator luarnya `or`, langsung masuk zona merah `'Kerjakan Sekarang!'`.",
          "wrong": [
            "",
            "Jika kesulitannya 'Mudah' atau 'Sedang' dengan sisa 3 hari, baru masuk 'Segera Cicil'.",
            "Di atas 7 hari baru terkendali.",
            "Selalu return 2 nilai."
          ],
          "code": {
            "file": "app.py",
            "start": 28,
            "hl": [
              2
            ],
            "lines": [
              "def hitung_urgensi(sisa_hari, kesulitan):",
              "    if sisa_hari <= 2 or (sisa_hari <= 4 and kesulitan == \"Sulit\"): return \"Kerjakan Sekarang!\", \"#DC2626\"",
              "    elif sisa_hari <= 7: return \"Segera Cicil\", \"#FACC15\"",
              "    return \"Masih Terkendali\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 2 • Tugas Deadline 3 Hari tapi Mudah",
          "q": "Sekarang kalau `sisa_hari = 3` tetapi `kesulitan = 'Mudah'`, masuk cabang mana pada `hitung_urgensi()`?",
          "opts": [
            "'Segera Cicil', '#FACC15'",
            "'Kerjakan Sekarang!', '#DC2626'",
            "'Masih Terkendali', '#16A34A'",
            "Error"
          ],
          "ans": 0,
          "right": "Syarat 1 False (3 > 2, dan kesulitan bukan 'Sulit'). Masuk cabang 2 `elif 3 <= 7:` -> kuning `'Segera Cicil'`.",
          "wrong": [
            "",
            "Karena kesulitan 'Mudah', tidak langsung darurat merah.",
            "3 <= 7 jadi masuk cabang Sedang.",
            "Valid."
          ],
          "code": {
            "file": "app.py",
            "start": 29,
            "hl": [
              3
            ],
            "lines": [
              "if sisa_hari <= 2 or (sisa_hari <= 4 and kesulitan == \"Sulit\"): return \"Kerjakan Sekarang!\", \"#DC2626\"",
              "elif sisa_hari <= 7: return \"Segera Cicil\", \"#FACC15\"",
              "return \"Masih Terkendali\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi Sisa Hari & Bobot",
          "q": "Mahasiswa iseng memasukkan `sisa_hari = '90'` atau `bobot = '150'`. Apa reaksi `proses_input()`?",
          "opts": [
            "Berhenti dengan pesan error `'Sisa hari (0-60) dan bobot nilai (1-100) harus valid!'` sebelum INSERT",
            "Disimpan apa adanya",
            "Bobot dipotong jadi 100",
            "Sisa hari diubah jadi 60"
          ],
          "ans": 0,
          "right": "Batas `0 <= sisa_hari <= 60` dan `1 <= bobot <= 100` mencegah data tidak masuk akal tersimpan di `tugas_kuliah.db`.",
          "wrong": [
            "",
            "Berhenti di return error.",
            "Tidak memotong nilai otomatis.",
            "Tidak mengubah otomatis."
          ],
          "code": {
            "file": "app.py",
            "start": 46,
            "hl": [
              2,
              3
            ],
            "lines": [
              "sisa_hari = int(hari_s); bobot = int(bobot_s)",
              "if not (0 <= sisa_hari <= 60) or not (1 <= bobot <= 100):",
              "    return None, \"Sisa hari (0-60) dan bobot nilai (1-100) harus valid!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Mengapa Tugas Belum Selesai Selalu di Atas",
          "q": "Perhatikan klausa SQL khusus di `index()` To-Do Tugas: `ORDER BY CASE WHEN status = 'Belum Selesai' THEN 0 ELSE 1 END, id DESC`. Apa efeknya?",
          "opts": [
            "Semua tugas yang `'Belum Selesai'` otomatis dikelompokkan di ATAS tabel (angka 0), dan tugas yang sudah `'Selesai'` turun ke bawah (angka 1)!",
            "Menghapus tugas yang sudah selesai",
            "Mengurutkan bobot terbesar",
            "Menyembunyikan tugas baru"
          ],
          "ans": 0,
          "right": "`CASE WHEN` di `ORDER BY` adalah trik SQL super rapi supaya tugas yang masih harus dikerjakan selalu di baris atas meski tugas lama.",
          "wrong": [
            "",
            "Tugas selesai tetap ada di bawah sebagai arsip.",
            "Urutan dalam grup tetap berdasarkan `id DESC`.",
            "Justru menaruh tugas aktif di atas."
          ],
          "code": {
            "file": "app.py",
            "start": 68,
            "hl": [
              1
            ],
            "lines": [
              "rows = conn.execute(\"SELECT * FROM tugas ORDER BY CASE WHEN status = 'Belum Selesai' THEN 0 ELSE 1 END, id DESC\").fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Tombol Selesai 1-Klik",
          "q": "Saat user klik `'Selesai'` (`/selesai/<id>`) pada suatu tugas, route ini mengubah statusnya jadi `'Selesai'`. Apa efek langsungnya setelah redirect ke `'/'`?",
          "opts": [
            "Tugas tersebut langsung turun ke kelompok bawah tabel + tombol `'Selesai'`-nya hilang + hitungan `Tugas Belum Selesai` berkurang 1",
            "Tugas langsung terhapus permanen",
            "Form edit terbuka",
            "Semua tugas ikut jadi Selesai"
          ],
          "ans": 0,
          "right": "Kombinasi `ORDER BY CASE WHEN...`, Jinja2 `{% if r.status != 'Selesai' %}`, dan `COUNT(*) WHERE status = 'Belum Selesai'` bekerja sekaligus!",
          "wrong": [
            "",
            "Terhapus permanen hanya kalau diklik Hapus (`/delete`).",
            "Tidak membuka Edit.",
            "Berkat `WHERE id = ?`, hanya 1 tugas itu yang berubah."
          ],
          "code": {
            "file": "app.py",
            "start": 112,
            "hl": [
              3
            ],
            "lines": [
              "@app.route(\"/selesai/<int:id>\")",
              "def selesai(id):",
              "    conn = connectdb()",
              "    conn.execute(\"UPDATE tugas SET status = 'Selesai' WHERE id = ?\", (id,))",
              "    conn.commit(); conn.close(); return redirect(url_for(\"index\"))"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Sisa Hari = 0 (Hari H Deadline)",
          "q": "Jika tugas dikumpulkan HARI INI sehingga user mengisi `sisa_hari = 0`, apakah validasi menerimanya?",
          "opts": [
            "Ya! Karena kondisi pengecekannya `0 <= sisa_hari <= 60` (angka 0 termasuk valid) dan langsung masuk prioritas `'Kerjakan Sekarang!'`",
            "Tidak, minimal harus 1 hari",
            "Error DivisionByZeroError",
            "Masuk warna hijau"
          ],
          "ans": 0,
          "right": "Deadline hari ini (`0` hari lagi) sangat mungkin terjadi, makanya batas bawahnya `0` bukan `1`!",
          "wrong": [
            "",
            "Batas bawah `0 <= sisa_hari` sengaja mengizinkan angka 0.",
            "Tidak ada pembagian.",
            "0 <= 2 -> merah `'Kerjakan Sekarang!'`."
          ],
          "code": {
            "file": "app.py",
            "start": 47,
            "hl": [
              1
            ],
            "lines": [
              "if not (0 <= sisa_hari <= 60) or not (1 <= bobot <= 100):"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Pencarian Matkul atau Judul Tugas",
          "q": "Jika mahasiswa mengetik `'Flask'` pada kolom Cari, mengapa tugas dengan judul `'UCP 3 Flask'` langsung muncul meski nama matkulnya `'Multiplatform'`?",
          "opts": [
            "Karena query Search mencari di dua kolom dengan `WHERE matkul LIKE ? OR judul_tugas LIKE ?`",
            "Karena database otomatis menggabungkan semua kolom",
            "Karena ORDER BY CASE WHEN",
            "Karena HTML JavaScript yang menyaring"
          ],
          "ans": 0,
          "right": "Operator `OR` di SQL membuat kecocokan di kolom `matkul` maupun `judul_tugas` ikut ditampilkan.",
          "wrong": [
            "",
            "Harus ditulis eksplisit tiap kolom di `WHERE ... OR ...`.",
            "ORDER BY cuma mengurutkan.",
            "Disaring di server SQLite."
          ],
          "code": {
            "file": "app.py",
            "start": 65,
            "hl": [
              2
            ],
            "lines": [
              "if q:",
              "    rows = conn.execute(\"SELECT * FROM tugas WHERE matkul LIKE ? OR judul_tugas LIKE ? ORDER BY ...\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Menjaga Status Saat Edit",
          "q": "Tugas yang sudah selesai di-edit namanya via `/edit/1`. Mengapa status tugas tersebut tetap `'Selesai'`?",
          "opts": [
            "Karena `proses_input(existing=row)` mengambil `existing['status']`, bukan menimpanya dengan `'Belum Selesai'`",
            "Karena `/edit` tidak menyentuh DB",
            "Karena status disimpan di HTML",
            "Karena default SQLite selalu 'Selesai'"
          ],
          "ans": 0,
          "right": "`status = existing['status'] if existing else 'Belum Selesai'` menjaga status tetap aman saat Edit.",
          "wrong": [
            "",
            "`/edit` menjalankan `UPDATE` ke DB.",
            "Tersimpan di kolom `status` tabel `tugas`.",
            "Default baru selalu `'Belum Selesai'`."
          ],
          "code": {
            "file": "app.py",
            "start": 56,
            "hl": [
              2
            ],
            "lines": [
              "prioritas, warna = hitung_urgensi(sisa_hari, kesulitan)",
              "status = existing[\"status\"] if existing else \"Belum Selesai\""
            ]
          }
        },
        {
          "stage": "Tahap 5 • Edit Input Error Tidak Hilang Koneksi",
          "q": "Lihat urutan baris di `edit()`: `if error: conn.close(); return render_template('edit.html', row=row, error=error)`. Mengapa `conn.close()` dipanggil sebelum `return`?",
          "opts": [
            "Supaya koneksi SQLite yang tadi dipakai `SELECT` tidak bocor menggantung terbuka ketika validasi gagal",
            "Untuk menghapus baris tugasnya",
            "Agar `row` berubah menjadi list",
            "Untuk memaksa browser menutup tab"
          ],
          "ans": 0,
          "right": "Setiap kali membuka koneksi `conn = connectdb()`, selalu tutup dengan `conn.close()` di SEMUA jalur `return` (baik jalur sukses, 404, maupun error validasi)!",
          "wrong": [
            "",
            "Tidak menjalankan DELETE.",
            "Tetap sqlite3.Row.",
            "Hanya menutup koneksi database."
          ],
          "code": {
            "file": "app.py",
            "start": 94,
            "hl": [
              3
            ],
            "lines": [
              "if request.method == \"POST\":",
              "    data, error = proses_input(existing=row)",
              "    if error:",
              "        conn.close()",
              "        return render_template(\"edit.html\", row=row, error=error)"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Ringkasan Tugas Aktif",
          "q": "Apa yang dihitung oleh `ringkasan = conn.execute(\"SELECT COUNT(*) FROM tugas WHERE status = 'Belum Selesai'\").fetchone()[0]`?",
          "opts": [
            "Jumlah berapa banyak tugas mahasiswa yang statusnya masih `'Belum Selesai'`",
            "Total bobot nilai semua tugas",
            "Rata-rata sisa hari",
            "Jumlah tugas yang sudah selesai"
          ],
          "ans": 0,
          "right": "Menghitung sisa tanggungan tugas aktif untuk ditampilkan di kotak biru ringkasan atas tabel.",
          "wrong": [
            "",
            "Itu `SUM(bobot)`.",
            "Itu `AVG(sisa_hari)`.",
            "Itu kalau `WHERE status = 'Selesai'`."
          ],
          "code": {
            "file": "app.py",
            "start": 72,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COUNT(*) FROM tugas WHERE status = 'Belum Selesai'\").fetchone()[0]"
            ]
          }
        }
      ]
    },
    {
      "id": "diabetes",
      "num": 16,
      "badge": "KASUS #16 • FOLDER 16 (PREDIKSI KESEHATAN)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/16 Prediksi Risiko Diabetes",
      "title": "Prediksi Risiko Diabetes Klinik",
      "source": "Prediksi Risiko Diabetes",
      "color": "#dc2626",
      "targetMin": 40,
      "story": "Diadaptasi langsung dari tugas praktikum TkinterSQLite_0118 ke versi web Flask + SQLite. Aplikasi menerima data kesehatan pasien lalu menghitung risiko diabetes secara bertingkat dan menampilkan riwayat pemeriksaan dengan badge warna.",
      "schema": "CREATE TABLE IF NOT EXISTS riwayat_pasien (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama TEXT NOT NULL,\n    usia INTEGER NOT NULL,\n    gula_darah REAL NOT NULL,\n    bmi REAL NOT NULL,\n    riwayat_ortu TEXT NOT NULL,\n    hasil TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama Pasien (input text tanpa angka)",
        "2) Usia (input bulat 1 - 120)",
        "3) Kadar Gula Darah mg/dL (input angka 40 - 600)",
        "4) Indeks Massa Tubuh / BMI (input angka 10 - 60)",
        "5) Riwayat Keluarga Diabetes (dropdown <select>: 'Ya', 'Tidak') Rancang fungsi hitung_risiko_diabetes(gula, bmi, riwayat) -> (hasil, warna):",
        "**Aturan:** 1. Jika gula >= 200 dan (bmi >= 30 or riwayat == 'Ya') -> ('Sangat Tinggi', '#DC2626')",
        "**Aturan:** 2. Jika gula >= 140 -> ('Risiko Sedang / Pra-Diabetes', '#FACC15')",
        "**Aturan:** 3. Selain itu -> ('Normal / Aman', '#16A34A')",
        "- Nama tidak boleh kosong atau berisi angka.",
        "- Usia 1 - 120, gula darah 40 - 600, BMI 10 - 60.",
        "- Riwayat keluarga wajib dipilih ('Ya' atau 'Tidak').",
        "- Tampilkan riwayat pasien + ringkasan jumlah pasien 'Sangat Tinggi', search nama (?q=...), Edit (/edit/<int:id>) hitung ulang, & Hapus (/delete/<int:id>)."
      ],
      "steps": [
        "Tahap 1 — Buka folder `16 Prediksi Risiko Diabetes`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `riwayat_pasien`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def hitung_risiko_diabetes(gula, bmi, riwayat):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"diabetes.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS riwayat_pasien (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            nama TEXT NOT NULL,\n            usia INTEGER NOT NULL,\n            gula_darah REAL NOT NULL,\n            bmi REAL NOT NULL,\n            riwayat_ortu TEXT NOT NULL,\n            hasil TEXT NOT NULL,\n            warna TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef hitung_risiko_diabetes(gula, bmi, riwayat):\n    if gula >= 200 and (bmi >= 30 or riwayat == \"Ya\"):\n        return \"Sangat Tinggi\", \"#DC2626\"\n    elif gula >= 140:\n        return \"Risiko Sedang / Pra-Diabetes\", \"#FACC15\"\n    else:\n        return \"Normal / Aman\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        nama = request.form.get(\"nama\", \"\").strip()\n        usia_s = request.form.get(\"usia\", \"\").strip()\n        gula_s = request.form.get(\"gula_darah\", \"\").strip().replace(\",\", \".\")\n        bmi_s = request.form.get(\"bmi\", \"\").strip().replace(\",\", \".\")\n        riwayat = request.form.get(\"riwayat_ortu\", \"\").strip()\n\n        if not nama or any(c.isdigit() for c in nama):\n            return None, \"Nama pasien tidak boleh kosong atau berisi angka!\"\n        try:\n            usia = int(usia_s); gula = float(gula_s); bmi = float(bmi_s)\n            if not (1 <= usia <= 120) or not (40 <= gula <= 600) or not (10 <= bmi <= 60):\n                return None, \"Usia (1-120), Gula (40-600), dan BMI (10-60) harus valid!\"\n        except ValueError:\n            return None, \"Usia, Gula Darah, dan BMI harus angka valid!\"\n        if riwayat not in (\"Ya\", \"Tidak\"):\n            return None, \"Riwayat keluarga wajib dipilih!\"\n\n        hasil, warna = hitung_risiko_diabetes(gula, bmi, riwayat)\n        return (nama, usia, gula, bmi, riwayat, hasil, warna), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM riwayat_pasien WHERE nama LIKE ? OR hasil LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM riwayat_pasien ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM riwayat_pasien WHERE hasil = 'Sangat Tinggi'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO riwayat_pasien (nama, usia, gula_darah, bmi, riwayat_ortu, hasil, warna) VALUES (?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM riwayat_pasien WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE riwayat_pasien SET nama = ?, usia = ?, gula_darah = ?, bmi = ?, riwayat_ortu = ?, hasil = ?, warna = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM riwayat_pasien WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.nama }}</td><td>{{ r.usia }}</td><td>{{ r.gula_darah }}</td><td>{{ r.bmi }}</td><td>{{ r.riwayat_ortu }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.hasil }}</span></td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"8\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Nama Pasien:</label>\n        <input type=\"text\" name=\"nama\" value=\"{{ form.get('nama', '') }}\" placeholder=\"Tanpa angka\" required>\n        <label>Usia (Tahun):</label>\n        <input type=\"number\" name=\"usia\" value=\"{{ form.get('usia', '') }}\" min=\"1\" max=\"120\" required>\n        <label>Gula Darah (40-600):</label>\n        <input type=\"text\" name=\"gula_darah\" value=\"{{ form.get('gula_darah', '') }}\" placeholder=\"Contoh: 185\" required>\n        <label>BMI (10-60):</label>\n        <input type=\"text\" name=\"bmi\" value=\"{{ form.get('bmi', '') }}\" placeholder=\"Contoh: 24.5\" required>\n        <label>Riwayat Keluarga:</label>\n        <select name=\"riwayat_ortu\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Ya\" {% if (form.get(\"riwayat_ortu\")) == 'Ya' %}selected{% endif %}>Ya</option>\n            <option value=\"Tidak\" {% if (form.get(\"riwayat_ortu\")) == 'Tidak' %}selected{% endif %}>Tidak</option>\n        </select>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"riwayat_ortu\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Ya\" {% if (row.riwayat_ortu) == 'Ya' %}selected{% endif %}>Ya</option>\n            <option value=\"Tidak\" {% if (row.riwayat_ortu) == 'Tidak' %}selected{% endif %}>Tidak</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 1 • Skema SQLite Diabetes",
          "q": "Pada `init_db()` kasus Risiko Diabetes, mengapa kolom `usia` bertipe `INTEGER NOT NULL` sedangkan `gula_darah` dan `bmi` bertipe `REAL NOT NULL`?",
          "opts": [
            "Karena `usia` bilangan bulat, sedangkan `gula_darah` dan `bmi` bisa bernilai desimal (float)",
            "Karena SQLite hanya boleh punya 1 kolom INTEGER",
            "Agar `usia` otomatis diurutkan DESC",
            "Supaya `bmi` bisa diisi huruf"
          ],
          "ans": 0,
          "right": "Tipe `REAL` di SQLite menampung pecahan desimal (`float`), sedangkan `INTEGER` menampung bilangan bulat.",
          "wrong": [
            "",
            "Satu tabel bebas punya banyak INTEGER.",
            "Urutan diatur oleh `ORDER BY`.",
            "Jika diisi huruf, validasi `float()` menolaknya."
          ],
          "code": {
            "file": "app.py",
            "start": 53,
            "hl": [
              3,
              4
            ],
            "lines": [
              "CREATE TABLE IF NOT EXISTS riwayat_pasien (",
              "    id INTEGER PRIMARY KEY AUTOINCREMENT, nama TEXT NOT NULL,",
              "    usia INTEGER NOT NULL, gula_darah REAL NOT NULL, bmi REAL NOT NULL,",
              "    riwayat_ortu TEXT NOT NULL, hasil TEXT NOT NULL, warna TEXT NOT NULL )"
            ]
          }
        },
        {
          "stage": "Tahap 2 • Logika AND + OR Diabetes",
          "q": "Jika pasien punya `gula = 220`, `bmi = 24.5` (< 30), tetapi `riwayat = 'Ya'`, nilai kembalian `hitung_risiko_diabetes(gula, bmi, riwayat)` adalah...",
          "opts": [
            "'Sangat Tinggi', '#DC2626'",
            "'Risiko Sedang / Pra-Diabetes', '#FACC15'",
            "'Normal / Aman', '#16A34A'",
            "Ditolak validasi"
          ],
          "ans": 0,
          "right": "Syarat kiri `gula >= 200` (True) DAN syarat kanan `(bmi >= 30 or riwayat == 'Ya')` bernilai True karena `riwayat == 'Ya'`! Jadi langsung return merah.",
          "wrong": [
            "",
            "Tetap masuk cabang 1 karena punya riwayat keluarga + gula >= 200.",
            "Gula 220 jauh di atas batas normal.",
            "Semua nilai masuk rentang valid."
          ],
          "code": {
            "file": "app.py",
            "start": 69,
            "hl": [
              2
            ],
            "lines": [
              "def hitung_risiko_diabetes(gula, bmi, riwayat):",
              "    if gula >= 200 and (bmi >= 30 or riwayat == \"Ya\"):",
              "        return \"Sangat Tinggi\", \"#DC2626\"",
              "    elif gula >= 140:",
              "        return \"Risiko Sedang / Pra-Diabetes\", \"#FACC15\""
            ]
          }
        },
        {
          "stage": "Tahap 2 • Gula 210 Tanpa BMI Tinggi & Tanpa Riwayat",
          "q": "Bagaimana jika `gula = 210`, `bmi = 23.0`, dan `riwayat = 'Tidak'`? Cabang mana yang tereksekusi?",
          "opts": [
            "'Risiko Sedang / Pra-Diabetes', '#FACC15' (karena cabang 1 False, turun ke `elif gula >= 140:`)",
            "'Sangat Tinggi', '#DC2626'",
            "'Normal / Aman', '#16A34A'",
            "Error karena tidak ada yang cocok"
          ],
          "ans": 0,
          "right": "Syarat `(bmi >= 30 or riwayat == 'Ya')` bernilai False sehingga syarat `and` di `if` pertama gagal, lalu turun ke `elif gula >= 140:`!",
          "wrong": [
            "",
            "Wajib BMI >= 30 atau riwayat 'Ya' untuk cabang pertama.",
            "Gula 210 masih >= 140.",
            "Selalu ada cabang `else`."
          ],
          "code": {
            "file": "app.py",
            "start": 70,
            "hl": [
              4
            ],
            "lines": [
              "    if gula >= 200 and (bmi >= 30 or riwayat == \"Ya\"):",
              "        return \"Sangat Tinggi\", \"#DC2626\"",
              "    elif gula >= 140:",
              "        return \"Risiko Sedang / Pra-Diabetes\", \"#FACC15\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi 3 Angka Sekaligus",
          "q": "Pasien memasukkan `gula_darah = '750'` (> 600) atau `bmi = '5'` (< 10). Baris mana di `proses_input()` yang menghentikan penyimpanan?",
          "opts": [
            "`if not (1 <= usia <= 120) or not (40 <= gula <= 600) or not (10 <= bmi <= 60):`",
            "`conn.row_factory = sqlite3.Row`",
            "`except ValueError:`",
            "`conn.commit()`"
          ],
          "ans": 0,
          "right": "Angka `750` berhasil dikonversi ke float, tetapi gagal melewati batas rentang realistis `40 <= gula <= 600`.",
          "wrong": [
            "",
            "Itu hanya setting baca kolom.",
            "`750` valid angka jadi bukan ValueError.",
            "Belum mencapai `commit()`."
          ],
          "code": {
            "file": "app.py",
            "start": 89,
            "hl": [
              2,
              3
            ],
            "lines": [
              "usia = int(u_s); gula = float(g_s); bmi = float(b_s)",
              "if not (1 <= usia <= 120) or not (40 <= gula <= 600) or not (10 <= bmi <= 60):",
              "    return None, \"Usia (1-120), Gula (40-600), dan BMI (10-60) harus valid!\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Koma Desimal Gula & BMI",
          "q": "Agar input BMI pakai koma `'24,8'` tidak menyebabkan `ValueError` saat dikonversi `float()`, metode string apa yang wajib dipanggil?",
          "opts": [
            ".strip().replace(',', '.')",
            ".isdigit()",
            ".upper()",
            ".split(',')"
          ],
          "ans": 0,
          "right": "`.replace(',', '.')` mengubah koma Indonesia menjadi titik desimal standar Python sebelum masuk ke `float()`.",
          "wrong": [
            "",
            "Teks `'24.8'` justru bernilai False jika dicek `.isdigit()`.",
            "Angka tidak berubah dengan `.upper()`.",
            "`.split` menghasilkan list."
          ],
          "code": {
            "file": "app.py",
            "start": 82,
            "hl": [
              1,
              2
            ],
            "lines": [
              "g_s = request.form.get(\"gula_darah\", \"\").strip().replace(\",\", \".\")",
              "b_s = request.form.get(\"bmi\", \"\").strip().replace(\",\", \".\")"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi Dropdown Riwayat",
          "q": "Jika dropdown `riwayat_ortu` dibiarkan pada `'-- Pilih --'` (`value=''`), mengapa data batal disimpan?",
          "opts": [
            "`if riwayat not in ('Ya', 'Tidak'):` mengembalikan pesan `'Riwayat keluarga wajib dipilih!'`",
            "SQLite menolak teks pendek",
            "Server mematikan app.py",
            "Hasilnya jadi Normal / Aman"
          ],
          "ans": 0,
          "right": "Whitelist `('Ya', 'Tidak')` memastikan hanya pilihan sah dari combobox yang lolos ke database.",
          "wrong": [
            "",
            "Tidak terkait panjang teks.",
            "Server tetap berjalan normal.",
            "Ditolak di form sebelum `hitung_risiko_diabetes` dipanggil."
          ],
          "code": {
            "file": "app.py",
            "start": 93,
            "hl": [
              1,
              2
            ],
            "lines": [
              "if riwayat not in (\"Ya\", \"Tidak\"):",
              "    return None, \"Riwayat keluarga wajib dipilih!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Pencarian Nama atau Hasil",
          "q": "Di `index()`, dokter mengetik `'Tinggi'` pada bar pencarian `?q=`. Kenapa pasien berstatus `'Sangat Tinggi'` ikut muncul?",
          "opts": [
            "Karena query mencari di dua kolom dengan `WHERE nama LIKE ? OR hasil LIKE ?` menggunakan `%Tinggi%`",
            "Karena `ORDER BY id DESC` menyaring kata",
            "Karena `ringkasan` ikut memfilter tabel",
            "Karena `nama` otomatis berisi hasil"
          ],
          "ans": 0,
          "right": "Menambahkan `OR hasil LIKE ?` di query membuat satu bar Search bisa mencari nama pasien maupun status risikonya.",
          "wrong": [
            "",
            "ORDER BY cuma mengurutkan baris.",
            "Query ringkasan terpisah dari query `rows`.",
            "Kolom nama dan hasil terpisah."
          ],
          "code": {
            "file": "app.py",
            "start": 105,
            "hl": [
              2
            ],
            "lines": [
              "if q:",
              "    rows = conn.execute(\"SELECT * FROM riwayat_pasien WHERE nama LIKE ? OR hasil LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Hitung Jumlah Risiko Sangat Tinggi",
          "q": "Baris `ringkasan = conn.execute(\"SELECT COUNT(*) FROM riwayat_pasien WHERE hasil = 'Sangat Tinggi'\").fetchone()[0]` menampilkan...",
          "opts": [
            "Jumlah total pasien yang memiliki hasil prediksi `'Sangat Tinggi'`",
            "Total gula darah seluruh pasien",
            "ID pasien terakhir",
            "Seluruh baris tabel"
          ],
          "ans": 0,
          "right": "`COUNT(*) ... WHERE hasil = 'Sangat Tinggi'` menghitung banyaknya pasien zona merah untuk kotak ringkasan atas.",
          "wrong": [
            "",
            "Itu `SUM(gula_darah)`.",
            "Itu `MAX(id)`.",
            "Itu `fetchall()`."
          ],
          "code": {
            "file": "app.py",
            "start": 109,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COUNT(*) FROM riwayat_pasien WHERE hasil = 'Sangat Tinggi'\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Edit Hitung Ulang Risiko",
          "q": "Jika pasien di `/edit/1` awalnya `'Sangat Tinggi'` lalu gula darahnya diturunkan jadi `110` dan disimpan, apa hasilnya?",
          "opts": [
            "Route `edit()` memanggil `proses_input()` yang menghitung ulang menjadi `'Normal / Aman'` (`#16A34A`) lalu menjalankan `UPDATE`",
            "Label tetap merah karena nilai lama dikunci",
            "Data terduplikasi jadi 2 baris",
            "Harus menghapus database dulu"
          ],
          "ans": 0,
          "right": "Fungsi `proses_input()` selalu mengevaluasi ulang `hitung_risiko_diabetes()` sehingga hasil dan badge warna di SQLite langsung ikut terbarui.",
          "wrong": [
            "",
            "Ikut berubah sesuai nilai baru.",
            "`UPDATE` mengubah baris lama tanpa membuat baris baru.",
            "Cukup isi form edit."
          ],
          "code": {
            "file": "app.py",
            "start": 142,
            "hl": [
              2,
              5
            ],
            "lines": [
              "if request.method == \"POST\":",
              "    data, error = proses_input(existing=row)",
              "    if error: conn.close(); return render_template(\"edit.html\", row=row, error=error)",
              "    conn.execute(\"UPDATE riwayat_pasien SET ... hasil=?, warna=? WHERE id=?\", (*data, id))"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Route Delete & Redirect",
          "q": "Setelah `DELETE FROM riwayat_pasien WHERE id = ?` di `delete(id)`, mengapa baris terakhir selalu `return redirect(url_for('index'))`?",
          "opts": [
            "Agar browser kembali ke halaman tabel utama `'/'` dengan data terbaru yang sudah berkurang",
            "Supaya fungsi `init_db()` berjalan ulang",
            "Untuk menghapus data berikutnya",
            "Karena HTML tidak bisa dirender di Python"
          ],
          "ans": 0,
          "right": "`redirect(url_for('index'))` mencegah URL berhenti di `/delete/1` dan langsung menampilkan daftar pasien terbaru.",
          "wrong": [
            "",
            "`init_db()` cukup di awal app.",
            "Hanya 1 ID yang dihapus.",
            "Redirect sengaja dipakai untuk pola PRG / aksi langsung."
          ],
          "code": {
            "file": "app.py",
            "start": 156,
            "hl": [
              3,
              4
            ],
            "lines": [
              "@app.route(\"/delete/<int:id>\")",
              "def delete(id):",
              "    conn = connectdb()",
              "    conn.execute(\"DELETE FROM riwayat_pasien WHERE id = ?\", (id,))",
              "    conn.commit(); conn.close(); return redirect(url_for(\"index\"))"
            ]
          }
        }
      ]
    },
    {
      "id": "prodi",
      "num": 17,
      "badge": "KASUS #17 • FOLDER 17 (RATA-RATA & FILTER)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/17 Prediksi Kelayakan Prodi UTBK",
      "title": "Prediksi Kelayakan Prodi UTBK",
      "source": "Kelayakan Prodi UTBK",
      "color": "#7c3aed",
      "targetMin": 40,
      "story": "Diadaptasi dari studi kasus prediksi prodi UCP 2: panitia PMB menerima nilai UTBK calon mahasiswa (Matematika, Fisika, Bahasa Inggris) beserta minat prodi, menghitung rata-rata otomatis, menentukan rekomendasi warna, dan menyediakan filter.",
      "schema": "CREATE TABLE IF NOT EXISTS calon_mhs (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama TEXT NOT NULL,\n    sekolah TEXT NOT NULL,\n    matematika REAL NOT NULL,\n    fisika REAL NOT NULL,\n    inggris REAL NOT NULL,\n    minat TEXT NOT NULL,\n    rata_rata REAL NOT NULL,\n    hasil TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama Calon Mahasiswa (text tanpa angka) & 2) Asal Sekolah (text)",
        "3) Nilai Matematika, 4) Fisika, 5) Bahasa Inggris (masing-masing 0 - 100)",
        "6) Minat Prodi (dropdown: 'Teknologi Informasi', 'Kedokteran', 'Teknik Sipil', 'Manajemen') Hitung rata = round((mat + fis + ing) / 3.0, 2) dan prediksi_prodi(rata, minat):",
        "**Aturan:** 1. Kedokteran >= 85 atau selain Kedokteran >= 78 -> ('Direkomendasikan', '#16A34A')",
        "**Aturan:** 2. rata >= 65 -> ('Cadangan / Pertimbangkan', '#FACC15')",
        "**Aturan:** 3. else -> ('Perlu Nilai Ulang', '#DC2626')",
        "- Nama tidak kosong & tanpa angka; sekolah tidak kosong.",
        "- Ketiga nilai angka 0 - 100 dan minat prodi wajib dipilih.",
        "- Sediakan tombol filter hasil (?filter=...), search nama (?q=...), Edit, Hapus."
      ],
      "steps": [
        "Tahap 1 — Buka folder `17 Prediksi Kelayakan Prodi UTBK`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `calon_mhs`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def prediksi_prodi(rata, minat):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=` + Filter `?filter=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"seleksi_prodi.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS calon_mhs (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            nama TEXT NOT NULL,\n            sekolah TEXT NOT NULL,\n            matematika REAL NOT NULL,\n            fisika REAL NOT NULL,\n            inggris REAL NOT NULL,\n            minat TEXT NOT NULL,\n            rata_rata REAL NOT NULL,\n            hasil TEXT NOT NULL,\n            warna TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef prediksi_prodi(rata, minat):\n    if (minat == \"Kedokteran\" and rata >= 85) or (minat != \"Kedokteran\" and rata >= 78):\n        return \"Direkomendasikan\", \"#16A34A\"\n    elif rata >= 65:\n        return \"Cadangan / Pertimbangkan\", \"#FACC15\"\n    else:\n        return \"Perlu Nilai Ulang\", \"#DC2626\"\n\n\ndef proses_input(existing=None):\n        nama = request.form.get(\"nama\", \"\").strip()\n        sekolah = request.form.get(\"sekolah\", \"\").strip()\n        mat_s = request.form.get(\"matematika\", \"\").strip().replace(\",\", \".\")\n        fis_s = request.form.get(\"fisika\", \"\").strip().replace(\",\", \".\")\n        ing_s = request.form.get(\"inggris\", \"\").strip().replace(\",\", \".\")\n        minat = request.form.get(\"minat\", \"\").strip()\n\n        if not nama or any(c.isdigit() for c in nama) or not sekolah:\n            return None, \"Nama (tanpa angka) dan Asal Sekolah wajib diisi!\"\n        try:\n            mat = float(mat_s); fis = float(fis_s); ing = float(ing_s)\n            if not all(0 <= n <= 100 for n in (mat, fis, ing)):\n                return None, \"Semua nilai harus antara 0 - 100!\"\n        except ValueError:\n            return None, \"Semua nilai wajib angka!\"\n        if minat not in (\"Teknologi Informasi\", \"Kedokteran\", \"Teknik Sipil\", \"Manajemen\"):\n            return None, \"Minat prodi wajib dipilih!\"\n\n        rata_rata = round((mat + fis + ing) / 3.0, 2)\n        hasil, warna = prediksi_prodi(rata_rata, minat)\n        return (nama, sekolah, mat, fis, ing, minat, rata_rata, hasil, warna), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    flt = request.args.get(\"filter\", \"\").strip()\n    if flt in ('Direkomendasikan', 'Cadangan / Pertimbangkan', 'Perlu Nilai Ulang'):\n        rows = conn.execute(\"SELECT * FROM calon_mhs WHERE hasil = ? ORDER BY id DESC\", (flt,)).fetchall()\n    elif q:\n        rows = conn.execute(\"SELECT * FROM calon_mhs WHERE nama LIKE ? OR sekolah LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM calon_mhs ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM calon_mhs WHERE hasil = 'Direkomendasikan'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan, flt=flt)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO calon_mhs (nama, sekolah, matematika, fisika, inggris, minat, rata_rata, hasil, warna) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM calon_mhs WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE calon_mhs SET nama = ?, sekolah = ?, matematika = ?, fisika = ?, inggris = ?, minat = ?, rata_rata = ?, hasil = ?, warna = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM calon_mhs WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.nama }}</td><td>{{ r.sekolah }}</td><td>{{ r.matematika }}</td><td>{{ r.fisika }}</td><td>{{ r.inggris }}</td><td>{{ r.minat }}</td><td>{{ r.rata_rata }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.hasil }}</span></td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"10\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Nama Siswa:</label>\n        <input type=\"text\" name=\"nama\" value=\"{{ form.get('nama', '') }}\" placeholder=\"Tanpa angka\" required>\n        <label>Asal Sekolah:</label>\n        <input type=\"text\" name=\"sekolah\" value=\"{{ form.get('sekolah', '') }}\" placeholder=\"Contoh: SMA N 1\" required>\n        <label>Matematika (0-100):</label>\n        <input type=\"text\" name=\"matematika\" value=\"{{ form.get('matematika', '') }}\" placeholder=\"85\" required>\n        <label>Fisika (0-100):</label>\n        <input type=\"text\" name=\"fisika\" value=\"{{ form.get('fisika', '') }}\" placeholder=\"80\" required>\n        <label>B. Inggris (0-100):</label>\n        <input type=\"text\" name=\"inggris\" value=\"{{ form.get('inggris', '') }}\" placeholder=\"88\" required>\n        <label>Minat Prodi:</label>\n        <select name=\"minat\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Teknologi Informasi\" {% if (form.get(\"minat\")) == 'Teknologi Informasi' %}selected{% endif %}>Teknologi Informasi</option>\n            <option value=\"Kedokteran\" {% if (form.get(\"minat\")) == 'Kedokteran' %}selected{% endif %}>Kedokteran</option>\n            <option value=\"Teknik Sipil\" {% if (form.get(\"minat\")) == 'Teknik Sipil' %}selected{% endif %}>Teknik Sipil</option>\n            <option value=\"Manajemen\" {% if (form.get(\"minat\")) == 'Manajemen' %}selected{% endif %}>Manajemen</option>\n        </select>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"minat\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Teknologi Informasi\" {% if (row.minat) == 'Teknologi Informasi' %}selected{% endif %}>Teknologi Informasi</option>\n            <option value=\"Kedokteran\" {% if (row.minat) == 'Kedokteran' %}selected{% endif %}>Kedokteran</option>\n            <option value=\"Teknik Sipil\" {% if (row.minat) == 'Teknik Sipil' %}selected{% endif %}>Teknik Sipil</option>\n            <option value=\"Manajemen\" {% if (row.minat) == 'Manajemen' %}selected{% endif %}>Manajemen</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 1 • Skema Nilai UTBK Prodi",
          "q": "Pada tabel `calon_mhs`, terdapat kolom nilai `matematika`, `fisika`, `inggris`, serta kolom turunan `rata_rata REAL NOT NULL`. Apakah user mengetik `rata_rata` langsung di form?",
          "opts": [
            "Tidak — `rata_rata` dihitung otomatis di Python dari `(mtk + fis + ing) / 3` lalu disimpan ke DB",
            "Ya, ada 4 input nilai di add.html",
            "Dihitung oleh CSS di browser",
            "Diisi angka 0 oleh SQLite"
          ],
          "ans": 0,
          "right": "Nilai turunan seperti `rata_rata`, `hasil`, dan `warna` dihitung di `proses_input()` sehingga konsisten dan bebas manipulasi user.",
          "wrong": [
            "",
            "Form hanya meminta Matematika, Fisika, dan Bahasa Inggris.",
            "CSS hanya mengatur tampilan.",
            "Dihitung `round((mtk + fis + ing) / 3, 2)`."
          ],
          "code": {
            "file": "app.py",
            "start": 53,
            "hl": [
              4
            ],
            "lines": [
              "    matematika REAL NOT NULL, fisika REAL NOT NULL, inggris REAL NOT NULL,",
              "    minat TEXT NOT NULL, rata_rata REAL NOT NULL, hasil TEXT NOT NULL, warna TEXT NOT NULL"
            ]
          }
        },
        {
          "stage": "Tahap 2 • Syarat Khusus Kedokteran vs Prodi Lain",
          "q": "Seorang siswa punya `rata = 81.0` dan memilih `minat = 'Kedokteran'`. Apa hasil fungsi `prediksi_prodi(rata, minat)`?",
          "opts": [
            "'Cadangan / Pertimbangkan', '#FACC15' (karena Kedokteran wajib rata >= 85, sedangkan 81 masih >= 65)",
            "'Direkomendasikan', '#16A34A'",
            "'Perlu Nilai Ulang', '#DC2626'",
            "Ditolak validasi"
          ],
          "ans": 0,
          "right": "Kedokteran memasang ambang ketat `rata >= 85`. Karena 81 < 85, syarat pertama False meski prodi lain cukup >= 78! Lalu masuk ke `elif rata >= 65:`.",
          "wrong": [
            "",
            "Jika minat Teknik Informatika / Hukum baru >= 78.",
            "< 65 baru Perlu Nilai Ulang.",
            "81 masuk rentang 0-100."
          ],
          "code": {
            "file": "app.py",
            "start": 67,
            "hl": [
              2,
              3
            ],
            "lines": [
              "def prediksi_prodi(rata, minat):",
              "    if (minat == \"Kedokteran\" and rata >= 85) or (minat != \"Kedokteran\" and rata >= 78):",
              "        return \"Direkomendasikan\", \"#16A34A\"",
              "    elif rata >= 65:",
              "        return \"Cadangan / Pertimbangkan\", \"#FACC15\""
            ]
          }
        },
        {
          "stage": "Tahap 2 • Jika Siswa yang Sama Memilih Teknik Informatika",
          "q": "Masih dengan nilai rata-rata `81.0`, kali ini siswa memilih `minat = 'Teknik Informatika'`. Apa hasilnya?",
          "opts": [
            "'Direkomendasikan', '#16A34A'",
            "'Cadangan / Pertimbangkan', '#FACC15'",
            "'Perlu Nilai Ulang', '#DC2626'",
            "Error SyntaxError"
          ],
          "ans": 0,
          "right": "Cabang kanan `(minat != 'Kedokteran' and rata >= 78)` bernilai True karena `81.0 >= 78`!",
          "wrong": [
            "",
            "Sudah lolos ambang minimal non-Kedokteran (78).",
            "Nilainya di atas 65.",
            "Sintaks Python valid."
          ],
          "code": {
            "file": "app.py",
            "start": 68,
            "hl": [
              2
            ],
            "lines": [
              "if (minat == \"Kedokteran\" and rata >= 85) or (minat != \"Kedokteran\" and rata >= 78):",
              "    return \"Direkomendasikan\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi Rentang 0-100 Tiga Mapel",
          "q": "Jika salah satu nilai misalnya `fisika = '105'` atau `-5`, bagaimana `proses_input()` bertindak?",
          "opts": [
            "Menolak seluruh pengisian dan menampilkan `'Semua nilai harus antara 0 - 100!'`",
            "Memotong nilai 105 jadi 100",
            "Tetap menyimpan fisika = 105",
            "Mengabaikan kolom fisika"
          ],
          "ans": 0,
          "right": "Pengecekan `any(not (0 <= n <= 100) for n in (mtk, fis, ing))` menjaga semua nilai mapel selalu di 0–100.",
          "wrong": [
            "",
            "Tidak mengubah nilai otomatis.",
            "Berhenti sebelum INSERT.",
            "Semua kolom NOT NULL."
          ],
          "code": {
            "file": "app.py",
            "start": 87,
            "hl": [
              2,
              3
            ],
            "lines": [
              "mtk = float(m_s); fis = float(f_s); ing = float(i_s)",
              "if any(not (0 <= n <= 100) for n in (mtk, fis, ing)):",
              "    return None, \"Semua nilai harus antara 0 - 100!\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Nama Tidak Boleh Mengandung Angka",
          "q": "Pada kasus 17, siswa mengetik `nama = 'Rina2'` dan `sekolah = 'SMAN 1 Jogja'`. Mana yang ditolak?",
          "opts": [
            "`nama = 'Rina2'` ditolak karena dicek `any(c.isdigit() for c in nama)`, sedangkan `sekolah = 'SMAN 1 Jogja'` aman karena hanya dicek tidak kosong!",
            "Keduanya ditolak karena ada angka 1 di SMAN 1",
            "Keduanya lolos tanpa error",
            "Hanya sekolah yang ditolak"
          ],
          "ans": 0,
          "right": "Nama orang tidak wajar berisi angka, tapi nama sekolah seperti `'SMAN 1'` memang mengandung angka — jadi `any(c.isdigit()...)` hanya dipasang pada `nama`!",
          "wrong": [
            "",
            "SMAN 1 diizinkan karena `sekolah` cuma dicek `not sekolah`.",
            "Nama berisi angka tetap ditolak.",
            "Kebalik."
          ],
          "code": {
            "file": "app.py",
            "start": 84,
            "hl": [
              1,
              2
            ],
            "lines": [
              "if not nama or any(c.isdigit() for c in nama) or not sekolah:",
              "    return None, \"Nama (tanpa angka) dan Asal Sekolah wajib diisi!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Filter Hasil Rekomendasi (?filter=)",
          "q": "Di `index()`, saat admin klik filter `'Direkomendasikan'`, URL berubah ke `/?filter=Direkomendasikan` dan query SQL yang berjalan adalah...",
          "opts": [
            "SELECT * FROM calon_mhs WHERE hasil = ? ORDER BY id DESC",
            "SELECT * FROM calon_mhs WHERE nama LIKE ? OR sekolah LIKE ?",
            "SELECT COUNT(*) FROM calon_mhs",
            "DELETE FROM calon_mhs WHERE hasil = ?"
          ],
          "ans": 0,
          "right": "`flt = request.args.get('filter', '').strip()` divalidasi dengan tuple 3 status lalu menyaring tepat `WHERE hasil = ?`.",
          "wrong": [
            "",
            "Itu query kotak Search `?q=`.",
            "Itu query ringkasan.",
            "Filter hanya membaca data."
          ],
          "code": {
            "file": "app.py",
            "start": 106,
            "hl": [
              2,
              3
            ],
            "lines": [
              "if flt in ('Direkomendasikan', 'Cadangan / Pertimbangkan', 'Perlu Nilai Ulang'):",
              "    rows = conn.execute(\"SELECT * FROM calon_mhs WHERE hasil = ? ORDER BY id DESC\", (flt,)).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Ringkasan Pendaftar Direkomendasikan",
          "q": "Angka pada box biru `'Pendaftar Direkomendasikan'` di atas tabel berasal dari query SQL...",
          "opts": [
            "SELECT COUNT(*) FROM calon_mhs WHERE hasil = 'Direkomendasikan'",
            "SELECT SUM(rata_rata) FROM calon_mhs",
            "SELECT AVG(matematika) FROM calon_mhs",
            "SELECT COUNT(*) FROM calon_mhs WHERE minat = 'Kedokteran'"
          ],
          "ans": 0,
          "right": "Query ringkasan menghitung berapa banyak siswa yang berhasil masuk kategori hijau `'Direkomendasikan'`.",
          "wrong": [
            "",
            "Tidak menjumlah rata-rata.",
            "Tidak menghitung rata-rata mapel.",
            "Semua prodi yang direkomendasikan ikut dihitung."
          ],
          "code": {
            "file": "app.py",
            "start": 112,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COUNT(*) FROM calon_mhs WHERE hasil = 'Direkomendasikan'\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Pencarian Siswa atau Sekolah",
          "q": "Admin mencari `'SMAN 3'` di bar pencarian. Mengapa seluruh siswa dari SMAN 3 tampil?",
          "opts": [
            "Karena query pencarian mencari di dua kolom dengan `WHERE nama LIKE ? OR sekolah LIKE ?`",
            "Karena tombol Filter berubah jadi SMAN 3",
            "Karena `minat` berisi nama sekolah",
            "Karena Primary Key adalah sekolah"
          ],
          "ans": 0,
          "right": "Menempatkan `OR sekolah LIKE ?` memungkinkan mencari berdasarkan nama siswa maupun asal sekolahnya.",
          "wrong": [
            "",
            "Filter hanya untuk kategori `hasil`.",
            "`minat` untuk jurusan prodi.",
            "Primary key tetap `id`."
          ],
          "code": {
            "file": "app.py",
            "start": 108,
            "hl": [
              2
            ],
            "lines": [
              "elif q:",
              "    rows = conn.execute(\"SELECT * FROM calon_mhs WHERE nama LIKE ? OR sekolah LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Update Rata-Rata Saat Edit",
          "q": "Jika nilai Matematika siswa di-edit lewat `/edit/1` dari `70` menjadi `90`, mengapa kolom `rata_rata` di tabel juga ikut naik?",
          "opts": [
            "Karena `/edit/<id>` memanggil `proses_input()` yang menghitung ulang `rata = round((mtk + fis + ing) / 3, 2)` sebelum `UPDATE`",
            "Karena HTML menghitung otomatis",
            "Karena SQLite punya rumus Excel",
            "Harus edit kolom rata_rata manual"
          ],
          "ans": 0,
          "right": "Nilai rata-rata dan rekomendasi selalu segar karena dihitung ulang pada setiap request POST `/add` maupun `/edit/<id>`.",
          "wrong": [
            "",
            "HTML tidak memodifikasi DB.",
            "SQLite tidak menjalankan formula Excel otomatis.",
            "Kolom turunan dihitung otomatis di Python."
          ],
          "code": {
            "file": "app.py",
            "start": 143,
            "hl": [
              2,
              4
            ],
            "lines": [
              "data, error = proses_input(existing=row)",
              "conn.execute(\"UPDATE calon_mhs SET nama=?, ..., rata_rata=?, hasil=?, warna=? WHERE id=?\", (*data, id))"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Menjaga Dropdown Minat Prodi di edit.html",
          "q": "Pada `templates/edit.html`, mengapa tiap `<option>` pada `<select name='minat'>` diberi kondisi `{% if row.minat == '...' %}selected{% endif %}`?",
          "opts": [
            "Agar saat halaman Edit dibuka, jurusan pilihan awal siswa sudah terpilih otomatis!",
            "Untuk mengunci agar prodi tidak bisa diubah",
            "Untuk mewarnai badge hijau",
            "Supaya `POST` tidak mengirim nilai minat"
          ],
          "ans": 0,
          "right": "Atribut `selected` membantu UX saat Edit sehingga user tidak perlu memilih ulang prodi kalau cuma ingin merevisi nilai mapel.",
          "wrong": [
            "",
            "Admin tetap bebas mengganti pilihannya.",
            "Warna berasal dari CSS `.badge-*`.",
            "Form tetap mengirim nilai minat yang terpilih."
          ],
          "code": {
            "file": "templates/edit.html",
            "start": 26,
            "hl": [
              2,
              3
            ],
            "lines": [
              "<select name=\"minat\" required>",
              "    <option value=\"Kedokteran\" {% if (row.minat) == 'Kedokteran' %}selected{% endif %}>Kedokteran</option>",
              "    <option value=\"Teknik Informatika\" {% if (row.minat) == 'Teknik Informatika' %}selected{% endif %}>Teknik Informatika</option>"
            ]
          }
        }
      ]
    },
    {
      "id": "booking",
      "num": 18,
      "badge": "KASUS #18 • FOLDER 18 (IZIN & 1-KLIK ACC)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/18 Booking Ruangan Kelas Kampus",
      "title": "Booking Ruangan & Aula Kampus",
      "source": "Booking Ruangan Kampus",
      "color": "#0284c7",
      "targetMin": 35,
      "story": "Bagian umum kampus membutuhkan web Flask + SQLite untuk mencatat pengajuan peminjaman ruangan acara mahasiswa, menentukan level persetujuan berdasarkan jumlah peserta dan durasi pemakaian, serta menyediakan tombol 1-klik Setujui.",
      "schema": "CREATE TABLE IF NOT EXISTS reservasi (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    peminjam TEXT NOT NULL,\n    unit TEXT NOT NULL,\n    ruangan TEXT NOT NULL,\n    tanggal TEXT NOT NULL,\n    peserta INTEGER NOT NULL,\n    durasi INTEGER NOT NULL,\n    level_izin TEXT NOT NULL,\n    warna TEXT NOT NULL,\n    status TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama Peminjam, 2) Unit / Himpunan, 3) Ruangan (dropdown),",
        "4) Tanggal (<input type='date'>), 5) Jumlah Peserta (1-300), 6) Durasi Jam (1-12) Rancang prioritas_booking(peserta, durasi) -> (level_izin, warna):",
        "**Aturan:** 1. peserta >= 100 or durasi >= 6 -> ('Butuh Izin Dekan', '#DC2626')",
        "**Aturan:** 2. peserta >= 40 or durasi >= 3 -> ('Perlu Acc Admin', '#FACC15')",
        "**Aturan:** 3. else -> ('Disetujui Otomatis', '#16A34A')",
        "- Nama, unit, ruangan, tanggal wajib valid; peserta bulat 1-300; durasi 1-12.",
        "- Status awal = 'Menunggu'. Sediakan tombol /setujui/<int:id> -> 'Disetujui'."
      ],
      "steps": [
        "Tahap 1 — Buka folder `18 Booking Ruangan Kelas Kampus`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `reservasi`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def prioritas_booking(peserta, durasi):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, dan tombol 1-klik `/setujui/<int:id>` (ubah status -> 'Disetujui'), lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"booking_ruangan.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS reservasi (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            peminjam TEXT NOT NULL,\n            unit TEXT NOT NULL,\n            ruangan TEXT NOT NULL,\n            tanggal TEXT NOT NULL,\n            peserta INTEGER NOT NULL,\n            durasi INTEGER NOT NULL,\n            level_izin TEXT NOT NULL,\n            warna TEXT NOT NULL,\n            status TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef prioritas_booking(peserta, durasi):\n    if peserta >= 100 or durasi >= 6:\n        return \"Butuh Izin Dekan\", \"#DC2626\"\n    elif peserta >= 40 or durasi >= 3:\n        return \"Perlu Acc Admin\", \"#FACC15\"\n    else:\n        return \"Disetujui Otomatis\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        peminjam = request.form.get(\"peminjam\", \"\").strip()\n        unit = request.form.get(\"unit\", \"\").strip()\n        ruangan = request.form.get(\"ruangan\", \"\").strip()\n        tanggal = request.form.get(\"tanggal\", \"\").strip()\n        pes_s = request.form.get(\"peserta\", \"\").strip()\n        dur_s = request.form.get(\"durasi\", \"\").strip()\n\n        if not peminjam or not unit or not tanggal:\n            return None, \"Peminjam, Unit, dan Tanggal wajib diisi!\"\n        if ruangan not in (\"Lab Komputer 1\", \"Aula Utama\", \"Ruang Rapat 2\", \"Studio Multimedia\"):\n            return None, \"Ruangan wajib dipilih!\"\n        try:\n            peserta = int(pes_s); durasi = int(dur_s)\n            if not (1 <= peserta <= 300) or not (1 <= durasi <= 12):\n                return None, \"Peserta (1-300) dan Durasi (1-12 jam) harus valid!\"\n        except ValueError:\n            return None, \"Peserta dan Durasi harus bilangan bulat!\"\n\n        level_izin, warna = prioritas_booking(peserta, durasi)\n        status = existing[\"status\"] if existing else \"Menunggu\"\n        return (peminjam, unit, ruangan, tanggal, peserta, durasi, level_izin, warna, status), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM reservasi WHERE peminjam LIKE ? OR ruangan LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM reservasi ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM reservasi WHERE status = 'Menunggu'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO reservasi (peminjam, unit, ruangan, tanggal, peserta, durasi, level_izin, warna, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM reservasi WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE reservasi SET peminjam = ?, unit = ?, ruangan = ?, tanggal = ?, peserta = ?, durasi = ?, level_izin = ?, warna = ?, status = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n@app.route(\"/setujui/<int:id>\")\ndef setujui(id):\n    conn = connectdb()\n    conn.execute(\"UPDATE reservasi SET status = 'Disetujui' WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM reservasi WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.peminjam }}</td><td>{{ r.unit }}</td><td>{{ r.ruangan }}</td><td>{{ r.tanggal }}</td><td>{{ r.peserta }}</td><td>{{ r.durasi }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.level_izin }}</span></td><td>{{ r.status }}</td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> {% if r.status != 'Disetujui' %}<a href=\"{{ url_for('setujui', id=r.id) }}\" class='btn ok'>Disetujui</a>{% endif %} <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"10\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Nama Peminjam:</label>\n        <input type=\"text\" name=\"peminjam\" value=\"{{ form.get('peminjam', '') }}\" placeholder=\"Contoh: Nadia\" required>\n        <label>Unit / ORMAWA:</label>\n        <input type=\"text\" name=\"unit\" value=\"{{ form.get('unit', '') }}\" placeholder=\"Contoh: HIMATIF\" required>\n        <label>Ruangan:</label>\n        <select name=\"ruangan\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Lab Komputer 1\" {% if (form.get(\"ruangan\")) == 'Lab Komputer 1' %}selected{% endif %}>Lab Komputer 1</option>\n            <option value=\"Aula Utama\" {% if (form.get(\"ruangan\")) == 'Aula Utama' %}selected{% endif %}>Aula Utama</option>\n            <option value=\"Ruang Rapat 2\" {% if (form.get(\"ruangan\")) == 'Ruang Rapat 2' %}selected{% endif %}>Ruang Rapat 2</option>\n            <option value=\"Studio Multimedia\" {% if (form.get(\"ruangan\")) == 'Studio Multimedia' %}selected{% endif %}>Studio Multimedia</option>\n        </select>\n        <label>Tanggal Pinjam:</label>\n        <input type=\"date\" name=\"tanggal\" value=\"{{ form.get('tanggal', '') }}\" required>\n        <label>Peserta (1-300):</label>\n        <input type=\"number\" name=\"peserta\" value=\"{{ form.get('peserta', '') }}\" min=\"1\" max=\"300\" required>\n        <label>Durasi Jam (1-12):</label>\n        <input type=\"number\" name=\"durasi\" value=\"{{ form.get('durasi', '') }}\" min=\"1\" max=\"12\" required>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"ruangan\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Lab Komputer 1\" {% if (row.ruangan) == 'Lab Komputer 1' %}selected{% endif %}>Lab Komputer 1</option>\n            <option value=\"Aula Utama\" {% if (row.ruangan) == 'Aula Utama' %}selected{% endif %}>Aula Utama</option>\n            <option value=\"Ruang Rapat 2\" {% if (row.ruangan) == 'Ruang Rapat 2' %}selected{% endif %}>Ruang Rapat 2</option>\n            <option value=\"Studio Multimedia\" {% if (row.ruangan) == 'Studio Multimedia' %}selected{% endif %}>Studio Multimedia</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 1 • Kolom Status Pengajuan Ruangan",
          "q": "Pada tabel `reservasi` kasus Booking Ruangan Kampus, terdapat `level_izin`, `warna`, dan `status`. Apa isi awal kolom `status` saat data baru ditambahkan via `/add`?",
          "opts": [
            "'Menunggu'",
            "'Disetujui'",
            "'Butuh Izin Dekan'",
            "'Selesai'"
          ],
          "ans": 0,
          "right": "Setiap pengajuan booking baru otomatis berstatus `'Menunggu'` sampai admin mengklik tombol `'Disetujui'`.",
          "wrong": [
            "",
            "`'Disetujui'` setelah admin klik `/setujui/<id>`.",
            "Itu kolom `level_izin`.",
            "Status penutup di kasus ini `'Disetujui'`."
          ],
          "code": {
            "file": "app.py",
            "start": 54,
            "hl": [
              4
            ],
            "lines": [
              "    peserta INTEGER NOT NULL, durasi INTEGER NOT NULL,",
              "    level_izin TEXT NOT NULL, warna TEXT NOT NULL, status TEXT NOT NULL )"
            ]
          }
        },
        {
          "stage": "Tahap 2 • Aturan Level Izin Ruangan",
          "q": "HMIF memesan ruang `Aula Utama` dengan `peserta = 45` orang dan `durasi = 6` jam. Apa hasil `prioritas_booking(peserta, durasi)`?",
          "opts": [
            "'Butuh Izin Dekan', '#DC2626'",
            "'Perlu Acc Admin', '#FACC15'",
            "'Disetujui Otomatis', '#16A34A'",
            "Ditolak validasi"
          ],
          "ans": 0,
          "right": "Meskipun `peserta = 45` (< 100), syarat `or durasi >= 6` bernilai True karena `6 >= 6`, jadi langsung masuk level merah `'Butuh Izin Dekan'`!",
          "wrong": [
            "",
            "Syarat 6 jam menyentuh batas merah terlebih dahulu.",
            "Bukan otomatis karena peserta >= 40 dan durasi >= 6.",
            "45 dan 6 masuk rentang valid."
          ],
          "code": {
            "file": "app.py",
            "start": 65,
            "hl": [
              2
            ],
            "lines": [
              "def prioritas_booking(peserta, durasi):",
              "    if peserta >= 100 or durasi >= 6: return \"Butuh Izin Dekan\", \"#DC2626\"",
              "    elif peserta >= 40 or durasi >= 3: return \"Perlu Acc Admin\", \"#FACC15\"",
              "    return \"Disetujui Otomatis\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi Batas Kapasitas & Durasi",
          "q": "Jika mahasiswa mengisikan `peserta = '500'` (> 300) atau `durasi = '15'` (> 12 jam), apa yang dikembalikan `proses_input()`?",
          "opts": [
            "`(None, 'Peserta (1-300) dan Durasi (1-12 jam) harus valid!')` dan simpan dibatalkan",
            "Tetap disimpan dengan status 'Butuh Izin Dekan'",
            "Peserta dipotong otomatis menjadi 300",
            "Server error 500"
          ],
          "ans": 0,
          "right": "Batas realistis kampus (`1-300` orang, `1-12` jam) menahan angka tidak masuk akal sebelum `INSERT`.",
          "wrong": [
            "",
            "Berhenti sebelum `prioritas_booking()` maupun `INSERT`.",
            "User diminta mengisi ulang angka valid.",
            "Aman ditangani oleh validasi."
          ],
          "code": {
            "file": "app.py",
            "start": 87,
            "hl": [
              2,
              3
            ],
            "lines": [
              "peserta = int(p_s); durasi = int(d_s)",
              "if not (1 <= peserta <= 300) or not (1 <= durasi <= 12):",
              "    return None, \"Peserta (1-300) dan Durasi (1-12 jam) harus valid!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Tombol Aksi 1-Klik /setujui/<int:id>",
          "q": "Saat admin BAAK mengklik tombol hijau `'Disetujui'` pada salah satu baris booking, route `@app.route('/setujui/<int:id>')` menjalankan...",
          "opts": [
            "`UPDATE reservasi SET status = 'Disetujui' WHERE id = ?` -> `commit()` -> `close()` -> `redirect(url_for('index'))`",
            "`DELETE FROM reservasi WHERE id = ?`",
            "`INSERT INTO reservasi VALUES ('Disetujui')`",
            "Membuka form Edit"
          ],
          "ans": 0,
          "right": "Aksi 1-klik langsung memperbarui kolom `status` di baris ber-ID itu menjadi `'Disetujui'` tanpa perlu membuka halaman Edit.",
          "wrong": [
            "",
            "Riwayat booking tetap disimpan di tabel.",
            "Mengubah baris yang ada (`UPDATE`), bukan tambah baru.",
            "Langsung update tanpa form."
          ],
          "code": {
            "file": "app.py",
            "start": 153,
            "hl": [
              2,
              3
            ],
            "lines": [
              "@app.route(\"/setujui/<int:id>\")",
              "def setujui(id):",
              "    conn = connectdb()",
              "    conn.execute(\"UPDATE reservasi SET status = 'Disetujui' WHERE id = ?\", (id,))",
              "    conn.commit(); conn.close(); return redirect(url_for(\"index\"))"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Ringkasan Pengajuan Menunggu Acc",
          "q": "Setelah 1 pengajuan disetujui via `/setujui/<id>`, mengapa angka `'Pengajuan Menunggu Acc'` langsung berkurang 1?",
          "opts": [
            "Karena `index()` menghitung ulang `SELECT COUNT(*) FROM reservasi WHERE status = 'Menunggu'` setiap kali reload setelah redirect",
            "Karena status Disetujui menghapus barisnya",
            "Karena HTML memakai timer JavaScript",
            "Karena durasi diubah menjadi 0"
          ],
          "ans": 0,
          "right": "Redirect memicu `index()` membaca database SQLite terbaru di mana baris tersebut statusnya sudah berubah dari `'Menunggu'` ke `'Disetujui'`.",
          "wrong": [
            "",
            "Baris tetap ada dengan status 'Disetujui'.",
            "Dihitung fresh dari SQLite.",
            "Durasi tetap utuh."
          ],
          "code": {
            "file": "app.py",
            "start": 107,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COUNT(*) FROM reservasi WHERE status = 'Menunggu'\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Input Tanggal & Ruangan Wajib",
          "q": "Pada form booking, `tanggal` pakai `<input type='date'>` dan `ruangan` pakai `<select>`. Bagaimana server memeriksa jika keduanya dikosongkan?",
          "opts": [
            "`if not peminjam or not unit or not tgl:` mengecek string kosong, dan `if ruangan not in (...):` memvalidasi dropdown ruangan",
            "Cukup mengandalkan browser tanpa kode Python",
            "Menyerahkan ke SQLite `AUTOINCREMENT`",
            "Mengisi tanggal dengan hari ini otomatis"
          ],
          "ans": 0,
          "right": "Kombinasi pengecekan field teks/tanggal tidak kosong + whitelist tuple pilihan `<select>` menjaga data form tetap lengkap.",
          "wrong": [
            "",
            "Validasi Python selalu wajib di server.",
            "`AUTOINCREMENT` hanya untuk kolom `id`.",
            "Tanggal wajib dipilih user."
          ],
          "code": {
            "file": "app.py",
            "start": 82,
            "hl": [
              1,
              3
            ],
            "lines": [
              "if not peminjam or not unit or not tgl:",
              "    return None, \"Peminjam, Unit, dan Tanggal wajib diisi!\"",
              "if ruangan not in (\"Lab Komputer 1\", \"Aula Utama\", \"Ruang Rapat B\", \"Kelas Teori 302\"):",
              "    return None, \"Ruangan wajib dipilih!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Pencarian Peminjam atau Ruangan",
          "q": "Jika admin mengetik `'Aula'` pada kotak pencarian, baris peminjaman di `Aula Utama` langsung muncul berkat...",
          "opts": [
            "Query `WHERE peminjam LIKE ? OR ruangan LIKE ?` dengan parameter `(f'%{q}%', f'%{q}%')`",
            "Primary key ruangan",
            "Route `/setujui`",
            "Fungsi `prioritas_booking`"
          ],
          "ans": 0,
          "right": "Wildcard `LIKE` yang dipasang di kolom `peminjam` dan `ruangan` memudahkan pencarian berdasarkan nama ruangan maupun peminjam.",
          "wrong": [
            "",
            "Primary key adalah `id`.",
            "Route `/setujui` untuk acc status.",
            "`prioritas_booking` untuk klasifikasi izin."
          ],
          "code": {
            "file": "app.py",
            "start": 103,
            "hl": [
              2
            ],
            "lines": [
              "if q:",
              "    rows = conn.execute(\"SELECT * FROM reservasi WHERE peminjam LIKE ? OR ruangan LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Menjaga Status Saat Edit",
          "q": "Peminjaman yang sudah berstatus `'Disetujui'` di-edit jumlah pesertanya via `/edit/1`. Baris kode mana yang memastikan statusnya tidak kembali jadi `'Menunggu'`?",
          "opts": [
            "`status = existing['status'] if existing else 'Menunggu'`",
            "`status = 'Menunggu'`",
            "`return 'Disetujui'`",
            "`conn.row_factory = sqlite3.Row`"
          ],
          "ans": 0,
          "right": "Ketika dipanggil dari `/edit/<id>`, parameter `existing` berisi baris lama sehingga status `'Disetujui'` tetap dipertahankan.",
          "wrong": [
            "",
            "Itu malah me-reset status jadi Menunggu.",
            "Tidak ada return statis begitu.",
            "`row_factory` memungkinkan akses nama kolom, tapi yang mempertahankan nilainya adalah `existing['status']`."
          ],
          "code": {
            "file": "app.py",
            "start": 92,
            "hl": [
              2
            ],
            "lines": [
              "level, warna = prioritas_booking(peserta, durasi)",
              "status = existing[\"status\"] if existing else \"Menunggu\"",
              "return (peminjam, unit, ruangan, tgl, peserta, durasi, level, warna, status), None"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Menyembunyikan Tombol Disetujui",
          "q": "Mengapa di tabel `index.html`, tombol hijau `'Disetujui'` hanya tampil untuk baris yang masih `'Menunggu'`?",
          "opts": [
            "Dibungkus Jinja2 `{% if r.status != 'Disetujui' %} ... {% endif %}` di kolom Aksi",
            "Karena CSS menghapus baris yang sudah disetujui",
            "Karena ID baris berubah menjadi None",
            "Karena tombol Hapus ikut tersembunyi"
          ],
          "ans": 0,
          "right": "Begitu `r.status` menjadi `'Disetujui'`, tombol aksi 1-klik otomatis disembunyikan agar admin tidak mengklik dua kali.",
          "wrong": [
            "",
            "Baris tetap tampil di tabel.",
            "ID tetap sama.",
            "Tombol Edit dan Hapus tetap ada."
          ],
          "code": {
            "file": "templates/index.html",
            "start": 32,
            "hl": [
              1
            ],
            "lines": [
              "<div class=\"aksi-group\">{% if r.status != 'Disetujui' %}<a href=\"{{ url_for('setujui', id=r.id) }}\" class='btn ok'>Disetujui</a> {% endif %}<a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> ..."
            ]
          }
        },
        {
          "stage": "Tahap 1 • Path Database Anti-Nyasar",
          "q": "Mengapa `DB_NAME` disusun lewat `os.path.join(os.path.dirname(os.path.abspath(__file__)), 'booking_ruangan.db')`?",
          "opts": [
            "Supaya file `booking_ruangan.db` selalu tersimpan di dalam folder `18 Booking Ruangan Kelas Kampus` meski terminal VS Code berada di folder luar",
            "Agar database tidak bisa dihapus",
            "Untuk mengganti ekstensi file ke `.sql`",
            "Supaya Flask berjalan di port 80"
          ],
          "ans": 0,
          "right": "`BASE_DIR` mengikat lokasi `.db` tepat sejajar dengan `app.py`, menghindari file DB terbuat tercecer di root workspace.",
          "wrong": [
            "",
            "Tetap bisa dihapus normal.",
            "Ekstensi tetap `.db`.",
            "Port tetap default 5000."
          ],
          "code": {
            "file": "app.py",
            "start": 39,
            "hl": [
              1,
              2
            ],
            "lines": [
              "BASE_DIR = os.path.dirname(os.path.abspath(__file__))",
              "DB_NAME = os.path.join(BASE_DIR, \"booking_ruangan.db\")"
            ]
          }
        }
      ]
    },
    {
      "id": "kos",
      "num": 19,
      "badge": "KASUS #19 • FOLDER 19 (TARIF DICT + 1-KLIK)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/19 Tagihan Kos dan Listrik Bulanan",
      "title": "Tagihan Kos & Listrik Bulanan",
      "source": "Tagihan Kos & Listrik",
      "color": "#0369a1",
      "targetMin": 40,
      "story": "Pengelola kos mahasiswa ingin mencatat tagihan sewa kamar, menghitung biaya listrik kWh + denda keterlambatan secara otomatis, memantau status tunggakan bertingkat warna, serta menandai tagihan yang sudah lunas 1-klik.",
      "schema": "CREATE TABLE IF NOT EXISTS tagihan (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    kamar TEXT NOT NULL,\n    penghuni TEXT NOT NULL,\n    tipe TEXT NOT NULL,\n    kwh INTEGER NOT NULL,\n    telat INTEGER NOT NULL,\n    total INTEGER NOT NULL,\n    kategori TEXT NOT NULL,\n    warna TEXT NOT NULL,\n    status TEXT NOT NULL\n);",
      "reqs": [
        "1) Nomor Kamar, 2) Nama Penghuni, 3) Tipe Kamar ('Reguler', 'AC', 'VIP'),",
        "4) Pemakaian Listrik kWh (0-2000), 5) Hari Terlambat Bayar (0-60) Sewa: Reguler=700000, AC=1100000, VIP=1500000; listrik=kwh*1500; denda=telat*10000. total = sewa + listrik + denda; lalu evaluasi:",
        "**Aturan:** 1. telat > 7 or total >= 2500000 -> ('Tunggakan Prioritas', '#DC2626')",
        "**Aturan:** 2. telat >= 1 -> ('Lewat Jatuh Tempo', '#FACC15')",
        "**Aturan:** 3. else -> ('Tagihan Normal', '#16A34A')",
        "- Nomor kamar & nama wajib diisi; tipe dipilih; kWh 0-2000 & telat 0-60 bulat.",
        "- Status awal = 'Belum Bayar'. Tombol /lunas/<int:id> -> 'Lunas', + SUM total."
      ],
      "steps": [
        "Tahap 1 — Buka folder `19 Tagihan Kos dan Listrik Bulanan`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `tagihan`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def hitung_tagihan(tipe, kwh, telat):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, dan tombol 1-klik `/lunas/<int:id>` (ubah status -> 'Lunas'), lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"tagihan_kos.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS tagihan (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            kamar TEXT NOT NULL,\n            penghuni TEXT NOT NULL,\n            tipe TEXT NOT NULL,\n            kwh INTEGER NOT NULL,\n            telat INTEGER NOT NULL,\n            total INTEGER NOT NULL,\n            kategori TEXT NOT NULL,\n            warna TEXT NOT NULL,\n            status TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\nTARIF_KOS = {\"Reguler\": 700000, \"AC\": 1100000, \"VIP\": 1500000}\n\ndef hitung_tagihan(tipe, kwh, telat):\n    total = TARIF_KOS[tipe] + (kwh * 1500) + (telat * 10000)\n    if telat > 7 or total >= 2500000:\n        return total, \"Tunggakan Prioritas\", \"#DC2626\"\n    elif telat >= 1:\n        return total, \"Lewat Jatuh Tempo\", \"#FACC15\"\n    else:\n        return total, \"Tagihan Normal\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        kamar = request.form.get(\"kamar\", \"\").strip().upper()\n        penghuni = request.form.get(\"penghuni\", \"\").strip()\n        tipe = request.form.get(\"tipe\", \"\").strip()\n        kwh_s = request.form.get(\"kwh\", \"\").strip()\n        telat_s = request.form.get(\"telat\", \"\").strip()\n\n        if not kamar or not penghuni:\n            return None, \"Nomor kamar dan nama penghuni wajib diisi!\"\n        if tipe not in TARIF_KOS:\n            return None, \"Tipe kamar wajib dipilih!\"\n        try:\n            kwh = int(kwh_s); telat = int(telat_s)\n            if not (0 <= kwh <= 2000) or not (0 <= telat <= 60):\n                return None, \"Listrik kWh (0-2000) dan hari telat (0-60) harus valid!\"\n        except ValueError:\n            return None, \"kWh dan hari telat harus bilangan bulat!\"\n\n        total, kategori, warna = hitung_tagihan(tipe, kwh, telat)\n        status = existing[\"status\"] if existing else \"Belum Bayar\"\n        return (kamar, penghuni, tipe, kwh, telat, total, kategori, warna, status), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM tagihan WHERE kamar LIKE ? OR penghuni LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM tagihan ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COALESCE(SUM(total), 0) FROM tagihan\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO tagihan (kamar, penghuni, tipe, kwh, telat, total, kategori, warna, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM tagihan WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE tagihan SET kamar = ?, penghuni = ?, tipe = ?, kwh = ?, telat = ?, total = ?, kategori = ?, warna = ?, status = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n@app.route(\"/lunas/<int:id>\")\ndef lunas(id):\n    conn = connectdb()\n    conn.execute(\"UPDATE tagihan SET status = 'Lunas' WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM tagihan WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.kamar }}</td><td>{{ r.penghuni }}</td><td>{{ r.tipe }}</td><td>{{ r.kwh }}</td><td>{{ r.telat }}</td><td>{{ r.total }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.kategori }}</span></td><td>{{ r.status }}</td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> {% if r.status != 'Lunas' %}<a href=\"{{ url_for('lunas', id=r.id) }}\" class='btn ok'>Lunas</a>{% endif %} <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"10\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>No. Kamar:</label>\n        <input type=\"text\" name=\"kamar\" value=\"{{ form.get('kamar', '') }}\" placeholder=\"Contoh: A-12\" required>\n        <label>Nama Penghuni:</label>\n        <input type=\"text\" name=\"penghuni\" value=\"{{ form.get('penghuni', '') }}\" placeholder=\"Contoh: Fajar\" required>\n        <label>Tipe Kamar:</label>\n        <select name=\"tipe\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Reguler\" {% if (form.get(\"tipe\")) == 'Reguler' %}selected{% endif %}>Reguler</option>\n            <option value=\"AC\" {% if (form.get(\"tipe\")) == 'AC' %}selected{% endif %}>AC</option>\n            <option value=\"VIP\" {% if (form.get(\"tipe\")) == 'VIP' %}selected{% endif %}>VIP</option>\n        </select>\n        <label>Listrik (kWh, 0-2000):</label>\n        <input type=\"number\" name=\"kwh\" value=\"{{ form.get('kwh', '') }}\" min=\"0\" max=\"2000\" required>\n        <label>Telat Hari (0-60):</label>\n        <input type=\"number\" name=\"telat\" value=\"{{ form.get('telat', '') }}\" min=\"0\" max=\"60\" required>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"tipe\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Reguler\" {% if (row.tipe) == 'Reguler' %}selected{% endif %}>Reguler</option>\n            <option value=\"AC\" {% if (row.tipe) == 'AC' %}selected{% endif %}>AC</option>\n            <option value=\"VIP\" {% if (row.tipe) == 'VIP' %}selected{% endif %}>VIP</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 2 • Lookup Tarif Dictionary + Denda",
          "q": "Pada kasus Tagihan Kos, mahasiswa menempati kamar `tipe = 'AC'` (`1.100.000`), memakai listrik `100 kWh` (`100 * 1500 = 150.000`), dan telat `2` hari (`2 * 10000 = 20.000`). Berapa `total` & kategorinya?",
          "opts": [
            "total = `1270000`, kategori `'Lewat Jatuh Tempo'`, warna `'#FACC15'`",
            "total = `1270000`, `'Tagihan Normal'`, `'#16A34A'`",
            "total = `1270000`, `'Tunggakan Prioritas'`, `'#DC2626'`",
            "total = `700000`, `'Tagihan Normal'`"
          ],
          "ans": 0,
          "right": "Total = `1.100.000 + 150.000 + 20.000 = 1.270.000`. Karena `telat = 2` (>= 1 dan <= 7) serta total < 2.5jt, masuk cabang kuning `'Lewat Jatuh Tempo'`!",
          "wrong": [
            "",
            "Ada keterlambatan 2 hari (`telat >= 1`), jadi bukan Tagihan Normal.",
            "Belum melewati > 7 hari telat dan total < 2.500.000.",
            "Tarif AC Rp 1.100.000, bukan Reguler 700rb."
          ],
          "code": {
            "file": "app.py",
            "start": 66,
            "hl": [
              1,
              4,
              7,
              8
            ],
            "lines": [
              "TARIF_KOS = {\"Reguler\": 700000, \"AC\": 1100000, \"VIP\": 1500000}",
              "",
              "def hitung_tagihan(tipe, kwh, telat):",
              "    total = TARIF_KOS[tipe] + (kwh * 1500) + (telat * 10000)",
              "    if telat > 7 or total >= 2500000:",
              "        return total, \"Tunggakan Prioritas\", \"#DC2626\"",
              "    elif telat >= 1:",
              "        return total, \"Lewat Jatuh Tempo\", \"#FACC15\""
            ]
          }
        },
        {
          "stage": "Tahap 2 • Return 3 Nilai Sekaligus",
          "q": "Perhatikan fungsi `hitung_tagihan(tipe, kwh, telat)`. Berapa nilai yang dikembalikan sekaligus dan bagaimana cara menangkapnya?",
          "opts": [
            "Mengembalikan 3 nilai `(total, kategori, warna)` dan ditangkap dengan `total, kat, warna = hitung_tagihan(tipe, kwh, telat)`",
            "Mengembalikan 1 nilai string saja",
            "Mengembalikan dictionary CSS",
            "Menyimpan langsung ke HTML tanpa variabel"
          ],
          "ans": 0,
          "right": "Sama seperti return 2 nilai, Python boleh me-return tuple 3 elemen `(total, kategori, warna)` dan meng-unpack-nya ke 3 variabel.",
          "wrong": [
            "",
            "Ada 3 elemen dipisah koma setelah `return`.",
            "Mengembalikan tuple (int, str, str).",
            "Tetap di-unpack di Python sebelum INSERT."
          ],
          "code": {
            "file": "app.py",
            "start": 68,
            "hl": [
              2
            ],
            "lines": [
              "def hitung_tagihan(tipe, kwh, telat):",
              "    ... return total, \"Tagihan Normal\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Mengapa Validasi Tipe Kamar Penting Sebelum TARIF_KOS[tipe]",
          "q": "Apa risikonya jika kita memanggil `TARIF_KOS[tipe]` SEBELUM mengecek `if tipe not in TARIF_KOS:`?",
          "opts": [
            "Jika ada input tipe tidak valid (misal `''` atau `'Suite'`), Python langsung crash `KeyError` Error 500!",
            "SQLite menganggap tarif jadi Rp 0",
            "Otomatis memakai tarif VIP",
            "Tidak ada efek apa-apa"
          ],
          "ans": 0,
          "right": "Mengakses key dictionary yang belum divalidasi langsung melempar `KeyError`; pengecekan `if tipe not in ('Reguler', 'AC', 'VIP'):` mencegah crash itu.",
          "wrong": [
            "",
            "Python crash sebelum sampai SQLite.",
            "Dictionary tidak punya default tanpa `.get()` atau validasi.",
            "Bisa memicu Internal Server Error 500."
          ],
          "code": {
            "file": "app.py",
            "start": 87,
            "hl": [
              1,
              2
            ],
            "lines": [
              "if tipe not in (\"Reguler\", \"AC\", \"VIP\"):",
              "    return None, \"Tipe kamar wajib dipilih!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Ringkasan COALESCE(SUM(total), 0)",
          "q": "Pada kotak ringkasan `'Total Akumulasi Tagihan (Rp)'` di `index()`, mengapa query SQL membungkus `SUM(total)` dengan `COALESCE(..., 0)`?",
          "opts": [
            "Supaya ketika tabel `tagihan` masih kosong (0 baris), nilainya tampil `0`, bukan tulisan `'None'`!",
            "Untuk mengurangi tagihan sebesar 0",
            "Untuk memfilter hanya kamar yang Lunas",
            "Untuk membulatkan kWh listrik"
          ],
          "ans": 0,
          "right": "Di SQLite, `SELECT SUM(kolom)` pada tabel kosong menghasilkan `NULL` (`None` di Python); `COALESCE(nilai, 0)` memastikan tampil integer `0`.",
          "wrong": [
            "",
            "Tidak mengurangi nominal.",
            "Menjumlahkan semua baris `tagihan`.",
            "Pembulatan pakai `round()`."
          ],
          "code": {
            "file": "app.py",
            "start": 110,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COALESCE(SUM(total), 0) FROM tagihan\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Aksi 1-Klik /lunas/<int:id>",
          "q": "Saat ibu kos menekan tombol hijau `'Lunas'` pada baris kamar `'A-02'`, route `/lunas/<int:id>` mengubah kolom mana di tabel `tagihan`?",
          "opts": [
            "Kolom `status` diubah menjadi `'Lunas'` untuk baris dengan `id = ?`, sementara total & kategori tetap terjaga",
            "Menghapus baris tagihan kamar A-02",
            "Mengubah kolom `total` menjadi 0",
            "Mengubah `tipe` kamar menjadi Reguler"
          ],
          "ans": 0,
          "right": "Tagihan tetap tercatat sebagai riwayat pembayaran kos, hanya status `pembayaran`-nya berubah dari `'Belum Lunas'` ke `'Lunas'`.",
          "wrong": [
            "",
            "Tidak dihapus (`UPDATE`, bukan `DELETE`).",
            "Nominal tagihan asli tetap terdokumentasi.",
            "Tipe kamar tidak berubah."
          ],
          "code": {
            "file": "app.py",
            "start": 156,
            "hl": [
              2,
              3
            ],
            "lines": [
              "@app.route(\"/lunas/<int:id>\")",
              "def lunas(id):",
              "    conn = connectdb()",
              "    conn.execute(\"UPDATE tagihan SET status = 'Lunas' WHERE id = ?\", (id,))"
            ]
          }
        },
        {
          "stage": "Tahap 3 • kWh & Telat Boleh 0 tapi Tidak Boleh Negatif",
          "q": "Penghuni kos baru masuk sehingga `kwh = 0` dan `telat = 0`. Apakah validasi mengizinkannya?",
          "opts": [
            "Ya, karena rentang batasnya `0 <= kwh <= 2000` dan `0 <= telat <= 60`, lalu statusnya hijau `'Tagihan Normal'`",
            "Tidak, minimal harus 1",
            "Error ZeroDivisionError",
            "Masuk kategori 'Lewat Jatuh Tempo'"
          ],
          "ans": 0,
          "right": "Angka `0` valid (belum pakai listrik & bayar tepat waktu) dan menghindari `telat >= 1` sehingga langsung `'Tagihan Normal'`!",
          "wrong": [
            "",
            "Batas bawah `0 <=` sengaja memperbolehkan angka 0.",
            "Tidak ada pembagian di rumus tagihan.",
            "`telat == 0` masuk cabang `else` hijau."
          ],
          "code": {
            "file": "app.py",
            "start": 91,
            "hl": [
              1,
              2
            ],
            "lines": [
              "if not (0 <= kwh <= 2000) or not (0 <= telat <= 60):",
              "    return None, \"Listrik kWh (0-2000) dan hari telat (0-60) harus valid!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Cari No. Kamar atau Penghuni",
          "q": "Admin kos mengetik `'B-12'` di kotak Search. Baris kode mana di `index()` yang mengeksekusi pencarian?",
          "opts": [
            "`rows = conn.execute(\"SELECT * FROM tagihan WHERE kamar LIKE ? OR penghuni LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()`",
            "`conn.execute(\"DELETE FROM tagihan ...\")`",
            "`url_for('lunas', id=r.id)`",
            "`TARIF_KOS[tipe]`"
          ],
          "ans": 0,
          "right": "Query `SELECT ... WHERE kamar LIKE ? OR penghuni LIKE ?` menerima parameter `%B-12%` dari `request.args.get('q', '')`.",
          "wrong": [
            "",
            "DELETE hanya untuk route `/delete`.",
            "Itu tombol aksi Lunas.",
            "Itu lookup tarif."
          ],
          "code": {
            "file": "app.py",
            "start": 106,
            "hl": [
              2
            ],
            "lines": [
              "if q:",
              "    rows = conn.execute(\"SELECT * FROM tagihan WHERE kamar LIKE ? OR penghuni LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Tagihan >= 2.500.000 Tanpa Telat",
          "q": "Jika seorang penyewa kamar VIP (`1.500.000`) memakai listrik `700 kWh` (`1.050.000`) dengan `telat = 0` (`total = 2.550.000`), apa warnanya?",
          "opts": [
            "Merah `'#DC2626'` (`'Tunggakan Prioritas'`), karena syarat `or total >= 2500000` terpenuhi!",
            "Hijau `'#16A34A'` karena `telat = 0`",
            "Kuning `'#FACC15'`",
            "Error validasi"
          ],
          "ans": 0,
          "right": "Total tagihan `2.550.000 >= 2.500.000` memicu cabang 1 lewat operator `or`, meski telatnya 0 hari!",
          "wrong": [
            "",
            "Syarat `total >= 2500000` dicek bersamaan lewat `or`.",
            "Langsung masuk cabang 1 merah.",
            "700 kWh valid (0-2000)."
          ],
          "code": {
            "file": "app.py",
            "start": 70,
            "hl": [
              1,
              2
            ],
            "lines": [
              "if telat > 7 or total >= 2500000:",
              "    return total, \"Tunggakan Prioritas\", \"#DC2626\""
            ]
          }
        },
        {
          "stage": "Tahap 5 • Hitung Ulang Total Saat Edit",
          "q": "Setelah pemilik kos mengoreksi pemakaian listrik di `/edit/1` dari `200 kWh` menjadi `50 kWh`, bagaimana kolom `total` & `kategori` di DB ikut berubah?",
          "opts": [
            "Route `/edit/<int:id>` memanggil ulang `proses_input(existing=row)` sebelum menjalankan query `UPDATE tagihan SET ... total=?, kategori=?, warna=?, status=? WHERE id=?`",
            "SQLite menghitung otomatis lewat trigger",
            "User harus mengedit total secara manual",
            "Berubah setelah menekan Lunas"
          ],
          "ans": 0,
          "right": "Menggunakan ulang `proses_input()` memastikan total biaya, kategori tunggakan, dan warna selalu sinkron saat data di-edit.",
          "wrong": [
            "",
            "Tidak ada SQL trigger.",
            "Total otomatis dihitung Python.",
            "Tombol Lunas cuma mengubah `status`."
          ],
          "code": {
            "file": "app.py",
            "start": 142,
            "hl": [
              2,
              3
            ],
            "lines": [
              "data, error = proses_input(existing=row)",
              "conn.execute(\"UPDATE tagihan SET kamar=?, ..., total=?, kategori=?, warna=?, status=? WHERE id=?\", (*data, id))"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Tombol Edit vs Lunas Saat Sudah Lunas",
          "q": "Mengapa tombol `'Lunas'` hilang setelah pembayaran lunas, sedangkan tombol `'Edit'` tetap muncul di kolom Aksi?",
          "opts": [
            "Karena hanya tombol `Lunas` yang ditaruh di dalam `{% if r.status != 'Lunas' %} ... {% endif %}`",
            "Karena `Edit` tidak memakai route Flask",
            "Karena CSS menyembunyikan tombol hijau selamanya",
            "Karena `Edit` menghapus status Lunas"
          ],
          "ans": 0,
          "right": "Admin mungkin masih perlu mengoreksi salah ketik kamar/kWh lewat Edit, sedangkan tombol 1-klik Lunas tidak diperlukan lagi kalau status sudah `'Lunas'`.",
          "wrong": [
            "",
            "`Edit` memakai `url_for('edit', id=r.id)`.",
            "Kondisi Jinja2 yang menentukan tampil-tidaknya tombol.",
            "Parameter `existing=row` tetap mempertahankan status Lunas saat Edit."
          ],
          "code": {
            "file": "templates/index.html",
            "start": 32,
            "hl": [
              1
            ],
            "lines": [
              "{% if r.status != 'Lunas' %}<a href=\"{{ url_for('lunas', id=r.id) }}\" class='btn ok'>Lunas</a> {% endif %}<a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a>"
            ]
          }
        }
      ]
    },
    {
      "id": "pengaduan",
      "num": 20,
      "badge": "KASUS #20 • FOLDER 20 (SKALA 1-10 + 1-KLIK)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/20 Pengaduan Fasilitas Kampus",
      "title": "Pengaduan Fasilitas & Sarpras Kampus",
      "source": "Pengaduan Fasilitas",
      "color": "#ea580c",
      "targetMin": 35,
      "story": "Biro sarana prasarana kampus membuka portal laporan kerusakan AC, LCD, atau listrik kelas agar teknisi dapat memprioritaskan perbaikan berdasarkan skala dampak (1-10) dan menandai laporan yang selesai diperbaiki.",
      "schema": "CREATE TABLE IF NOT EXISTS laporan (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    pelapor TEXT NOT NULL,\n    gedung TEXT NOT NULL,\n    keluhan TEXT NOT NULL,\n    dampak INTEGER NOT NULL,\n    urgensi TEXT NOT NULL,\n    warna TEXT NOT NULL,\n    status TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama Pelapor, 2) Gedung (dropdown: 'Gedung E1', 'Gedung E2', 'Perpustakaan', 'Masjid', 'Sportorium'), 3) Keluhan Kerusakan, 4) Skala Dampak (1-10) Rancang urgensi_laporan(dampak, gedung) -> (urgensi, warna):",
        "**Aturan:** 1. dampak >= 8 -> ('Darurat Perbaiki!', '#DC2626')",
        "**Aturan:** 2. 5 <= dampak <= 7 -> ('Jadwalkan Minggu Ini', '#FACC15')",
        "**Aturan:** 3. else -> ('Pemeliharaan Rutin', '#16A34A')",
        "- Pelapor & keluhan wajib diisi; gedung dipilih; dampak bilangan bulat 1-10.",
        "- Status awal = 'Dilaporkan'. Tombol /selesai/<int:id> -> 'Sudah Diperbaiki'."
      ],
      "steps": [
        "Tahap 1 — Buka folder `20 Pengaduan Fasilitas Kampus`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `laporan`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def urgensi_laporan(dampak, gedung):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, dan tombol 1-klik `/selesai/<int:id>` (ubah status -> 'Sudah Diperbaiki'), lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"pengaduan.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS laporan (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            pelapor TEXT NOT NULL,\n            gedung TEXT NOT NULL,\n            keluhan TEXT NOT NULL,\n            dampak INTEGER NOT NULL,\n            urgensi TEXT NOT NULL,\n            warna TEXT NOT NULL,\n            status TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef urgensi_laporan(dampak, gedung):\n    if dampak >= 8:\n        return \"Darurat Perbaiki!\", \"#DC2626\"\n    elif 5 <= dampak <= 7:\n        return \"Jadwalkan Minggu Ini\", \"#FACC15\"\n    else:\n        return \"Pemeliharaan Rutin\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        pelapor = request.form.get(\"pelapor\", \"\").strip()\n        gedung = request.form.get(\"gedung\", \"\").strip()\n        keluhan = request.form.get(\"keluhan\", \"\").strip()\n        dmp_s = request.form.get(\"dampak\", \"\").strip()\n\n        if not pelapor or not keluhan:\n            return None, \"Nama pelapor dan detail keluhan wajib diisi!\"\n        if gedung not in (\"Gedung E1\", \"Gedung E2\", \"Perpustakaan\", \"Masjid\", \"Sportorium\"):\n            return None, \"Gedung wajib dipilih!\"\n        try:\n            dampak = int(dmp_s)\n            if not (1 <= dampak <= 10):\n                return None, \"Skala dampak harus bilangan bulat 1 - 10!\"\n        except ValueError:\n            return None, \"Skala dampak harus bilangan bulat 1 - 10!\"\n\n        urgensi, warna = urgensi_laporan(dampak, gedung)\n        status = existing[\"status\"] if existing else \"Dilaporkan\"\n        return (pelapor, gedung, keluhan, dampak, urgensi, warna, status), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM laporan WHERE pelapor LIKE ? OR keluhan LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM laporan ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM laporan WHERE status = 'Dilaporkan'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO laporan (pelapor, gedung, keluhan, dampak, urgensi, warna, status) VALUES (?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM laporan WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE laporan SET pelapor = ?, gedung = ?, keluhan = ?, dampak = ?, urgensi = ?, warna = ?, status = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n@app.route(\"/selesai/<int:id>\")\ndef selesai(id):\n    conn = connectdb()\n    conn.execute(\"UPDATE laporan SET status = 'Sudah Diperbaiki' WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM laporan WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.pelapor }}</td><td>{{ r.gedung }}</td><td>{{ r.keluhan }}</td><td>{{ r.dampak }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.urgensi }}</span></td><td>{{ r.status }}</td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> {% if r.status != 'Sudah Diperbaiki' %}<a href=\"{{ url_for('selesai', id=r.id) }}\" class='btn ok'>Sudah Diperbaiki</a>{% endif %} <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"8\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Nama Pelapor:</label>\n        <input type=\"text\" name=\"pelapor\" value=\"{{ form.get('pelapor', '') }}\" placeholder=\"Contoh: Bagus\" required>\n        <label>Gedung:</label>\n        <select name=\"gedung\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Gedung E1\" {% if (form.get(\"gedung\")) == 'Gedung E1' %}selected{% endif %}>Gedung E1</option>\n            <option value=\"Gedung E2\" {% if (form.get(\"gedung\")) == 'Gedung E2' %}selected{% endif %}>Gedung E2</option>\n            <option value=\"Perpustakaan\" {% if (form.get(\"gedung\")) == 'Perpustakaan' %}selected{% endif %}>Perpustakaan</option>\n            <option value=\"Masjid\" {% if (form.get(\"gedung\")) == 'Masjid' %}selected{% endif %}>Masjid</option>\n            <option value=\"Sportorium\" {% if (form.get(\"gedung\")) == 'Sportorium' %}selected{% endif %}>Sportorium</option>\n        </select>\n        <label>Keluhan Fasilitas:</label>\n        <input type=\"text\" name=\"keluhan\" value=\"{{ form.get('keluhan', '') }}\" placeholder=\"Contoh: Proyektor Mati\" required>\n        <label>Skala Dampak (1-10):</label>\n        <input type=\"number\" name=\"dampak\" value=\"{{ form.get('dampak', '') }}\" min=\"1\" max=\"10\" required>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"gedung\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Gedung E1\" {% if (row.gedung) == 'Gedung E1' %}selected{% endif %}>Gedung E1</option>\n            <option value=\"Gedung E2\" {% if (row.gedung) == 'Gedung E2' %}selected{% endif %}>Gedung E2</option>\n            <option value=\"Perpustakaan\" {% if (row.gedung) == 'Perpustakaan' %}selected{% endif %}>Perpustakaan</option>\n            <option value=\"Masjid\" {% if (row.gedung) == 'Masjid' %}selected{% endif %}>Masjid</option>\n            <option value=\"Sportorium\" {% if (row.gedung) == 'Sportorium' %}selected{% endif %}>Sportorium</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 1 • Skema Pengaduan Fasilitas",
          "q": "Di `init_db()` kasus Pengaduan Fasilitas (`pengaduan.db`), mengapa disimpan kolom terpisah `urgensi` DAN `status`?",
          "opts": [
            "`urgensi` menyimpan tingkat prioritas perbaikan ('Darurat Perbaiki!'), sedangkan `status` melacak progres pengerjaan ('Dilaporkan' / 'Sudah Diperbaiki')",
            "Keduanya berisi teks yang persis sama",
            "Agar form error kalau dikosongkan",
            "Supaya `dampak` bisa berupa teks"
          ],
          "ans": 0,
          "right": "Memisahkan hasil klasifikasi risiko (`urgensi` + `warna`) dari status alur kerja (`status`) memudahkan teknisi menandai pengerjaan tanpa menghilangkan riwayat urgensinya!",
          "wrong": [
            "",
            "Isi nilainya berbeda fungsi.",
            "Bukan syarat error form.",
            "`dampak` bertipe `INTEGER`."
          ],
          "code": {
            "file": "app.py",
            "start": 50,
            "hl": [
              4
            ],
            "lines": [
              "    pelapor TEXT NOT NULL, gedung TEXT NOT NULL, keluhan TEXT NOT NULL,",
              "    dampak INTEGER NOT NULL, urgensi TEXT NOT NULL, warna TEXT NOT NULL, status TEXT NOT NULL"
            ]
          }
        },
        {
          "stage": "Tahap 2 • Aturan Skala Dampak 1-10",
          "q": "Seorang mahasiswa melaporkan AC bocor mengenai panel listrik dengan skala `dampak = 9`. Apa return `urgensi_laporan(dampak, gedung)`?",
          "opts": [
            "('Darurat Perbaiki!', '#DC2626')",
            "('Jadwalkan Minggu Ini', '#FACC15')",
            "('Pemeliharaan Rutin', '#16A34A')",
            "Ditolak validasi"
          ],
          "ans": 0,
          "right": "Pola klasik 1-10 sama persis dengan kasus Klinik Mental: `>= 8` merah, `5..7` kuning, `< 5` hijau!",
          "wrong": [
            "",
            "5-7 baru Jadwalkan Minggu Ini.",
            "< 5 baru Pemeliharaan Rutin.",
            "9 masuk rentang 1-10."
          ],
          "code": {
            "file": "app.py",
            "start": 63,
            "hl": [
              2
            ],
            "lines": [
              "def urgensi_laporan(dampak, gedung):",
              "    if dampak >= 8: return \"Darurat Perbaiki!\", \"#DC2626\"",
              "    elif 5 <= dampak <= 7: return \"Jadwalkan Minggu Ini\", \"#FACC15\"",
              "    return \"Pemeliharaan Rutin\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi Skala Dampak Desimal / Luar Batas",
          "q": "Jika pelapor menginput `dampak = '7.5'` atau `dampak = '12'`, bagaimana respon `proses_input()`?",
          "opts": [
            "Keduanya ditolak dengan pesan `'Skala dampak harus bilangan bulat 1 - 10!'` — `7.5` kena `ValueError`, `12` gagal cek `1 <= dampak <= 10`",
            "7.5 dibulatkan jadi 8, 12 jadi 10",
            "Tersimpan dengan urgensi merah",
            "Server mati"
          ],
          "ans": 0,
          "right": "Kombinasi `int(...)` di dalam `try-except ValueError` + `1 <= dampak <= 10` memastikan nilai benar-benar bilangan bulat 1–10.",
          "wrong": [
            "",
            "Tidak melakukan pembulatan/pemotongan.",
            "Ditolak sebelum INSERT.",
            "Aman dengan try-except."
          ],
          "code": {
            "file": "app.py",
            "start": 82,
            "hl": [
              2,
              3,
              5
            ],
            "lines": [
              "try:",
              "    dampak = int(damp_s)",
              "    if not (1 <= dampak <= 10):",
              "        return None, \"Skala dampak harus bilangan bulat 1 - 10!\"",
              "except ValueError:",
              "    return None, \"Skala dampak harus bilangan bulat 1 - 10!\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Keluhan & Gedung Wajib Diisi",
          "q": "Apa tujuan pengecekan `if not pelapor or not keluhan:` dan `if gedung not in (...):` di awal `proses_input()`?",
          "opts": [
            "Mencegah laporan hantu masuk ke DB jika nama pelapor/detail keluhan kosong atau dropdown gedung masih '-- Pilih --'",
            "Menghapus laporan dari gedung lain",
            "Mengubah pelapor menjadi admin",
            "Mewarnai tombol Tambah"
          ],
          "ans": 0,
          "right": "Semua field wajib dari input teks sampai dropdown diverifikasi di server sebelum diizinkan masuk SQLite.",
          "wrong": [
            "",
            "Hanya memvalidasi data baru.",
            "Tidak mengubah identitas.",
            "Styling diatur oleh CSS."
          ],
          "code": {
            "file": "app.py",
            "start": 78,
            "hl": [
              1,
              3
            ],
            "lines": [
              "if not pelapor or not keluhan:",
              "    return None, \"Nama pelapor dan detail keluhan wajib diisi!\"",
              "if gedung not in (\"Gedung A\", \"Gedung B\", \"Gedung C\", \"Perpustakaan\", \"Lab Terpadu\"):",
              "    return None, \"Gedung wajib dipilih!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Tombol 1-Klik /selesai/<int:id>",
          "q": "Ketika petugas sarpras menekan tombol `'Sudah Diperbaiki'`, route `/selesai/<int:id>` mengubah status baris menjadi `'Sudah Diperbaiki'`. Mengapa kita wajib memanggil `conn.commit()`?",
          "opts": [
            "Untuk menyimpan permanen perubahan status `'Sudah Diperbaiki'` ke file `pengaduan.db` sebelum koneksi ditutup",
            "Untuk membuat tabel baru",
            "Untuk kembali ke form add.html",
            "Agar CSS ikut berubah"
          ],
          "ans": 0,
          "right": "Semua perintah yang memodifikasi DB (`INSERT`, `UPDATE`, `DELETE`) tidak akan tersimpan permanen ke file `.db` tanpa `conn.commit()`.",
          "wrong": [
            "",
            "Tabel dibuat oleh `init_db()`.",
            "Setelah commit langsung `redirect(url_for('index'))`.",
            "CSS bersifat statis."
          ],
          "code": {
            "file": "app.py",
            "start": 149,
            "hl": [
              3,
              4
            ],
            "lines": [
              "@app.route(\"/selesai/<int:id>\")",
              "def selesai(id):",
              "    conn = connectdb()",
              "    conn.execute(\"UPDATE laporan SET status = 'Sudah Diperbaiki' WHERE id = ?\", (id,))",
              "    conn.commit(); conn.close(); return redirect(url_for(\"index\"))"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Ringkasan Laporan Belum Diperbaiki",
          "q": "Kotak ringkasan `'Laporan Belum Diperbaiki'` memakai query `SELECT COUNT(*) FROM laporan WHERE status = 'Dilaporkan'`. Apa efek klik tombol 1-klik `/selesai/<id>` terhadap angka ini?",
          "opts": [
            "Angkanya langsung berkurang 1 setelah halaman me-reload ke `'/'`",
            "Angkanya tetap sama sampai besok",
            "Angkanya berubah jadi None",
            "Baris laporan hilang dari tabel"
          ],
          "ans": 0,
          "right": "Karena status baris berubah dari `'Dilaporkan'` ke `'Sudah Diperbaiki'`, syarat `WHERE status = 'Dilaporkan'` tidak lagi menghitung baris itu.",
          "wrong": [
            "",
            "Langsung diperbarui saat redirect.",
            "`COUNT(*)` selalu angka bulat >= 0.",
            "Baris tetap tampil di tabel."
          ],
          "code": {
            "file": "app.py",
            "start": 103,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COUNT(*) FROM laporan WHERE status = 'Dilaporkan'\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Pencarian Pelapor atau Detail Keluhan",
          "q": "Teknisi mencari `'Proyektor'` di kolom Search. Query `index()` akan mencari di kolom...",
          "opts": [
            "`pelapor` dan `keluhan` (`WHERE pelapor LIKE ? OR keluhan LIKE ?`)",
            "`id` saja",
            "`warna` saja",
            "`status` saja"
          ],
          "ans": 0,
          "right": "Klausa `OR keluhan LIKE ?` memungkinkan teknisi mencari kata kunci kerusakan langsung (seperti Proyektor, AC, Keran).",
          "wrong": [
            "",
            "Mencari di pelapor & keluhan.",
            "`warna` berisi kode hex.",
            "Status dicari terpisah."
          ],
          "code": {
            "file": "app.py",
            "start": 99,
            "hl": [
              2
            ],
            "lines": [
              "if q:",
              "    rows = conn.execute(\"SELECT * FROM laporan WHERE pelapor LIKE ? OR keluhan LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Guard 404 di Edit",
          "q": "Jika URL `/edit/777` dibuka saat ID 777 sudah dihapus, apa respon route `edit(id)`?",
          "opts": [
            "`if not row:` menutup koneksi DB dan mengembalikan `'Data tidak ditemukan', 404`",
            "Crash Error 500 `TypeError`",
            "Menampilkan form kosong tanpa pesan",
            "Membuat laporan baru ID 777"
          ],
          "ans": 0,
          "right": "Menjaga halaman tidak crash bila ada yang mengetik ID sembarang di address bar browser.",
          "wrong": [
            "",
            "Justru menghindari Error 500.",
            "Langsung return teks 404 sebelum render_template.",
            "Tidak mengeksekusi INSERT."
          ],
          "code": {
            "file": "app.py",
            "start": 128,
            "hl": [
              3,
              4
            ],
            "lines": [
              "row = conn.execute(\"SELECT * FROM laporan WHERE id = ?\", (id,)).fetchone()",
              "if not row:",
              "    conn.close(); return \"Data tidak ditemukan\", 404"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Badge Warna Merah/Kuning/Hijau Tanpa Red Squiggle",
          "q": "Mengapa pada `index.html`, pewarnaan status memakai class `.badge-red`, `.badge-yellow`, dan `.badge-green` alih-alih `style='background:{{ r.warna }}'`?",
          "opts": [
            "Supaya VS Code CSS linter tidak menampilkan garis merah palsu di HTML akibat sintaks Jinja `{{ }}` di dalam `style=\"\"`",
            "Karena SQLite tidak mengenal hex warna",
            "Agar tombol Edit ikut menjadi kuning",
            "Karena HTML melarang atribut class"
          ],
          "ans": 0,
          "right": "Memakai class CSS `.badge-red`/`.badge-yellow`/`.badge-green` membuat kode HTML 100% valid di VS Code Problems (`0 errors`)!",
          "wrong": [
            "",
            "Database tetap menyimpan kode hex `#DC2626`/`#FACC15`/`#16A34A`.",
            "Tombol Edit memakai class `.btn`.",
            "Justru `class=` adalah cara paling bersih di HTML."
          ],
          "code": {
            "file": "templates/index.html",
            "start": 27,
            "hl": [
              1
            ],
            "lines": [
              "<td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.hasil_atau_urgensi }}</span></td>"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Nilai Lama Saat Edit Form",
          "q": "Saat mengedit pengaduan ID #1, bagaimana teks lama `'Keran air patah'` bisa langsung terisi di kotak input `keluhan`?",
          "opts": [
            "Lewat atribut Jinja2 `value=\"{{ request.form.get('keluhan', row.keluhan) }}\"` pada `<input>`",
            "Karena browser menyimpan password",
            "Dari query pencarian `?q=`",
            "Dari file `style.css`"
          ],
          "ans": 0,
          "right": "`request.form.get('keluhan', row.keluhan)` menampilkan isian baru jika submit POST error validasi, atau data `row.keluhan` dari DB saat GET pertama kali!",
          "wrong": [
            "",
            "Berasal dari variabel `row` di Jinja2.",
            "Tidak ada hubungannya dengan `?q=`.",
            "CSS tidak mengisi value input."
          ],
          "code": {
            "file": "templates/edit.html",
            "start": 23,
            "hl": [
              1
            ],
            "lines": [
              "<input type=\"text\" name=\"keluhan\" value=\"{{ request.form.get('keluhan', row.keluhan) }}\" required>"
            ]
          }
        }
      ]
    },
    {
      "id": "kantin",
      "num": 21,
      "badge": "KASUS #21 • FOLDER 21 (KASIR DISKON 10%)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/21 Kasir Penjualan Kantin Mahasiswa",
      "title": "Kasir Penjualan Kantin Kampus",
      "source": "Kasir Kantin Kampus",
      "color": "#b45309",
      "targetMin": 40,
      "story": "Pengelola kantin mahasiswa membutuhkan sistem POS web sederhana berbasis Flask + SQLite untuk mencatat pesanan menu, menghitung total harga + diskon otomatis, menandai skala order dengan warna, dan menjumlahkan total omzet harian.",
      "schema": "CREATE TABLE IF NOT EXISTS penjualan (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    pembeli TEXT NOT NULL,\n    menu TEXT NOT NULL,\n    jumlah INTEGER NOT NULL,\n    metode TEXT NOT NULL,\n    total INTEGER NOT NULL,\n    kategori TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama Pembeli, 2) Menu ('Nasi Ayam Geprek'=15000, 'Soto Kampus'=12000, 'Mie Goreng Spesial'=13000, 'Paket Kopi'=18000), 3) Jumlah Porsi (1-100), 4) Bayar Hitung total = harga * jumlah (diskon 10% bila jumlah >= 5) -> (total, skala, warna):",
        "**Aturan:** 1. total >= 150000 -> ('Order Besar (VIP)', '#DC2626')",
        "**Aturan:** 2. total >= 50000 -> ('Order Sedang', '#FACC15')",
        "**Aturan:** 3. else -> ('Order Reguler', '#16A34A')",
        "- Pembeli wajib isi; menu & metode dipilih; jumlah porsi bulat 1 - 100.",
        "- Tampilkan total omzet kantin (COALESCE SUM), Search nama/menu, Edit, & Hapus."
      ],
      "steps": [
        "Tahap 1 — Buka folder `21 Kasir Penjualan Kantin Mahasiswa`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `penjualan`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def hitung_kasir(menu, qty):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"kasir_kantin.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS penjualan (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            pembeli TEXT NOT NULL,\n            menu TEXT NOT NULL,\n            jumlah INTEGER NOT NULL,\n            metode TEXT NOT NULL,\n            total INTEGER NOT NULL,\n            kategori TEXT NOT NULL,\n            warna TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\nHARGA_MENU = {\n    \"Nasi Ayam Geprek\": 15000,\n    \"Soto Kampus\": 12000,\n    \"Mie Goreng Spesial\": 13000,\n    \"Paket Kopi\": 18000,\n}\n\ndef hitung_kasir(menu, qty):\n    subtotal = HARGA_MENU[menu] * qty\n    if qty >= 5:\n        subtotal *= 0.9\n    total = int(round(subtotal))\n    if total >= 150000:\n        return total, \"Order Besar (VIP)\", \"#DC2626\"\n    elif total >= 50000:\n        return total, \"Order Sedang\", \"#FACC15\"\n    else:\n        return total, \"Order Reguler\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        pembeli = request.form.get(\"pembeli\", \"\").strip()\n        menu = request.form.get(\"menu\", \"\").strip()\n        qty_s = request.form.get(\"jumlah\", \"\").strip()\n        metode = request.form.get(\"metode\", \"\").strip()\n\n        if not pembeli:\n            return None, \"Nama pembeli tidak boleh kosong!\"\n        if menu not in HARGA_MENU or metode not in (\"Tunai\", \"QRIS\", \"E-Wallet\"):\n            return None, \"Menu dan metode bayar wajib dipilih!\"\n        try:\n            jumlah = int(qty_s)\n            if not (1 <= jumlah <= 100):\n                return None, \"Jumlah porsi harus bilangan bulat 1 - 100!\"\n        except ValueError:\n            return None, \"Jumlah porsi harus bilangan bulat!\"\n\n        total, kategori, warna = hitung_kasir(menu, jumlah)\n        return (pembeli, menu, jumlah, metode, total, kategori, warna), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM penjualan WHERE pembeli LIKE ? OR menu LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM penjualan ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COALESCE(SUM(total), 0) FROM penjualan\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO penjualan (pembeli, menu, jumlah, metode, total, kategori, warna) VALUES (?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM penjualan WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE penjualan SET pembeli = ?, menu = ?, jumlah = ?, metode = ?, total = ?, kategori = ?, warna = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM penjualan WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.pembeli }}</td><td>{{ r.menu }}</td><td>{{ r.jumlah }}</td><td>{{ r.metode }}</td><td>{{ r.total }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.kategori }}</span></td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"8\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Nama Pembeli:</label>\n        <input type=\"text\" name=\"pembeli\" value=\"{{ form.get('pembeli', '') }}\" placeholder=\"Contoh: Dinda\" required>\n        <label>Menu Kantin:</label>\n        <select name=\"menu\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Nasi Ayam Geprek\" {% if (form.get(\"menu\")) == 'Nasi Ayam Geprek' %}selected{% endif %}>Nasi Ayam Geprek</option>\n            <option value=\"Soto Kampus\" {% if (form.get(\"menu\")) == 'Soto Kampus' %}selected{% endif %}>Soto Kampus</option>\n            <option value=\"Mie Goreng Spesial\" {% if (form.get(\"menu\")) == 'Mie Goreng Spesial' %}selected{% endif %}>Mie Goreng Spesial</option>\n            <option value=\"Paket Kopi\" {% if (form.get(\"menu\")) == 'Paket Kopi' %}selected{% endif %}>Paket Kopi</option>\n        </select>\n        <label>Jumlah Porsi (1-100):</label>\n        <input type=\"number\" name=\"jumlah\" value=\"{{ form.get('jumlah', '') }}\" min=\"1\" max=\"100\" required>\n        <label>Metode Bayar:</label>\n        <select name=\"metode\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Tunai\" {% if (form.get(\"metode\")) == 'Tunai' %}selected{% endif %}>Tunai</option>\n            <option value=\"QRIS\" {% if (form.get(\"metode\")) == 'QRIS' %}selected{% endif %}>QRIS</option>\n            <option value=\"E-Wallet\" {% if (form.get(\"metode\")) == 'E-Wallet' %}selected{% endif %}>E-Wallet</option>\n        </select>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"menu\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Nasi Ayam Geprek\" {% if (row.menu) == 'Nasi Ayam Geprek' %}selected{% endif %}>Nasi Ayam Geprek</option>\n            <option value=\"Soto Kampus\" {% if (row.menu) == 'Soto Kampus' %}selected{% endif %}>Soto Kampus</option>\n            <option value=\"Mie Goreng Spesial\" {% if (row.menu) == 'Mie Goreng Spesial' %}selected{% endif %}>Mie Goreng Spesial</option>\n            <option value=\"Paket Kopi\" {% if (row.menu) == 'Paket Kopi' %}selected{% endif %}>Paket Kopi</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 1 • Skema Kasir Penjualan Kantin",
          "q": "Pada tabel `penjualan` (`kasir_kantin.db`), nilai `total` disimpan dengan tipe `INTEGER NOT NULL`. Dari mana nilai `total` berasal saat kasir menambah pesanan?",
          "opts": [
            "Dihitung otomatis di Python via `hitung_kasir(menu, jumlah)` menggunakan kamus `HARGA_MENU`",
            "Dihitung di HTML oleh kasir",
            "Dimasukkan manual lewat input form",
            "Selalu bernilai 15000"
          ],
          "ans": 0,
          "right": "Kasir hanya memilih `menu` dan `jumlah` porsi, sedangkan harga satuan (`HARGA_MENU`) + diskon + total selalu dihitung aman di backend Python.",
          "wrong": [
            "",
            "HTML tidak menghitung harga.",
            "Mencegah kasir menginput total harga sembarangan.",
            "Tiap menu punya tarif berbeda."
          ],
          "code": {
            "file": "app.py",
            "start": 50,
            "hl": [
              1,
              4
            ],
            "lines": [
              "HARGA_MENU = {\"Nasi Ayam Geprek\": 15000, \"Soto Kampus\": 12000, \"Mie Goreng Spesial\": 13000, \"Paket Kopi\": 18000}",
              "...",
              "    jumlah INTEGER NOT NULL, metode TEXT NOT NULL, total INTEGER NOT NULL, kategori TEXT NOT NULL, warna TEXT NOT NULL"
            ]
          }
        },
        {
          "stage": "Tahap 2 • Diskon 10% Saat Pembelian >= 5 Porsi",
          "q": "Mahasiswa memesan `6` porsi `'Nasi Ayam Geprek'` (@ Rp 15.000). Berapa nilai `total`, `kategori`, dan `warna` dari `hitung_kasir(menu, qty)`?",
          "opts": [
            "`total = 81000` (diskon 10% dari 90.000), `'Order Sedang'`, `'#FACC15'`",
            "`total = 90000`, `'Order Sedang'`, `'#FACC15'`",
            "`total = 81000`, `'Order Reguler'`, `'#16A34A'`",
            "`total = 150000`, `'Order Besar (VIP)'`, `'#DC2626'`"
          ],
          "ans": 0,
          "right": "Karena `qty = 6 >= 5`, `subtotal = 90.000 * 0.9 = 81.000`. Lalu `81.000 >= 50.000` (< 150.000) masuk cabang `'Order Sedang'` kuning!",
          "wrong": [
            "",
            "Lupa menerapkan syarat `if qty >= 5: subtotal *= 0.9`!",
            "81.000 sudah >= 50.000.",
            "Bukan 150.000."
          ],
          "code": {
            "file": "app.py",
            "start": 70,
            "hl": [
              3,
              4,
              8
            ],
            "lines": [
              "def hitung_kasir(menu, qty):",
              "    subtotal = HARGA_MENU[menu] * qty",
              "    if qty >= 5:",
              "        subtotal *= 0.9",
              "    total = int(round(subtotal))",
              "    if total >= 150000: return total, \"Order Besar (VIP)\", \"#DC2626\"",
              "    elif total >= 50000: return total, \"Order Sedang\", \"#FACC15\""
            ]
          }
        },
        {
          "stage": "Tahap 2 • Mengapa Memakai int(round(subtotal)) Setelah Perkalian 0.9",
          "q": "Apa alasan menulis `total = int(round(subtotal))` sesudah mengalikan `0.9` di Python?",
          "opts": [
            "Karena perkalian dengan float `0.9` mengubah hasil menjadi tipe `float` (misal `81000.0`); `round` lalu `int` menjadikannya bilangan bulat rupiah bersih tanpa koma!",
            "Supaya harga dikali 10",
            "Karena Python tidak bisa mengalikan float",
            "Agar hasilnya jadi string teks"
          ],
          "ans": 0,
          "right": "Di Python `int * 0.9` selalu menghasilkan `float` (dan kadang muncul pecahan `.00000001` floating-point); `int(round(...))` membungkusnya jadi integer rupiah rapi.",
          "wrong": [
            "",
            "Tidak dikali 10.",
            "Bisa mengalikan float, hasilnya float.",
            "Hasil `int(...)` adalah integer."
          ],
          "code": {
            "file": "app.py",
            "start": 72,
            "hl": [
              3
            ],
            "lines": [
              "if qty >= 5:",
              "    subtotal *= 0.9",
              "total = int(round(subtotal))"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Whitelist Menu & Metode Bayar",
          "q": "Jika terdapat 2 dropdown (`menu` dan `metode`), mengapa validasi menulis `if menu not in HARGA_MENU or metode not in ('Tunai', 'QRIS', 'Transfer'):`?",
          "opts": [
            "Memastikan menu ada di kamus `HARGA_MENU` (cegah `KeyError`) SEKALIGUS memastikan metode bayar benar-benar dipilih",
            "Supaya pembeli hanya boleh bayar Tunai",
            "Agar diskon hilang saat pakai QRIS",
            "Untuk menghapus menu di DB"
          ],
          "ans": 0,
          "right": "Cek `menu not in HARGA_MENU` sangat penting agar lookup `HARGA_MENU[menu]` pada baris berikutnya tidak pernah crash.",
          "wrong": [
            "",
            "QRIS dan Transfer juga sah.",
            "Diskon bergantung `qty >= 5`, bukan metode bayar.",
            "Hanya mengecek validitas pilihan."
          ],
          "code": {
            "file": "app.py",
            "start": 91,
            "hl": [
              1,
              2
            ],
            "lines": [
              "if menu not in HARGA_MENU or metode not in (\"Tunai\", \"QRIS\", \"Transfer\"):",
              "    return None, \"Menu dan metode bayar wajib dipilih!\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Batas Jumlah Porsi 1-100",
          "q": "Pembeli tidak sengaja mengetik `jumlah = '0'` atau `'250'`. Apa pesan yang dikembalikan `proses_input()`?",
          "opts": [
            "'Jumlah porsi harus bilangan bulat 1 - 100!' dan perintah INSERT tidak dijalankan",
            "Disimpan dengan total = 0",
            "Otomatis diubah jadi 1 porsi",
            "Error 404 Not Found"
          ],
          "ans": 0,
          "right": "Validasi `1 <= qty <= 100` menghentikan pemesanan tidak masuk akal di level server.",
          "wrong": [
            "",
            "Tidak tersimpan sama sekali.",
            "User diminta mengisi ulang jumlah porsi.",
            "Route `/add` tetap ada (bukan 404)."
          ],
          "code": {
            "file": "app.py",
            "start": 94,
            "hl": [
              2,
              3
            ],
            "lines": [
              "qty = int(qty_s)",
              "if not (1 <= qty <= 100):",
              "    return None, \"Jumlah porsi harus bilangan bulat 1 - 100!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Ringkasan Total Omzet Kantin (COALESCE SUM)",
          "q": "Pada kotak ringkasan atas di halaman `'/'`, query `SELECT COALESCE(SUM(total), 0) FROM penjualan` menghasilkan...",
          "opts": [
            "Total seluruh uang penjualan kantin dalam rupiah (dan `0` jika belum ada penjualan)",
            "Jumlah porsi terjual",
            "Banyaknya transaksi Order Besar",
            "Harga menu termahal"
          ],
          "ans": 0,
          "right": "`SUM(total)` menjumlahkan kolom `total` seluruh baris transaksi kantin.",
          "wrong": [
            "",
            "Jumlah porsi adalah `SUM(jumlah)`.",
            "Order Besar adalah `COUNT(*) WHERE ...`.",
            "Menu termahal adalah `MAX(total)`."
          ],
          "code": {
            "file": "app.py",
            "start": 113,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COALESCE(SUM(total), 0) FROM penjualan\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Mencari Nama Pembeli atau Menu",
          "q": "Di kasir kantin, ketik `'Soto'` pada bar Search dan `'Soto Kampus'` tampil semua. Query SQL apa yang bekerja di balik layar?",
          "opts": [
            "SELECT * FROM penjualan WHERE pembeli LIKE ? OR menu LIKE ? ORDER BY id DESC",
            "SELECT * FROM penjualan WHERE metode = ?",
            "SELECT COUNT(*) FROM penjualan",
            "UPDATE penjualan SET menu = ?"
          ],
          "ans": 0,
          "right": "Mencocokkan `%Soto%` terhadap kolom `pembeli` maupun `menu` pakai operator `LIKE`.",
          "wrong": [
            "",
            "Bukan filter metode bayar.",
            "Itu ringkasan.",
            "Search hanya membaca (SELECT)."
          ],
          "code": {
            "file": "app.py",
            "start": 109,
            "hl": [
              2
            ],
            "lines": [
              "if q:",
              "    rows = conn.execute(\"SELECT * FROM penjualan WHERE pembeli LIKE ? OR menu LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Edit Porsi Menghitung Ulang Diskon & Total",
          "q": "Jika transaksi `4` porsi Paket Kopi (`72.000`, tanpa diskon) di-edit di `/edit/1` menjadi `5` porsi (`90.000 * 0.9 = 81.000`), apa yang otomatis berubah?",
          "opts": [
            "Kolom `total` ter-update menjadi `81000` (karena `qty >= 5` sekarang True!) melalui `proses_input()` di route `/edit/<id>`",
            "Total tetap 90000 tanpa diskon",
            "Harus hapus transaksi lalu buat baru",
            "HTML melarang edit jumlah porsi"
          ],
          "ans": 0,
          "right": "Memanggil `proses_input()` di `/edit` membuat diskon 10% otomatis aktif saat jumlah porsi naik menjadi >= 5, dan langsung mati jika turun < 5!",
          "wrong": [
            "",
            "Diskon langsung terhitung otomatis.",
            "Langsung ter-update via `UPDATE penjualan SET ...`.",
            "Input jumlah bisa di-edit bebas 1-100."
          ],
          "code": {
            "file": "app.py",
            "start": 145,
            "hl": [
              2,
              3
            ],
            "lines": [
              "data, error = proses_input(existing=row)",
              "conn.execute(\"UPDATE penjualan SET pembeli=?, menu=?, jumlah=?, metode=?, total=?, kategori=?, warna=? WHERE id=?\", (*data, id))"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Menambah Menu Baru Saat Ujian",
          "q": "Saat penguji meminta: *'Tambahkan menu Es Teh Manis seharga Rp 5.000!'*, di file mana saja kamu harus menambahkannya?",
          "opts": [
            "Tambahkan `'Es Teh Manis': 5000` ke dictionary `HARGA_MENU` di `app.py`, lalu tambahkan `<option value='Es Teh Manis'>` di `add.html` dan `edit.html`!",
            "Cukup di `add.html` saja",
            "Cukup di `style.css`",
            "Hapus file `app.py`"
          ],
          "ans": 0,
          "right": "Karena validasi menu mengecek `if menu not in HARGA_MENU`, menambahkan ke `HARGA_MENU` otomatis membuka akses validasi SEKALIGUS mendaftarkan harganya!",
          "wrong": [
            "",
            "Kalau hanya di HTML, Python akan menolaknya saat dicek `not in HARGA_MENU`.",
            "`style.css` cuma untuk gaya.",
            "Tetap edit `app.py` & templates."
          ],
          "code": {
            "file": "app.py",
            "start": 63,
            "hl": [
              1,
              5
            ],
            "lines": [
              "HARGA_MENU = {",
              "    \"Nasi Ayam Geprek\": 15000,",
              "    \"Soto Kampus\": 12000,",
              "    \"Mie Goreng Spesial\": 13000,",
              "    \"Paket Kopi\": 18000,",
              "}"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Mengapa Order Besar Berwarna Merah (#DC2626)",
          "q": "Pada `hitung_kasir()`, transaksi >= Rp 150.000 memakai `'#DC2626'` (`.badge-red`) sebagai penanda visual. Di HTML, kode warna hex di kolom `warna` dibandingkan dengan Jinja2 pada file...",
          "opts": [
            "`templates/index.html` untuk memilih class `.badge-red`, `.badge-yellow`, atau `.badge-green`",
            "`templates/add.html` saja",
            "`static/style.css` memakai `{% if %}`",
            "`init_db()`"
          ],
          "ans": 0,
          "right": "File `.css` tidak membaca Jinja2 `{% if %}`; logika penentu class `.badge-*` ditulis di `templates/index.html`.",
          "wrong": [
            "",
            "`add.html` hanya form tambah.",
            "File CSS statis murni CSS tanpa Jinja2.",
            "`init_db()` hanya bikin tabel."
          ],
          "code": {
            "file": "templates/index.html",
            "start": 27,
            "hl": [
              1
            ],
            "lines": [
              "<td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.kategori }}</span></td>"
            ]
          }
        }
      ]
    },
    {
      "id": "absensi",
      "num": 22,
      "badge": "KASUS #22 • FOLDER 22 (SP TELAT & FILTER)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/22 Absensi dan Kedisiplinan Karyawan",
      "title": "Absensi & Kedisiplinan Karyawan",
      "source": "Absensi & Kedisiplinan",
      "color": "#be123c",
      "targetMin": 35,
      "story": "Bagian SDM ingin mencatat kehadiran karyawan harian berdasarkan jumlah menit keterlambatan untuk mengklasifikasikan kategori sanksi secara bertingkat warna, serta memudahkan HR memfilter pegawai yang sering terlambat berat.",
      "schema": "CREATE TABLE IF NOT EXISTS kehadiran (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama TEXT NOT NULL,\n    divisi TEXT NOT NULL,\n    tanggal TEXT NOT NULL,\n    menit_telat INTEGER NOT NULL,\n    status_hadir TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama Karyawan (text tanpa angka), 2) Divisi (dropdown),",
        "3) Tanggal Hadir (<input type='date'>), 4) Menit Terlambat (0 - 300) Rancang evaluasi_disiplin(menit) -> (status_hadir, warna):",
        "**Aturan:** 1. menit >= 30 -> ('Terlambat Berat (SP)', '#DC2626')",
        "**Aturan:** 2. 10 <= menit <= 29 -> ('Terlambat Ringan', '#FACC15')",
        "**Aturan:** 3. else -> ('Tepat Waktu', '#16A34A')",
        "- Nama wajib isi tanpa angka; divisi dipilih; tanggal diisi; menit bulat 0-300.",
        "- Sediakan tombol filter status (?filter=...), Search nama (?q=...), Edit, Hapus."
      ],
      "steps": [
        "Tahap 1 — Buka folder `22 Absensi dan Kedisiplinan Karyawan`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `kehadiran`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def evaluasi_disiplin(menit):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=` + Filter `?filter=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"absensi.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS kehadiran (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            nama TEXT NOT NULL,\n            divisi TEXT NOT NULL,\n            tanggal TEXT NOT NULL,\n            menit_telat INTEGER NOT NULL,\n            status_hadir TEXT NOT NULL,\n            warna TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef evaluasi_disiplin(menit):\n    if menit >= 30:\n        return \"Terlambat Berat (SP)\", \"#DC2626\"\n    elif 10 <= menit <= 29:\n        return \"Terlambat Ringan\", \"#FACC15\"\n    else:\n        return \"Tepat Waktu\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        nama = request.form.get(\"nama\", \"\").strip()\n        divisi = request.form.get(\"divisi\", \"\").strip()\n        tanggal = request.form.get(\"tanggal\", \"\").strip()\n        mnt_s = request.form.get(\"menit_telat\", \"\").strip()\n\n        if not nama or any(c.isdigit() for c in nama) or not tanggal:\n            return None, \"Nama (tanpa angka) dan tanggal wajib diisi!\"\n        if divisi not in (\"IT Support\", \"Akademik\", \"Keuangan\", \"Kebersihan\"):\n            return None, \"Divisi wajib dipilih!\"\n        try:\n            menit_telat = int(mnt_s)\n            if not (0 <= menit_telat <= 300):\n                return None, \"Menit terlambat harus bilangan bulat 0 - 300!\"\n        except ValueError:\n            return None, \"Menit terlambat harus bilangan bulat!\"\n\n        status_hadir, warna = evaluasi_disiplin(menit_telat)\n        return (nama, divisi, tanggal, menit_telat, status_hadir, warna), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    flt = request.args.get(\"filter\", \"\").strip()\n    if flt in ('Terlambat Berat (SP)', 'Terlambat Ringan', 'Tepat Waktu'):\n        rows = conn.execute(\"SELECT * FROM kehadiran WHERE status_hadir = ? ORDER BY id DESC\", (flt,)).fetchall()\n    elif q:\n        rows = conn.execute(\"SELECT * FROM kehadiran WHERE nama LIKE ? OR divisi LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM kehadiran ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM kehadiran WHERE status_hadir = 'Terlambat Berat (SP)'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan, flt=flt)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO kehadiran (nama, divisi, tanggal, menit_telat, status_hadir, warna) VALUES (?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM kehadiran WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE kehadiran SET nama = ?, divisi = ?, tanggal = ?, menit_telat = ?, status_hadir = ?, warna = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM kehadiran WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.nama }}</td><td>{{ r.divisi }}</td><td>{{ r.tanggal }}</td><td>{{ r.menit_telat }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.status_hadir }}</span></td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"7\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Nama Karyawan:</label>\n        <input type=\"text\" name=\"nama\" value=\"{{ form.get('nama', '') }}\" placeholder=\"Tanpa angka\" required>\n        <label>Divisi:</label>\n        <select name=\"divisi\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"IT Support\" {% if (form.get(\"divisi\")) == 'IT Support' %}selected{% endif %}>IT Support</option>\n            <option value=\"Akademik\" {% if (form.get(\"divisi\")) == 'Akademik' %}selected{% endif %}>Akademik</option>\n            <option value=\"Keuangan\" {% if (form.get(\"divisi\")) == 'Keuangan' %}selected{% endif %}>Keuangan</option>\n            <option value=\"Kebersihan\" {% if (form.get(\"divisi\")) == 'Kebersihan' %}selected{% endif %}>Kebersihan</option>\n        </select>\n        <label>Tanggal Hadir:</label>\n        <input type=\"date\" name=\"tanggal\" value=\"{{ form.get('tanggal', '') }}\" required>\n        <label>Menit Telat (0-300):</label>\n        <input type=\"number\" name=\"menit_telat\" value=\"{{ form.get('menit_telat', '') }}\" min=\"0\" max=\"300\" required>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"divisi\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"IT Support\" {% if (row.divisi) == 'IT Support' %}selected{% endif %}>IT Support</option>\n            <option value=\"Akademik\" {% if (row.divisi) == 'Akademik' %}selected{% endif %}>Akademik</option>\n            <option value=\"Keuangan\" {% if (row.divisi) == 'Keuangan' %}selected{% endif %}>Keuangan</option>\n            <option value=\"Kebersihan\" {% if (row.divisi) == 'Kebersihan' %}selected{% endif %}>Kebersihan</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 1 • Skema Absensi Karyawan",
          "q": "Pada kasus Absensi Karyawan (`absensi.db`), kolom `menit_telat` memakai tipe `INTEGER NOT NULL` dan `tanggal` memakai `TEXT NOT NULL`. Mengapa tanggal di SQLite umumnya disimpan sebagai `TEXT`?",
          "opts": [
            "Karena input `<input type='date'>` HTML mengirim format standar string ISO `'2026-12-30'` yang ringan disimpan & mudah ditampilkan sebagai `TEXT` di SQLite",
            "Karena SQLite tidak mendukung huruf sama sekali",
            "Supaya `menit_telat` jadi teks",
            "Karena tanggal wajib berupa integer 1-30"
          ],
          "ans": 0,
          "right": "SQLite tidak memiliki tipe `DATE` khusus; format string `'YYYY-MM-DD'` disimpan bersih di kolom `TEXT`.",
          "wrong": [
            "",
            "SQLite mendukung TEXT dan INTEGER.",
            "`menit_telat` tetap INTEGER.",
            "Format tanggal lengkap `YYYY-MM-DD` memakai `-`."
          ],
          "code": {
            "file": "app.py",
            "start": 46,
            "hl": [
              3,
              4
            ],
            "lines": [
              "CREATE TABLE IF NOT EXISTS kehadiran (",
              "    id INTEGER PRIMARY KEY AUTOINCREMENT, nama TEXT NOT NULL,",
              "    divisi TEXT NOT NULL, tanggal TEXT NOT NULL, menit_telat INTEGER NOT NULL,",
              "    status_hadir TEXT NOT NULL, warna TEXT NOT NULL )"
            ]
          }
        },
        {
          "stage": "Tahap 2 • Aturan Disiplin Karyawan",
          "q": "Karyawan hadir terlambat tepat `10` menit (`menit = 10`). Nilai kembalian `evaluasi_disiplin(10)` adalah...",
          "opts": [
            "('Terlambat Ringan', '#FACC15')",
            "('Tepat Waktu', '#16A34A')",
            "('Terlambat Berat (SP)', '#DC2626')",
            "Ditolak validasi"
          ],
          "ans": 0,
          "right": "Kondisi `elif 10 <= menit <= 29:` bernilai True pada batas bawah inklusif `10` -> kuning `'Terlambat Ringan'`!",
          "wrong": [
            "",
            "< 10 menit (0..9) baru Tepat Waktu.",
            ">= 30 menit baru Terlambat Berat (SP).",
            "10 masuk rentang 0-300."
          ],
          "code": {
            "file": "app.py",
            "start": 62,
            "hl": [
              3
            ],
            "lines": [
              "def evaluasi_disiplin(menit):",
              "    if menit >= 30: return \"Terlambat Berat (SP)\", \"#DC2626\"",
              "    elif 10 <= menit <= 29: return \"Terlambat Ringan\", \"#FACC15\"",
              "    return \"Tepat Waktu\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 2 • Kehadiran Tepat Waktu (0 Menit Telat)",
          "q": "Karyawan datang sebelum jam masuk sehingga mencatat `menit_telat = 0`. Apakah cabang `if-elif-else` menanganinya?",
          "opts": [
            "Masuk cabang `else` mengembalikan `('Tepat Waktu', '#16A34A')` setelah lolos validasi `0 <= menit <= 300`",
            "Gagal validasi karena 0 dianggap kosong",
            "Masuk cabang kuning",
            "Error ValueError"
          ],
          "ans": 0,
          "right": "Karena validasi mengecek `except ValueError:` (bukan `if not menit:` — angka 0 falsy!), integer `0` tetap diproses aman hingga cabang `else`!",
          "wrong": [
            "",
            "Perbedaan penting: string `'0'` non-kosong dan `int('0') == 0` lolos `0 <= menit <= 300`.",
            "10 <= 0 False.",
            "`int('0')` tidak memicu ValueError."
          ],
          "code": {
            "file": "app.py",
            "start": 82,
            "hl": [
              2,
              3
            ],
            "lines": [
              "menit = int(m_s)",
              "if not (0 <= menit <= 300):",
              "    return None, \"Menit terlambat harus bilangan bulat 0 - 300!\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi Nama Karyawan Tanpa Angka",
          "q": "HRD salah mengetik nama `'Andi88'`. Baris kode mana yang langsung memblokir input sebelum disimpan ke `absensi.db`?",
          "opts": [
            "`if not nama or any(c.isdigit() for c in nama) or not tgl:`",
            "`if divisi not in (...):`",
            "`conn.commit()`",
            "`ORDER BY id DESC`"
          ],
          "ans": 0,
          "right": "`any(c.isdigit() for c in nama)` mengembalikan True begitu menemukan angka `'8'` di `'Andi88'`.",
          "wrong": [
            "",
            "Itu cek dropdown divisi.",
            "Hanya mengunci transaksi yang sudah valid.",
            "Hanya mengurutkan baris SELECT."
          ],
          "code": {
            "file": "app.py",
            "start": 77,
            "hl": [
              1,
              2
            ],
            "lines": [
              "if not nama or any(c.isdigit() for c in nama) or not tgl:",
              "    return None, \"Nama (tanpa angka) dan tanggal wajib diisi!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Filter Status Kedisiplinan",
          "q": "Manajer ingin melihat daftar semua karyawan yang terkena SP (`/?filter=Terlambat+Berat+(SP)`). Query mana yang dijalankan `index()`?",
          "opts": [
            "SELECT * FROM kehadiran WHERE status_hadir = ? ORDER BY id DESC",
            "SELECT * FROM kehadiran WHERE nama LIKE ? OR divisi LIKE ?",
            "SELECT COUNT(*) FROM kehadiran",
            "DELETE FROM kehadiran WHERE status_hadir = ?"
          ],
          "ans": 0,
          "right": "Parameter `filter` dicocokkan ke daftar status kedisiplinan lalu difilter menggunakan `WHERE status_hadir = ?`.",
          "wrong": [
            "",
            "Itu query untuk pencarian teks `?q=`.",
            "Itu untuk angka banner ringkasan.",
            "Filter cuma membaca tabel."
          ],
          "code": {
            "file": "app.py",
            "start": 98,
            "hl": [
              2,
              3
            ],
            "lines": [
              "if flt in ('Terlambat Berat (SP)', 'Terlambat Ringan', 'Tepat Waktu'):",
              "    rows = conn.execute(\"SELECT * FROM kehadiran WHERE status_hadir = ? ORDER BY id DESC\", (flt,)).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Pencarian Nama atau Divisi",
          "q": "Jika HRD mengetik `'IT'` pada bar Search, mengapa seluruh catatan absensi divisi IT tampil?",
          "opts": [
            "Karena query pencarian mencari di kolom `nama` dan `divisi`: `WHERE nama LIKE ? OR divisi LIKE ?`",
            "Karena `divisi` adalah filter tombol",
            "Karena `ORDER BY` mengurutkan divisi",
            "Karena semua karyawan bernama IT"
          ],
          "ans": 0,
          "right": "Satu input pencarian `?q=` sekaligus mengecek nama karyawan maupun nama divisinya.",
          "wrong": [
            "",
            "Tombol filter memfilter `status_hadir`.",
            "Urutan berdasarkan `id DESC`.",
            "Bisa cocok ke kolom `divisi` berkat `OR divisi LIKE ?`."
          ],
          "code": {
            "file": "app.py",
            "start": 100,
            "hl": [
              2
            ],
            "lines": [
              "elif q:",
              "    rows = conn.execute(\"SELECT * FROM kehadiran WHERE nama LIKE ? OR divisi LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Ringkasan Total Terlambat Berat (SP)",
          "q": "Apa fungsi baris `ringkasan = conn.execute(\"SELECT COUNT(*) FROM kehadiran WHERE status_hadir = 'Terlambat Berat (SP)'\").fetchone()[0]`?",
          "opts": [
            "Menghitung berapa kali kejadian keterlambatan berat (>= 30 menit) untuk ditampilkan di bagian ringkasan atas",
            "Menjumlahkan total menit telat",
            "Mengubah status menjadi SP otomatis",
            "Menghapus karyawan yang terkena SP"
          ],
          "ans": 0,
          "right": "Menampilkan statistik jumlah kasus pelanggaran berat langsung di atas tabel.",
          "wrong": [
            "",
            "Total menit itu `SUM(menit_telat)`.",
            "SELECT hanya membaca.",
            "Tidak menghapus baris."
          ],
          "code": {
            "file": "app.py",
            "start": 104,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COUNT(*) FROM kehadiran WHERE status_hadir = 'Terlambat Berat (SP)'\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Edit Koreksi Menit Terlambat",
          "q": "Karena mesin fingerprint sempat error, menit terlambat seorang staf dikoreksi di `/edit/1` dari `35` menit jadi `5` menit. Apa yang terjadi sesudah klik Simpan?",
          "opts": [
            "`proses_input()` menghitung ulang `evaluasi_disiplin(5)` -> status berubah dari merah `'Terlambat Berat (SP)'` menjadi hijau `'Tepat Waktu'` via `UPDATE`",
            "Hanya angkanya yang berubah, warna tetap merah",
            "Membuat baris duplikat baru",
            "Error karena status SP tidak boleh di-edit"
          ],
          "ans": 0,
          "right": "Karena kolom `status_hadir` dan `warna` ikut di-update saat `POST /edit/<id>`, perubahan menit otomatis menghapus label SP!",
          "wrong": [
            "",
            "Status dan warna ikut dihitung ulang & disimpan.",
            "`UPDATE` mengubah baris ID tersebut.",
            "Semua kolom input bisa di-edit."
          ],
          "code": {
            "file": "app.py",
            "start": 138,
            "hl": [
              2,
              3
            ],
            "lines": [
              "data, error = proses_input(existing=row)",
              "conn.execute(\"UPDATE kehadiran SET nama=?, divisi=?, tanggal=?, menit_telat=?, status_hadir=?, warna=? WHERE id=?\", (*data, id))"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Penanganan Input Desimal pada Menit Telat",
          "q": "User mengetik `menit_telat = '15.5'`. Mengapa program menolak dengan pesan `'Menit terlambat harus bilangan bulat!'`?",
          "opts": [
            "Karena `int('15.5')` gagal di Python dan langsung ditangkap oleh blok `except ValueError:`",
            "Karena 15.5 > 300",
            "Karena SQLite menolak titik",
            "Karena ada `.replace(',', '.')`"
          ],
          "ans": 0,
          "right": "Di Python, fungsi `int()` tidak mengonversi string berisi titik desimal — langsung memicu `ValueError`.",
          "wrong": [
            "",
            "15.5 bukan ditolak oleh batas 300, melainkan oleh `int()`.",
            "Kegagalan terjadi saat parsing `int()` di Python.",
            "Kolom menit_telat sengaja memakai `int()`, bukan `float()`."
          ],
          "code": {
            "file": "app.py",
            "start": 81,
            "hl": [
              1,
              4,
              5
            ],
            "lines": [
              "try:",
              "    menit = int(m_s)",
              "    if not (0 <= menit <= 300): ...",
              "except ValueError:",
              "    return None, \"Menit terlambat harus bilangan bulat!\""
            ]
          }
        },
        {
          "stage": "Tahap 5 • Mempertahankan Tanggal Lama di edit.html",
          "q": "Pada `templates/edit.html`, input bertipe `<input type='date'>` tetap menampilkan tanggal sebelumnya saat dibuka karena...",
          "opts": [
            "Atribut `value=\"{{ request.form.get('tanggal', row.tanggal) }}\"` mencetak string `'YYYY-MM-DD'` ke elemen input date",
            "SQLite otomatis mengisi calendar browser",
            "Dari CSS `style.css`",
            "Karena `required` diisi oleh Flask"
          ],
          "ans": 0,
          "right": "Format string `YYYY-MM-DD` dari kolom `TEXT` SQLite langsung dikenali oleh `<input type='date'>` HTML5 saat ditempel di `value=`.",
          "wrong": [
            "",
            "Harus dikirim lewat `value=` di Jinja2.",
            "CSS tidak mengisi tanggal.",
            "`required` hanya mewajibkan isi form."
          ],
          "code": {
            "file": "templates/edit.html",
            "start": 22,
            "hl": [
              1
            ],
            "lines": [
              "<input type=\"date\" name=\"tanggal\" value=\"{{ request.form.get('tanggal', row.tanggal) }}\" required>"
            ]
          }
        }
      ]
    },
    {
      "id": "cuaca",
      "num": 23,
      "badge": "KASUS #23 • FOLDER 23 (IOT AQI & FILTER)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/23 Deteksi Cuaca dan Kualitas Udara IoT",
      "title": "Monitoring Kualitas Udara IoT (AQI)",
      "source": "Monitoring Kualitas Udara",
      "color": "#0d9488",
      "targetMin": 35,
      "story": "Pengembangan modul IoT Raspberry Pi: mencatat hasil bacaan sensor kualitas udara (Air Quality Index / AQI) dan kecepatan angin di titik lingkungan kampus, menilai status kesehatan udara bertingkat warna, dan memfilter per area sensor.",
      "schema": "CREATE TABLE IF NOT EXISTS udara_iot (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    node_sensor TEXT NOT NULL,\n    area TEXT NOT NULL,\n    aqi INTEGER NOT NULL,\n    angin REAL NOT NULL,\n    status_udara TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      "reqs": [
        "1) Kode Node Sensor, 2) Area Kampus (dropdown),",
        "3) Skor AQI (0 - 500 bulat), 4) Kecepatan Angin km/jam (0 - 150 desimal) Rancang evaluasi_aqi(aqi, angin) -> (status_udara, warna):",
        "**Aturan:** 1. aqi >= 151 -> ('Tidak Sehat (Bahaya)', '#DC2626')",
        "**Aturan:** 2. 51 <= aqi <= 150 -> ('Sedang (Sensitif)', '#FACC15')",
        "**Aturan:** 3. else -> ('Udara Baik / Sehat', '#16A34A')",
        "- Node sensor tidak kosong; area dipilih; AQI bulat 0-500; angin float 0-150.",
        "- Sediakan tombol filter area (?filter=...), Search node (?q=...), Edit, Hapus."
      ],
      "steps": [
        "Tahap 1 — Buka folder `23 Deteksi Cuaca dan Kualitas Udara IoT`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `udara_iot`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def evaluasi_aqi(aqi, angin):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=` + Filter `?filter=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"kualitas_udara.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS udara_iot (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            node_sensor TEXT NOT NULL,\n            area TEXT NOT NULL,\n            aqi INTEGER NOT NULL,\n            angin REAL NOT NULL,\n            status_udara TEXT NOT NULL,\n            warna TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef evaluasi_aqi(aqi, angin):\n    if aqi >= 151:\n        return \"Tidak Sehat (Bahaya)\", \"#DC2626\"\n    elif 51 <= aqi <= 150:\n        return \"Sedang (Sensitif)\", \"#FACC15\"\n    else:\n        return \"Udara Baik / Sehat\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        node_sensor = request.form.get(\"node_sensor\", \"\").strip().upper()\n        area = request.form.get(\"area\", \"\").strip()\n        aqi_s = request.form.get(\"aqi\", \"\").strip()\n        ang_s = request.form.get(\"angin\", \"\").strip().replace(\",\", \".\")\n\n        if not node_sensor:\n            return None, \"Kode sensor node wajib diisi!\"\n        if area not in (\"Gerbang Depan\", \"Parkiran Motor\", \"Taman Kampus\", \"Area Bengkel\"):\n            return None, \"Area kampus wajib dipilih!\"\n        try:\n            aqi = int(aqi_s); angin = float(ang_s)\n            if not (0 <= aqi <= 500) or not (0 <= angin <= 150):\n                return None, \"AQI (0-500) dan Kecepatan angin (0-150) harus valid!\"\n        except ValueError:\n            return None, \"AQI dan Kecepatan angin harus angka valid!\"\n\n        status_udara, warna = evaluasi_aqi(aqi, angin)\n        return (node_sensor, area, aqi, angin, status_udara, warna), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    flt = request.args.get(\"filter\", \"\").strip()\n    if flt in ('Gerbang Depan', 'Parkiran Motor', 'Taman Kampus', 'Area Bengkel'):\n        rows = conn.execute(\"SELECT * FROM udara_iot WHERE area = ? ORDER BY id DESC\", (flt,)).fetchall()\n    elif q:\n        rows = conn.execute(\"SELECT * FROM udara_iot WHERE node_sensor LIKE ? OR area LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM udara_iot ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM udara_iot WHERE status_udara = 'Tidak Sehat (Bahaya)'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan, flt=flt)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO udara_iot (node_sensor, area, aqi, angin, status_udara, warna) VALUES (?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM udara_iot WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE udara_iot SET node_sensor = ?, area = ?, aqi = ?, angin = ?, status_udara = ?, warna = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM udara_iot WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.node_sensor }}</td><td>{{ r.area }}</td><td>{{ r.aqi }}</td><td>{{ r.angin }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.status_udara }}</span></td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"7\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Kode Sensor Node:</label>\n        <input type=\"text\" name=\"node_sensor\" value=\"{{ form.get('node_sensor', '') }}\" placeholder=\"Contoh: NODE-01\" required>\n        <label>Area Kampus:</label>\n        <select name=\"area\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Gerbang Depan\" {% if (form.get(\"area\")) == 'Gerbang Depan' %}selected{% endif %}>Gerbang Depan</option>\n            <option value=\"Parkiran Motor\" {% if (form.get(\"area\")) == 'Parkiran Motor' %}selected{% endif %}>Parkiran Motor</option>\n            <option value=\"Taman Kampus\" {% if (form.get(\"area\")) == 'Taman Kampus' %}selected{% endif %}>Taman Kampus</option>\n            <option value=\"Area Bengkel\" {% if (form.get(\"area\")) == 'Area Bengkel' %}selected{% endif %}>Area Bengkel</option>\n        </select>\n        <label>Skor AQI (0-500):</label>\n        <input type=\"number\" name=\"aqi\" value=\"{{ form.get('aqi', '') }}\" min=\"0\" max=\"500\" required>\n        <label>Kecepatan Angin (0-150):</label>\n        <input type=\"text\" name=\"angin\" value=\"{{ form.get('angin', '') }}\" placeholder=\"Contoh: 12.5\" required>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"area\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Gerbang Depan\" {% if (row.area) == 'Gerbang Depan' %}selected{% endif %}>Gerbang Depan</option>\n            <option value=\"Parkiran Motor\" {% if (row.area) == 'Parkiran Motor' %}selected{% endif %}>Parkiran Motor</option>\n            <option value=\"Taman Kampus\" {% if (row.area) == 'Taman Kampus' %}selected{% endif %}>Taman Kampus</option>\n            <option value=\"Area Bengkel\" {% if (row.area) == 'Area Bengkel' %}selected{% endif %}>Area Bengkel</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 1 • Skema Stasiun Udara IoT",
          "q": "Pada tabel `udara_iot` (`kualitas_udara.db`), kolom `aqi` memakai `INTEGER` sedangkan `angin` memakai `REAL`. Apa alasannya?",
          "opts": [
            "Skor indeks AQI selalu bilangan bulat `0-500`, sedangkan kecepatan angin (km/jam) bisa berupa pecahan desimal misal `12.4`",
            "Agar angin bisa diisi huruf",
            "Karena AQI maksimal 10",
            "Supaya SQLite tidak butuh primary key"
          ],
          "ans": 0,
          "right": "Memilih `INTEGER` untuk nilai cacahan/indeks bulat dan `REAL` untuk pengukuran fisik kontinu adalah praktik desain skema SQLite yang tepat.",
          "wrong": [
            "",
            "Angin wajib angka float valid.",
            "AQI maksimal 500.",
            "Primary key `id` tetap wajib."
          ],
          "code": {
            "file": "app.py",
            "start": 46,
            "hl": [
              3,
              4
            ],
            "lines": [
              "CREATE TABLE IF NOT EXISTS udara_iot (",
              "    id INTEGER PRIMARY KEY AUTOINCREMENT, node_sensor TEXT NOT NULL,",
              "    area TEXT NOT NULL, aqi INTEGER NOT NULL, angin REAL NOT NULL,",
              "    status_udara TEXT NOT NULL, warna TEXT NOT NULL )"
            ]
          }
        },
        {
          "stage": "Tahap 2 • Klasifikasi AQI Sederhana 3 Tingkat",
          "q": "Jika sensor di `Parkiran Motor` membaca `aqi = 125` dan `angin = 8.5`, apa kembalian `evaluasi_aqi(125, 8.5)`?",
          "opts": [
            "('Sedang (Sensitif)', '#FACC15')",
            "('Tidak Sehat (Bahaya)', '#DC2626')",
            "('Udara Baik / Sehat', '#16A34A')",
            "Ditolak validasi"
          ],
          "ans": 0,
          "right": "Cabang 1 (`aqi >= 151`) False. Turun ke cabang 2 `elif 51 <= aqi <= 150:` (True karena `125` di rentang 51-150) -> `'Sedang (Sensitif)'` kuning!",
          "wrong": [
            "",
            ">= 151 baru Tidak Sehat.",
            "0-50 baru Udara Baik / Sehat.",
            "Angka 125 dan 8.5 valid."
          ],
          "code": {
            "file": "app.py",
            "start": 62,
            "hl": [
              3
            ],
            "lines": [
              "def evaluasi_aqi(aqi, angin):",
              "    if aqi >= 151: return \"Tidak Sehat (Bahaya)\", \"#DC2626\"",
              "    elif 51 <= aqi <= 150: return \"Sedang (Sensitif)\", \"#FACC15\"",
              "    return \"Udara Baik / Sehat\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi Batas AQI & Angin + Koma Desimal",
          "q": "Jika petugas mengetik `angin = '14,2'` dan `aqi = '501'`, mengapa penyimpanan gagal?",
          "opts": [
            "`angin` berhasil dikonversi jadi `14.2` (berkat `.replace(',', '.')`), tetapi `aqi = 501` melebihi batas `0 <= aqi <= 500`!",
            "Keduanya gagal di `ValueError`",
            "`14,2` menyebabkan `angin` gagal dulu",
            "Disimpan karena anginnya valid"
          ],
          "ans": 0,
          "right": "Setiap input angka diperiksa bersama-sama batas fisiknya (`0-500` untuk AQI, `0-150` untuk kecepatan angin) — jika satu salah, INSERT dibatalkan!",
          "wrong": [
            "",
            "501 valid `int()` tapi gagal di pengecekan rentang.",
            "`.replace(',', '.')` menyelamatkan `14,2`.",
            "Semua syarat harus lolos bersama."
          ],
          "code": {
            "file": "app.py",
            "start": 76,
            "hl": [
              2,
              3,
              4
            ],
            "lines": [
              "ang_s = request.form.get(\"angin\", \"\").strip().replace(\",\", \".\")",
              "aqi = int(aqi_s); angin = float(ang_s)",
              "if not (0 <= aqi <= 500) or not (0 <= angin <= 150):",
              "    return None, \"AQI (0-500) dan Kecepatan angin (0-150) harus valid!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Filter Berdasarkan Area Kampus",
          "q": "Berbeda dari kasus #17/#22 yang memfilter status hasil, kasus #23 memfilter kolom `area` (`Gerbang Depan`, `Parkiran Motor`, `Taman Kampus`, `Area Bengkel`). Bagaimana cara kerjanya?",
          "opts": [
            "Tombol `url_for('index', filter='Parkiran Motor')` memicu `SELECT * FROM udara_iot WHERE area = ? ORDER BY id DESC`",
            "Mencari lewat `WHERE status_udara = ?`",
            "Menghapus sensor area lain",
            "Mengubah nama node_sensor"
          ],
          "ans": 0,
          "right": "`filter_col` bisa dipasang pada kolom kategori mana saja di database — di kasus IoT ini dipasangkan pada `area` sensor.",
          "wrong": [
            "",
            "Di kasus #23 filter memakai kolom `area`.",
            "Hanya menampilkan data area tersebut.",
            "Tidak mengubah data."
          ],
          "code": {
            "file": "app.py",
            "start": 98,
            "hl": [
              2,
              3
            ],
            "lines": [
              "if flt in ('Gerbang Depan', 'Parkiran Motor', 'Taman Kampus', 'Area Bengkel'):",
              "    rows = conn.execute(\"SELECT * FROM udara_iot WHERE area = ? ORDER BY id DESC\", (flt,)).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Ringkasan Area Kualitas Udara Berbahaya",
          "q": "Angka statistik `'Area Kualitas Udara Berbahaya'` di `index()` dihitung melalui...",
          "opts": [
            "`SELECT COUNT(*) FROM udara_iot WHERE status_udara = 'Tidak Sehat (Bahaya)'`",
            "`SELECT MAX(aqi) FROM udara_iot`",
            "`SELECT SUM(angin) FROM udara_iot`",
            "`SELECT COUNT(*) FROM udara_iot`"
          ],
          "ans": 0,
          "right": "Menghitung jumlah pembacaan log sensor yang berstatus zona merah `'Tidak Sehat (Bahaya)'`.",
          "wrong": [
            "",
            "Itu skor AQI tertinggi.",
            "Itu total kecepatan angin.",
            "Itu jumlah semua baris tanpa membedakan aman/bahaya."
          ],
          "code": {
            "file": "app.py",
            "start": 104,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COUNT(*) FROM udara_iot WHERE status_udara = 'Tidak Sehat (Bahaya)'\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Cek Kode Sensor Node Kosong",
          "q": "Jika kolom `node_sensor` hanya diisi spasi kosong `'   '`, bagaimana baris kode menahannya?",
          "opts": [
            "`.strip()` mengubah `'   '` jadi string kosong `''`, lalu `if not node:` langsung return pesan error",
            "SQLite menyimpannya sebagai `'NODE-0'`",
            "Browser tidak mengizinkan spasi",
            "Fungsi `evaluasi_aqi` yang menolak"
          ],
          "ans": 0,
          "right": "Pola `.strip()` + `if not node:` adalah standar anti-kosong di setiap route form Flask.",
          "wrong": [
            "",
            "Tidak ada nilai autofill SQLite.",
            "Ketik spasi bisa lolos atribut HTML `required`, makanya wajib `.strip()` di Python!",
            "Validasi berjalan sebelum `evaluasi_aqi`."
          ],
          "code": {
            "file": "app.py",
            "start": 74,
            "hl": [
              1,
              2
            ],
            "lines": [
              "node = request.form.get(\"node_sensor\", \"\").strip()",
              "if not node: return None, \"Kode sensor node wajib diisi!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Mencari Node atau Nama Area",
          "q": "Operator mengetik `'NODE-04'` di kotak pencarian. Baris SQLite mana yang memproses pencarian tersebut?",
          "opts": [
            "`SELECT * FROM udara_iot WHERE node_sensor LIKE ? OR area LIKE ? ORDER BY id DESC`",
            "`SELECT * FROM udara_iot WHERE area = ?`",
            "`DELETE FROM udara_iot WHERE node_sensor = ?`",
            "`UPDATE udara_iot SET area = ?`"
          ],
          "ans": 0,
          "right": "Parameter `q` dikirim lewat `?q=NODE-04` dan dicari ke kolom `node_sensor` maupun `area` memakai `LIKE`.",
          "wrong": [
            "",
            "Itu blok `filter` dropdown area.",
            "Bukan hapus.",
            "Bukan update."
          ],
          "code": {
            "file": "app.py",
            "start": 100,
            "hl": [
              2
            ],
            "lines": [
              "elif q:",
              "    rows = conn.execute(\"SELECT * FROM udara_iot WHERE node_sensor LIKE ? OR area LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Edit Angka AQI Memperbarui Status",
          "q": "Saat petugas mengoreksi pembacaan AQI di `/edit/1` dari `180` menjadi `40`, status pada baris itu otomatis menjadi `'Udara Baik / Sehat'` karena...",
          "opts": [
            "`edit()` memanggil `proses_input()` yang mengeksekusi ulang `evaluasi_aqi(40, ...)` sebelum `UPDATE`",
            "File `kualitas_udara.db` menghapus baris lama lalu buat baru",
            "Jinja2 menghitung ulang di browser",
            "CSS berubah warna tiap detik"
          ],
          "ans": 0,
          "right": "Logika 3 tingkat selalu dipanggil ulang saat Edit disubmit sehingga database tetap sinkron.",
          "wrong": [
            "",
            "Memakai `UPDATE ... WHERE id = ?`, ID tetap sama.",
            "Jinja2 cuma menampilkan nilai dari SQLite.",
            "CSS membaca class dari HTML hasil Jinja2."
          ],
          "code": {
            "file": "app.py",
            "start": 138,
            "hl": [
              2,
              3
            ],
            "lines": [
              "data, error = proses_input(existing=row)",
              "conn.execute(\"UPDATE udara_iot SET node_sensor=?, area=?, aqi=?, angin=?, status_udara=?, warna=? WHERE id=?\", (*data, id))"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Mengurutkan Data Terbaru Paling Atas",
          "q": "Kenapa di hampir semua query `SELECT` di `index()`, bagian akhirnya selalu diberi `ORDER BY id DESC`?",
          "opts": [
            "Supaya data pembacaan sensor terbaru yang barusan di-input langsung muncul di baris paling atas tabel!",
            "Supaya data lama dihapus otomatis",
            "Supaya angka AQI diurutkan dari terbesar",
            "Karena SQLite melarang SELECT tanpa DESC"
          ],
          "ans": 0,
          "right": "`id` bertambah otomatis (`1, 2, 3...`), sehingga mengurutkan `DESC` (besar ke kecil) otomatis menaruh data terbaru di baris ke-1.",
          "wrong": [
            "",
            "Data lama tetap tersimpan di bawahnya.",
            "Mengurutkan berdasarkan `id`, bukan `aqi`.",
            "Tanpa `ORDER BY` pun boleh, tapi data baru nongkrong di paling bawah."
          ],
          "code": {
            "file": "app.py",
            "start": 103,
            "hl": [
              1
            ],
            "lines": [
              "rows = conn.execute(\"SELECT * FROM udara_iot ORDER BY id DESC\").fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 3 • Memeriksa Tipe Dropdown Area Sebelum Simpan",
          "q": "Jika ada opsi area `'Gedung Pascasarjana'` dimasukkan lewat Inspect Element tetapi tidak ada di tuple validasi Python, apa yang terjadi?",
          "opts": [
            "Ditolak oleh `if area not in ('Gerbang Depan', 'Parkiran Motor', 'Taman Kampus', 'Area Bengkel'):` dengan pesan error!",
            "Otomatis tersimpan ke database",
            "Otomatis masuk filter Gerbang Depan",
            "Server mati"
          ],
          "ans": 0,
          "right": "Whitelist Python menjadi garis pertahanan terakhir terhadap manipulasi form HTML.",
          "wrong": [
            "",
            "Server tetap menolak opsi di luar whitelist.",
            "Tidak menebak area lain.",
            "Server hanya me-render ulang form beserta pesan error."
          ],
          "code": {
            "file": "app.py",
            "start": 79,
            "hl": [
              1,
              2
            ],
            "lines": [
              "if area not in (\"Gerbang Depan\", \"Parkiran Motor\", \"Taman Kampus\", \"Area Bengkel\"):",
              "    return None, \"Area kampus wajib dipilih!\""
            ]
          }
        }
      ]
    },
    {
      "id": "apotek",
      "num": 24,
      "badge": "KASUS #24 • FOLDER 24 (STOK & EXPIRED)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/24 Manajemen Stok Barang Apotek Klinik",
      "title": "Manajemen Stok Obat Apotek Klinik",
      "source": "Stok Barang Apotek Klinik",
      "color": "#15803d",
      "targetMin": 35,
      "story": "Apotek klinik kampus memerlukan web Flask + SQLite untuk mencatat jumlah stok obat & alat medis serta sisa hari menuju kedaluwarsa, agar apoteker langsung melihat peringatan obat kritis yang stoknya menipis atau mendekati expired.",
      "schema": "CREATE TABLE IF NOT EXISTS stok_obat (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama_obat TEXT NOT NULL,\n    kategori TEXT NOT NULL,\n    stok INTEGER NOT NULL,\n    sisa_hari INTEGER NOT NULL,\n    status_obat TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama Obat, 2) Kategori ('Analgesik', 'Antibiotik', 'Vitamin', 'Alat Medis'),",
        "3) Jumlah Stok (0-10000), 4) Sisa Hari Expired (0-1000) Rancang cek_status_obat(stok, sisa_hari) -> (status_obat, warna):",
        "**Aturan:** 1. stok < 10 or sisa_hari <= 30 -> ('Kritis / Segera Restock', '#DC2626')",
        "**Aturan:** 2. stok <= 30 or sisa_hari <= 90 -> ('Perlu Pantau', '#FACC15')",
        "**Aturan:** 3. else -> ('Stok Aman', '#16A34A')",
        "- Nama obat diisi; kategori dipilih; stok 0-10000 & sisa hari 0-1000 bulat.",
        "- Tampilkan total item obat Kritis, Search nama/kategori (?q=...), Edit, & Hapus."
      ],
      "steps": [
        "Tahap 1 — Buka folder `24 Manajemen Stok Barang Apotek Klinik`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `stok_obat`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def cek_status_obat(stok, sisa_hari):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"apotek_klinik.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS stok_obat (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            nama_obat TEXT NOT NULL,\n            kategori TEXT NOT NULL,\n            stok INTEGER NOT NULL,\n            sisa_hari INTEGER NOT NULL,\n            status_obat TEXT NOT NULL,\n            warna TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef cek_status_obat(stok, sisa_hari):\n    if stok < 10 or sisa_hari <= 30:\n        return \"Kritis / Segera Restock\", \"#DC2626\"\n    elif stok <= 30 or sisa_hari <= 90:\n        return \"Perlu Pantau\", \"#FACC15\"\n    else:\n        return \"Stok Aman\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        nama_obat = request.form.get(\"nama_obat\", \"\").strip()\n        kategori = request.form.get(\"kategori\", \"\").strip()\n        stk_s = request.form.get(\"stok\", \"\").strip()\n        hr_s = request.form.get(\"sisa_hari\", \"\").strip()\n\n        if not nama_obat:\n            return None, \"Nama obat tidak boleh kosong!\"\n        if kategori not in (\"Analgesik\", \"Antibiotik\", \"Vitamin\", \"Alat Medis\"):\n            return None, \"Kategori obat wajib dipilih!\"\n        try:\n            stok = int(stk_s); sisa_hari = int(hr_s)\n            if not (0 <= stok <= 10000) or not (0 <= sisa_hari <= 1000):\n                return None, \"Stok (0-10000) dan Sisa hari (0-1000) harus valid!\"\n        except ValueError:\n            return None, \"Stok dan Sisa hari harus bilangan bulat!\"\n\n        status_obat, warna = cek_status_obat(stok, sisa_hari)\n        return (nama_obat, kategori, stok, sisa_hari, status_obat, warna), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    if q:\n        rows = conn.execute(\"SELECT * FROM stok_obat WHERE nama_obat LIKE ? OR kategori LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM stok_obat ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM stok_obat WHERE status_obat = 'Kritis / Segera Restock'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO stok_obat (nama_obat, kategori, stok, sisa_hari, status_obat, warna) VALUES (?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM stok_obat WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE stok_obat SET nama_obat = ?, kategori = ?, stok = ?, sisa_hari = ?, status_obat = ?, warna = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM stok_obat WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.nama_obat }}</td><td>{{ r.kategori }}</td><td>{{ r.stok }}</td><td>{{ r.sisa_hari }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.status_obat }}</span></td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"7\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Nama Obat:</label>\n        <input type=\"text\" name=\"nama_obat\" value=\"{{ form.get('nama_obat', '') }}\" placeholder=\"Contoh: Paracetamol 500mg\" required>\n        <label>Kategori:</label>\n        <select name=\"kategori\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Analgesik\" {% if (form.get(\"kategori\")) == 'Analgesik' %}selected{% endif %}>Analgesik</option>\n            <option value=\"Antibiotik\" {% if (form.get(\"kategori\")) == 'Antibiotik' %}selected{% endif %}>Antibiotik</option>\n            <option value=\"Vitamin\" {% if (form.get(\"kategori\")) == 'Vitamin' %}selected{% endif %}>Vitamin</option>\n            <option value=\"Alat Medis\" {% if (form.get(\"kategori\")) == 'Alat Medis' %}selected{% endif %}>Alat Medis</option>\n        </select>\n        <label>Jumlah Stok (0-10000):</label>\n        <input type=\"number\" name=\"stok\" value=\"{{ form.get('stok', '') }}\" min=\"0\" max=\"10000\" required>\n        <label>Sisa Hari Expired (0-1000):</label>\n        <input type=\"number\" name=\"sisa_hari\" value=\"{{ form.get('sisa_hari', '') }}\" min=\"0\" max=\"1000\" required>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>\n\n<!-- 3. Dropdown otomatis selected saat Edit (templates/edit.html) -->\n<select name=\"kategori\" required>\n            <option value=\"\">-- Pilih --</option>\n            <option value=\"Analgesik\" {% if (row.kategori) == 'Analgesik' %}selected{% endif %}>Analgesik</option>\n            <option value=\"Antibiotik\" {% if (row.kategori) == 'Antibiotik' %}selected{% endif %}>Antibiotik</option>\n            <option value=\"Vitamin\" {% if (row.kategori) == 'Vitamin' %}selected{% endif %}>Vitamin</option>\n            <option value=\"Alat Medis\" {% if (row.kategori) == 'Alat Medis' %}selected{% endif %}>Alat Medis</option>\n        </select>",
      "quizzes": [
        {
          "stage": "Tahap 1 • Skema Inventaris Obat Apotek",
          "q": "Dalam tabel `stok_obat` (`apotek_klinik.db`), ada 2 parameter angka penentu kritis: `stok` dan `sisa_hari` (menjelang expired). Apa tipe data SQLite kedua kolom tersebut?",
          "opts": [
            "`INTEGER NOT NULL` karena jumlah stok & sisa hari adalah bilangan bulat",
            "`REAL` karena obat bisa setengah hari",
            "`TEXT NOT NULL`",
            "`BOOLEAN`"
          ],
          "ans": 0,
          "right": "Jumlah stok kemasan maupun sisa hari menuju tanggal kadaluarsa disimpan sebagai bilangan bulat `INTEGER`.",
          "wrong": [
            "",
            "Memakai satuan bulat box/strip dan hari.",
            "Jika TEXT tidak bisa dibandingkan numerik tanpa cast.",
            "Menyimpan jumlah angka."
          ],
          "code": {
            "file": "app.py",
            "start": 46,
            "hl": [
              3,
              4
            ],
            "lines": [
              "CREATE TABLE IF NOT EXISTS stok_obat (",
              "    id INTEGER PRIMARY KEY AUTOINCREMENT, nama_obat TEXT NOT NULL,",
              "    kategori TEXT NOT NULL, stok INTEGER NOT NULL, sisa_hari INTEGER NOT NULL,",
              "    status_obat TEXT NOT NULL, warna TEXT NOT NULL )"
            ]
          }
        },
        {
          "stage": "Tahap 2 • Kondisi Kritis (Stok Hampir Habis ATAU Dekat Expired)",
          "q": "Obat `Paracetamol` masih punya `stok = 80` strip (banyak!), tetapi `sisa_hari = 20` hari lagi kadaluarsa. Status apa yang dikembalikan `cek_status_obat(stok, sisa_hari)`?",
          "opts": [
            "'Kritis / Segera Restock', '#DC2626'",
            "'Perlu Pantau', '#FACC15'",
            "'Stok Aman', '#16A34A'",
            "Ditolak validasi"
          ],
          "ans": 0,
          "right": "Cabang pertama `if stok < 10 or sisa_hari <= 30:` langsung bernilai True karena `20 <= 30`, meskipun stoknya masih 80!",
          "wrong": [
            "",
            "Sisa hari <= 30 langsung berstatus Kritis Merah.",
            "Tidak aman karena sebentar lagi expired.",
            "80 dan 20 valid semua."
          ],
          "code": {
            "file": "app.py",
            "start": 62,
            "hl": [
              2
            ],
            "lines": [
              "def cek_status_obat(stok, sisa_hari):",
              "    if stok < 10 or sisa_hari <= 30: return \"Kritis / Segera Restock\", \"#DC2626\"",
              "    elif stok <= 30 or sisa_hari <= 90: return \"Perlu Pantau\", \"#FACC15\"",
              "    return \"Stok Aman\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 2 • Uji Batas Kuning (Perlu Pantau)",
          "q": "Obat `Amoxicillin` memiliki `stok = 25` dan `sisa_hari = 180` (6 bulan). Mengapa masuk `'Perlu Pantau'` (#FACC15)?",
          "opts": [
            "Stok `25 >= 10` dan `180 > 30` (lolos cabang 1), tetapi `25 <= 30` memenuhi syarat cabang 2 `elif`!",
            "Karena `180 <= 90`",
            "Karena semua antibiotik warna kuning",
            "Karena stok > 20"
          ],
          "ans": 0,
          "right": "Cabang 1 False (`25 >= 10` dan `180 > 30`), namun `stok <= 30` di `elif` True sehingga diberi label peringatan kuning.",
          "wrong": [
            "",
            "180 > 90.",
            "Tidak membedakan jenis nama obat di aturan ini.",
            "Batasnya `<= 30`."
          ],
          "code": {
            "file": "app.py",
            "start": 63,
            "hl": [
              3
            ],
            "lines": [
              "if stok < 10 or sisa_hari <= 30: return \"Kritis / Segera Restock\", \"#DC2626\"",
              "elif stok <= 30 or sisa_hari <= 90: return \"Perlu Pantau\", \"#FACC15\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi Stok & Sisa Hari Mulai dari 0",
          "q": "Apoteker melaporkan stok obat yang habis (`stok = 0`) atau baru expired hari ini (`sisa_hari = 0`). Apakah `proses_input()` menerimanya?",
          "opts": [
            "Ya! Rentangnya `0 <= stok <= 10000` dan `0 <= sisa_hari <= 1000` — angka `0` diterima dan otomatis diberi status merah Kritis!",
            "Ditolak karena stok 0 dilarang",
            "Error DivisionByZero",
            "Diubah menjadi stok = 1"
          ],
          "ans": 0,
          "right": "Stok habis (`0`) adalah kondisi nyata paling penting di apotek untuk segera ditandai merah `'Kritis / Segera Restock'`!",
          "wrong": [
            "",
            "Batas bawah `0 <=` sengaja mengizinkan 0.",
            "Tidak ada operasi pembagian.",
            "Data tetap 0."
          ],
          "code": {
            "file": "app.py",
            "start": 82,
            "hl": [
              2,
              3
            ],
            "lines": [
              "stok = int(st_s); sisa = int(exp_s)",
              "if not (0 <= stok <= 10000) or not (0 <= sisa <= 1000):",
              "    return None, \"Stok (0-10000) dan Sisa hari (0-1000) harus valid!\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Kategori Obat & Nama Wajib",
          "q": "Mengapa di `add.html` dan `proses_input()`, kategori obat dibatasi dropdown (`Antibiotik`, `Analgesik`, `Vitamin`, `Alat Medis`)?",
          "opts": [
            "Supaya penulisan kategori rapi seragam (tidak muncul 'antibiotik' vs 'Antibiotik' vs 'Obat') sehingga pencarian `?q=` lebih akurat",
            "Supaya apoteker tidak bisa edit data",
            "Karena SQLite menolak string > 10 huruf",
            "Agar `stok` selalu bernilai sama"
          ],
          "ans": 0,
          "right": "Dropdown combobox menjaga konsistensi kategorisasi data di database relasional.",
          "wrong": [
            "",
            "Tetap bebas di-edit lewat `/edit/<id>`.",
            "SQLite bebas panjang teksnya.",
            "Tidak memengaruhi angka stok."
          ],
          "code": {
            "file": "app.py",
            "start": 79,
            "hl": [
              1,
              2
            ],
            "lines": [
              "if kat not in (\"Antibiotik\", \"Analgesik\", \"Vitamin\", \"Alat Medis\"):",
              "    return None, \"Kategori obat wajib dipilih!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Ringkasan Obat Kritis",
          "q": "Pada bagian atas halaman `'/'`, bagaimana jumlah obat merah `'Obat Kritis / Segera Restock'` dihitung?",
          "opts": [
            "`SELECT COUNT(*) FROM stok_obat WHERE status_obat = 'Kritis / Segera Restock'`",
            "`SELECT SUM(stok) FROM stok_obat`",
            "`SELECT MIN(sisa_hari) FROM stok_obat`",
            "`SELECT COUNT(*) FROM stok_obat WHERE kategori = 'Vitamin'`"
          ],
          "ans": 0,
          "right": "Menghitung berapa banyak item obat yang butuh perhatian mendesak dari tim farmasi klinik.",
          "wrong": [
            "",
            "`SUM(stok)` menjumlah seluruh item fisik obat.",
            "`MIN` hanya angka terkecil.",
            "Mencakup semua kategori obat."
          ],
          "code": {
            "file": "app.py",
            "start": 101,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COUNT(*) FROM stok_obat WHERE status_obat = 'Kritis / Segera Restock'\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Pencarian Obat atau Kategori",
          "q": "Saat apoteker mengetik `'Vitamin'` di kotak Cari, obat `'Vitamin C'` kategori `'Vitamin'` tampil. Query apa yang dipakai?",
          "opts": [
            "`SELECT * FROM stok_obat WHERE nama_obat LIKE ? OR kategori LIKE ? ORDER BY id DESC`",
            "`SELECT * FROM stok_obat WHERE status_obat = ?`",
            "`UPDATE stok_obat SET stok = ?`",
            "`DELETE FROM stok_obat WHERE kategori = ?`"
          ],
          "ans": 0,
          "right": "Klausa `WHERE nama_obat LIKE ? OR kategori LIKE ?` sekaligus mencocokkan nama obat maupun kategorinya.",
          "wrong": [
            "",
            "Tidak ada filter tombol di kasus 24, memakai bar Search.",
            "Tidak mengubah data.",
            "Tidak menghapus data."
          ],
          "code": {
            "file": "app.py",
            "start": 97,
            "hl": [
              2
            ],
            "lines": [
              "if q:",
              "    rows = conn.execute(\"SELECT * FROM stok_obat WHERE nama_obat LIKE ? OR kategori LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Restock via Edit Langsung Ubah Badge Hijau",
          "q": "Saat stok `Paracetamol` yang tadinya `5` (merah Kritis, sisa hari `200`) ditambah di `/edit/1` menjadi `50`, warna statusnya otomatis menjadi...",
          "opts": [
            "Hijau `'Stok Aman'` (`#16A34A`) karena `edit()` menjalankan ulang `cek_status_obat(50, 200)` sebelum `UPDATE`",
            "Tetap merah sampai dihapus",
            "Kuning `'Perlu Pantau'`",
            "Error karena stok bertambah"
          ],
          "ans": 0,
          "right": "`50` (> 30) dan `200` (> 90) otomatis jatuh ke cabang `else` `'Stok Aman'`!",
          "wrong": [
            "",
            "Langsung diperbarui oleh `UPDATE`.",
            "Batas kuning hanya `<= 30`.",
            "Stok sampai 10.000 diperbolehkan."
          ],
          "code": {
            "file": "app.py",
            "start": 135,
            "hl": [
              2,
              3
            ],
            "lines": [
              "data, error = proses_input(existing=row)",
              "conn.execute(\"UPDATE stok_obat SET nama_obat=?, kategori=?, stok=?, sisa_hari=?, status_obat=?, warna=? WHERE id=?\", (*data, id))"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Konfirmasi Hapus JavaScript di index.html",
          "q": "Pada link tombol `Hapus` di `templates/index.html`, terdapat atribut `onclick=\"return confirm('Yakin hapus data ini?');\"`. Apa gunanya saat user menekan tombol 'Cancel'?",
          "opts": [
            "`confirm()` mengembalikan `false` sehingga browser membatalkan klik link dan route `/delete/<id>` tidak jadi dijalankan!",
            "Browser tetap memanggil `/delete/<id>`",
            "Membuat tabel terkunci selamanya",
            "Mengirim request POST ke Flask"
          ],
          "ans": 0,
          "right": "Pengaman UX sederhana di HTML: mencegah data terhapus tidak sengaja hanya karena salah klik.",
          "wrong": [
            "",
            "Batal menuju href bila return false.",
            "Hanya membatalkan 1 aksi klik itu.",
            "Link `<a>` mengirim GET jika dikonfirmasi OK."
          ],
          "code": {
            "file": "templates/index.html",
            "start": 32,
            "hl": [
              1
            ],
            "lines": [
              "<a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a>"
            ]
          }
        },
        {
          "stage": "Tahap 1 • Mengapa connectdb() Selalu Memanggil conn.row_factory = sqlite3.Row",
          "q": "Jika baris `conn.row_factory = sqlite3.Row` lupa ditulis pada `app.py` folder 24, error atau dampak apa yang muncul di `templates/index.html`?",
          "opts": [
            "Kolom `{{ r.nama_obat }}`, `{{ r.stok }}`, dll tampil kosong (atau error saat diakses pakai `row['nama_obat']`) karena SQLite hanya mengembalikan tuple angka `r[0], r[1]`!",
            "Database tidak bisa dibuat",
            "Port 5000 tertutup",
            "Tombol Tambah hilang"
          ],
          "ans": 0,
          "right": "`sqlite3.Row` wajib ada agar tiap kolom dapat dipanggil memakai nama kolom (`r.nama_obat`) dengan jelas.",
          "wrong": [
            "",
            "`sqlite3.connect` tetap membuat DB.",
            "Server Flask tetap jalan.",
            "Form tetap tampil."
          ],
          "code": {
            "file": "app.py",
            "start": 39,
            "hl": [
              3
            ],
            "lines": [
              "def connectdb():",
              "    conn = sqlite3.connect(DB_NAME)",
              "    conn.row_factory = sqlite3.Row",
              "    return conn"
            ]
          }
        }
      ]
    },
    {
      "id": "kebugaran",
      "num": 25,
      "badge": "KASUS #25 • FOLDER 25 (TES FISIK & FILTER)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/25 Evaluasi Kebugaran dan Olahraga Mahasiswa",
      "title": "Evaluasi Kebugaran & Tes Fisik Mahasiswa",
      "source": "Evaluasi Kebugaran Mahasiswa",
      "color": "#4338ca",
      "targetMin": 35,
      "story": "Unit kegiatan olahraga mahasiswa membangun web Flask + SQLite untuk mencatat hasil tes jasmani peserta (jarak lari, push-up 1 menit, detak nadi setelah lari), lalu menentukan predikat kebugaran bertingkat warna beserta filter status.",
      "schema": "CREATE TABLE IF NOT EXISTS tes_fisik (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    nama TEXT NOT NULL,\n    nim TEXT NOT NULL,\n    lari_meter INTEGER NOT NULL,\n    pushup INTEGER NOT NULL,\n    detak_nadi INTEGER NOT NULL,\n    predikat TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      "reqs": [
        "1) Nama (tanpa angka), 2) NIM (5-15 digit), 3) Jarak Lari Meter (100-10000),",
        "4) Jumlah Push-Up 1 Menit (0-100), 5) Detak Nadi / Menit (40-220) Rancang nilai_kebugaran(lari, pushup, nadi) -> (predikat, warna):",
        "**Aturan:** 1. lari < 1600 or pushup < 15 or nadi > 180 -> ('Kurang Bugar', '#DC2626')",
        "**Aturan:** 2. lari < 2400 or pushup < 30 -> ('Cukup Bugar', '#FACC15')",
        "**Aturan:** 3. else -> ('Sangat Bugar', '#16A34A')",
        "- Nama tanpa angka; NIM digit 5-15; lari 100-10000, pushup 0-100, nadi 40-220.",
        "- Sediakan tombol filter predikat (?filter=...), Search nama/NIM (?q=...), Edit, Hapus."
      ],
      "steps": [
        "Tahap 1 — Buka folder `25 Evaluasi Kebugaran dan Olahraga Mahasiswa`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `tes_fisik`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def nilai_kebugaran(lari, pushup, nadi):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=` + Filter `?filter=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, lalu uji input salah & benar di browser."
      ],
      "appPy": "import os\nimport sqlite3\nfrom flask import Flask, render_template, request, redirect, url_for\n\napp = Flask(__name__)\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))\nDB_NAME = os.path.join(BASE_DIR, \"kebugaran.db\")\n\n\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)\n    conn.row_factory = sqlite3.Row\n    return conn\n\n\ndef init_db():\n    conn = connectdb()\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS tes_fisik (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            nama TEXT NOT NULL,\n            nim TEXT NOT NULL,\n            lari_meter INTEGER NOT NULL,\n            pushup INTEGER NOT NULL,\n            detak_nadi INTEGER NOT NULL,\n            predikat TEXT NOT NULL,\n            warna TEXT NOT NULL\n        )\n    ''')\n    conn.commit()\n    conn.close()\n\n\ndef nilai_kebugaran(lari, pushup, nadi):\n    if lari < 1600 or pushup < 15 or nadi > 180:\n        return \"Kurang Bugar\", \"#DC2626\"\n    elif lari < 2400 or pushup < 30:\n        return \"Cukup Bugar\", \"#FACC15\"\n    else:\n        return \"Sangat Bugar\", \"#16A34A\"\n\n\ndef proses_input(existing=None):\n        nama = request.form.get(\"nama\", \"\").strip()\n        nim = request.form.get(\"nim\", \"\").strip()\n        lari_s = request.form.get(\"lari_meter\", \"\").strip()\n        push_s = request.form.get(\"pushup\", \"\").strip()\n        nadi_s = request.form.get(\"detak_nadi\", \"\").strip()\n\n        if not nama or any(c.isdigit() for c in nama):\n            return None, \"Nama tidak boleh kosong atau berisi angka!\"\n        if not nim.isdigit() or not (5 <= len(nim) <= 15):\n            return None, \"NIM wajib berupa angka 5 - 15 digit!\"\n        try:\n            lari_meter = int(lari_s); pushup = int(push_s); detak_nadi = int(nadi_s)\n            if not (100 <= lari_meter <= 10000) or not (0 <= pushup <= 100) or not (40 <= detak_nadi <= 220):\n                return None, \"Lari (100-10000), push-up (0-100), dan nadi (40-220) harus valid!\"\n        except ValueError:\n            return None, \"Lari, push-up, dan detak nadi harus bilangan bulat!\"\n\n        predikat, warna = nilai_kebugaran(lari_meter, pushup, detak_nadi)\n        return (nama, nim, lari_meter, pushup, detak_nadi, predikat, warna), None\n\n\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()\n    conn = connectdb()\n\n    flt = request.args.get(\"filter\", \"\").strip()\n    if flt in ('Kurang Bugar', 'Cukup Bugar', 'Sangat Bugar'):\n        rows = conn.execute(\"SELECT * FROM tes_fisik WHERE predikat = ? ORDER BY id DESC\", (flt,)).fetchall()\n    elif q:\n        rows = conn.execute(\"SELECT * FROM tes_fisik WHERE nama LIKE ? OR nim LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        rows = conn.execute(\"SELECT * FROM tes_fisik ORDER BY id DESC\").fetchall()\n    ringkasan = conn.execute(\"SELECT COUNT(*) FROM tes_fisik WHERE predikat = 'Sangat Bugar'\").fetchone()[0]\n    conn.close()\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan, flt=flt)\n\n\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":\n        data, error = proses_input()\n        if error:\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO tes_fisik (nama, nim, lari_meter, pushup, detak_nadi, predikat, warna) VALUES (?, ?, ?, ?, ?, ?, ?)\",\n            data,\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n    return render_template(\"add.html\", form={})\n\n\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM tes_fisik WHERE id = ?\", (id,)).fetchone()\n    if not row:\n        conn.close()\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":\n        data, error = proses_input(existing=row)\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE tes_fisik SET nama = ?, nim = ?, lari_meter = ?, pushup = ?, detak_nadi = ?, predikat = ?, warna = ? WHERE id = ?\",\n            (*data, id),\n        )\n        conn.commit()\n        conn.close()\n        return redirect(url_for(\"index\"))\n\n    conn.close()\n    return render_template(\"edit.html\", row=row)\n\n\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    conn.execute(\"DELETE FROM tes_fisik WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\"))\n\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            {% for r in rows %}\n            <tr>\n                <td>{{ r.id }}</td><td>{{ r.nama }}</td><td>{{ r.nim }}</td><td>{{ r.lari_meter }}</td><td>{{ r.pushup }}</td><td>{{ r.detak_nadi }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.predikat }}</span></td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            {% else %}\n            <tr>\n                <td colspan=\"8\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <label>Nama Mahasiswa:</label>\n        <input type=\"text\" name=\"nama\" value=\"{{ form.get('nama', '') }}\" placeholder=\"Tanpa angka\" required>\n        <label>NIM:</label>\n        <input type=\"text\" name=\"nim\" value=\"{{ form.get('nim', '') }}\" placeholder=\"5-15 digit angka\" required>\n        <label>Jarak Lari (m, 100-10000):</label>\n        <input type=\"number\" name=\"lari_meter\" value=\"{{ form.get('lari_meter', '') }}\" min=\"100\" max=\"10000\" required>\n        <label>Push-up 1 Mnt (0-100):</label>\n        <input type=\"number\" name=\"pushup\" value=\"{{ form.get('pushup', '') }}\" min=\"0\" max=\"100\" required>\n        <label>Detak Nadi (40-220):</label>\n        <input type=\"number\" name=\"detak_nadi\" value=\"{{ form.get('detak_nadi', '') }}\" min=\"40\" max=\"220\" required>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>",
      "quizzes": [
        {
          "stage": "Tahap 1 • Skema Tes Kebugaran Mahasiswa",
          "q": "Tabel `tes_fisik` (`kebugaran.db`) menyimpan identitas (`nama`, `nim`) dan 3 indikator kebugaran (`lari_meter`, `pushup`, `detak_nadi`). Apa kolom luaran hasil perhitungannya?",
          "opts": [
            "`predikat` dan `warna`",
            "`total` dan `status`",
            "`bmi` dan `kategori`",
            "`sks` dan `ipk`"
          ],
          "ans": 0,
          "right": "Setiap tabel memakai nama kolom luaran spesifik sesuai topik kasusnya — pada kasus #25 bernama `predikat` dan `warna`.",
          "wrong": [
            "",
            "Itu di kasus kasir/tagihan.",
            "Itu di kasus Posyandu.",
            "Itu bukan kolom kebugaran."
          ],
          "code": {
            "file": "app.py",
            "start": 50,
            "hl": [
              4
            ],
            "lines": [
              "    lari_meter INTEGER NOT NULL, pushup INTEGER NOT NULL, detak_nadi INTEGER NOT NULL,",
              "    predikat TEXT NOT NULL, warna TEXT NOT NULL )"
            ]
          }
        },
        {
          "stage": "Tahap 2 • Evaluasi 3 Indikator Fisik Sekaligus",
          "q": "Seorang mahasiswa kuat lari `2600` m (jauh) dan push-up `35` kali (banyak), tetapi detak nadinya melonjak berbahaya ke `nadi = 190` bpm (> 180). Apa hasil `nilai_kebugaran(2600, 35, 190)`?",
          "opts": [
            "'Kurang Bugar', '#DC2626'",
            "'Cukup Bugar', '#FACC15'",
            "'Sangat Bugar', '#16A34A'",
            "Ditolak validasi"
          ],
          "ans": 0,
          "right": "Cabang pertama memakai `or nadi > 180` (`190 > 180` True)! Demi keselamatan fisik, detak nadi terlalu tinggi langsung menandai `'Kurang Bugar'` merah.",
          "wrong": [
            "",
            "Syarat `nadi > 180` langsung menangkap di `if` pertama.",
            "Tidak bugar karena detak jantung over-limit.",
            "190 masuk rentang valid 40-220."
          ],
          "code": {
            "file": "app.py",
            "start": 63,
            "hl": [
              2
            ],
            "lines": [
              "def nilai_kebugaran(lari, pushup, nadi):",
              "    if lari < 1600 or pushup < 15 or nadi > 180: return \"Kurang Bugar\", \"#DC2626\"",
              "    elif lari < 2400 or pushup < 30: return \"Cukup Bugar\", \"#FACC15\"",
              "    return \"Sangat Bugar\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 2 • Syarat Mendapat Predikat 'Sangat Bugar'",
          "q": "Berapa minimal nilai agar mahasiswa lolos mendapat predikat hijau `'Sangat Bugar'` (`#16A34A`)?",
          "opts": [
            "Lari `>= 2400` meter, Push-up `>= 30` kali, DAN detak nadi `<= 180` bpm (tidak memicu cabang 1 maupun 2)",
            "Cukup lari >= 1600 meter saja",
            "Asal push-up = 15",
            "Detak nadi >= 180"
          ],
          "ans": 0,
          "right": "Supaya jatuh ke `else`, semua syarat cabang 1 (`< 1600`, `< 15`, `> 180`) dan cabang 2 (`< 2400`, `< 30`) harus bernilai False!",
          "wrong": [
            "",
            "Lari 1600 masuk Cukup Bugar (< 2400).",
            "15 masih < 30.",
            "Nadi > 180 langsung merah."
          ],
          "code": {
            "file": "app.py",
            "start": 64,
            "hl": [
              4
            ],
            "lines": [
              "if lari < 1600 or pushup < 15 or nadi > 180: return \"Kurang Bugar\", \"#DC2626\"",
              "elif lari < 2400 or pushup < 30: return \"Cukup Bugar\", \"#FACC15\"",
              "return \"Sangat Bugar\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi NIM Wajib 5-15 Digit",
          "q": "Mengapa validasi menulis `if not nim.isdigit() or not (5 <= len(nim) <= 15):` bukan sekadar `if not nim:`?",
          "opts": [
            "Karena NIM mahasiswa seharusnya angka murni (bukan huruf/simbol) dengan panjang wajar 5–15 digit, bukan `'1'` atau `'abc'`",
            "Supaya NIM selalu disimpan menjadi integer tanpa angka 0 di depan",
            "Agar nama boleh diisi angka",
            "Untuk menghitung rata-rata NIM"
          ],
          "ans": 0,
          "right": "Menyimpan NIM sebagai teks + memvalidasi `.isdigit()` menjaga nol di depan (`012345`) tidak hilang, sekaligus menolak huruf.",
          "wrong": [
            "",
            "NIM disimpan sebagai `TEXT` agar nol di awal aman.",
            "Nama tetap dicek bebas angka.",
            "NIM adalah identitas."
          ],
          "code": {
            "file": "app.py",
            "start": 81,
            "hl": [
              1,
              2
            ],
            "lines": [
              "if not nim.isdigit() or not (5 <= len(nim) <= 15):",
              "    return None, \"NIM wajib berupa angka 5 - 15 digit!\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Validasi 3 Angka Bulat Tes Fisik",
          "q": "Pelatih mengisi `detak_nadi = '25'` (< 40) atau `lari_meter = '50'` (< 100). Apa pesan error yang muncul?",
          "opts": [
            "'Lari (100-10000), push-up (0-100), dan nadi (40-220) harus valid!' dan penyimpanan dihentikan",
            "Disimpan dengan predikat Kurang Bugar",
            "Nadi dinaikkan jadi 40 otomatis",
            "Database error"
          ],
          "ans": 0,
          "right": "Batas rentang realistis medis menghentikan salah ketik angka di luar batas sebelum masuk SQLite.",
          "wrong": [
            "",
            "Validasi berjalan sebelum `nilai_kebugaran`.",
            "Tidak mengubah input user.",
            "Ditolak bersih di Python."
          ],
          "code": {
            "file": "app.py",
            "start": 84,
            "hl": [
              2,
              3
            ],
            "lines": [
              "lari = int(l_s); pushup = int(p_s); nadi = int(n_s)",
              "if not (100 <= lari <= 10000) or not (0 <= pushup <= 100) or not (40 <= nadi <= 220):",
              "    return None, \"Lari (100-10000), push-up (0-100), dan nadi (40-220) harus valid!\""
            ]
          }
        },
        {
          "stage": "Tahap 4 • Filter Predikat Kebugaran",
          "q": "Pada `index()`, saat memilih tombol filter `'Sangat Bugar'`, URL `?filter=Sangat+Bugar` memicu query...",
          "opts": [
            "`SELECT * FROM tes_fisik WHERE predikat = ? ORDER BY id DESC`",
            "`SELECT * FROM tes_fisik WHERE nama LIKE ? OR nim LIKE ?`",
            "`SELECT COUNT(*) FROM tes_fisik`",
            "`DELETE FROM tes_fisik WHERE predikat = ?`"
          ],
          "ans": 0,
          "right": "Mengambil hanya mahasiswa yang memiliki kolom `predikat` tepat sama dengan nilai filter terpilih.",
          "wrong": [
            "",
            "Itu query untuk bar pencarian `?q=`.",
            "Itu untuk statistik jumlah di box atas.",
            "Filter tidak pernah menghapus data."
          ],
          "code": {
            "file": "app.py",
            "start": 100,
            "hl": [
              2,
              3
            ],
            "lines": [
              "if flt in ('Kurang Bugar', 'Cukup Bugar', 'Sangat Bugar'):",
              "    rows = conn.execute(\"SELECT * FROM tes_fisik WHERE predikat = ? ORDER BY id DESC\", (flt,)).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Ringkasan Mahasiswa Sangat Bugar",
          "q": "Query `SELECT COUNT(*) FROM tes_fisik WHERE predikat = 'Sangat Bugar'` pada `index()` bertujuan untuk...",
          "opts": [
            "Menampilkan berapa jumlah mahasiswa yang sudah mencapai predikat hijau `'Sangat Bugar'` di bagian ringkasan",
            "Menjumlahkan total jarak lari",
            "Mengambil nama mahasiswa paling bugar",
            "Mengurutkan tabel dari bugar ke kurang"
          ],
          "ans": 0,
          "right": "Memberi angka ringkasan cepat kepada dosen/konselor olahraga tepat di atas tabel.",
          "wrong": [
            "",
            "Itu `SUM(lari_meter)`.",
            "Itu `SELECT nama ... LIMIT 1`.",
            "Urutan tabel tetap berdasarkan `id DESC`."
          ],
          "code": {
            "file": "app.py",
            "start": 106,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COUNT(*) FROM tes_fisik WHERE predikat = 'Sangat Bugar'\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Pencarian Mahasiswa Berdasarkan Nama / NIM",
          "q": "Jika pelatih mengetik `'2024014'` di kotak Search, mahasiswa bersangkutan tetap ketemu meski itu NIM (bukan nama) karena...",
          "opts": [
            "Query pencarian memeriksa `WHERE nama LIKE ? OR nim LIKE ?`",
            "NIM disimpan di kolom nama",
            "Filter `predikat` membaca NIM",
            "SQLite mencari ke seluruh tabel di disk"
          ],
          "ans": 0,
          "right": "Operator `OR nim LIKE ?` membuat bar Search berguna baik saat mencari nama maupun saat mencari potongan NIM.",
          "wrong": [
            "",
            "NIM punya kolomnya sendiri (`nim`).",
            "Filter memeriksa `predikat`.",
            "Hanya memeriksa kolom yang disebut di query."
          ],
          "code": {
            "file": "app.py",
            "start": 102,
            "hl": [
              2
            ],
            "lines": [
              "elif q:",
              "    rows = conn.execute(\"SELECT * FROM tes_fisik WHERE nama LIKE ? OR nim LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Edit Tes Ulang Meningkatkan Predikat",
          "q": "Mahasiswa melakukan tes ulang dan nilainya di-update lewat `/edit/1` dari lari `1500` ke `2500` (pushup `35`, nadi `140`). Predikatnya berubah ke `'Sangat Bugar'` karena...",
          "opts": [
            "Route `/edit/<id>` memanggil ulang `proses_input()` sehingga `nilai_kebugaran()` dievaluasi ulang sebelum `UPDATE`",
            "Tombol Hapus ditekan otomatis",
            "Browser mengganti warna di local storage",
            "Nilai lama diabaikan HTML"
          ],
          "ans": 0,
          "right": "Satu sumber kebenaran: fungsi `proses_input()` menjalankan validasi + hitung klasifikasi yang identik di `/add` maupun `/edit`.",
          "wrong": [
            "",
            "Hanya `UPDATE`, tanpa `DELETE`.",
            "Semua disimpan di SQLite.",
            "Saat Edit GET awal, nilai lama ditampilkan dari DB via `row`."
          ],
          "code": {
            "file": "app.py",
            "start": 139,
            "hl": [
              2,
              3
            ],
            "lines": [
              "data, error = proses_input(existing=row)",
              "conn.execute(\"UPDATE tes_fisik SET nama=?, nim=?, lari_meter=?, pushup=?, detak_nadi=?, predikat=?, warna=? WHERE id=?\", (*data, id))"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Mengembalikan Status Aktif Filter atau Reset",
          "q": "Ketika pelatih selesai memfilter `'Kurang Bugar'` dan ingin melihat semua mahasiswa lagi, tombol `'Semua'` mengarah ke `{{ url_for('index') }}`. Apa nilai `flt` dan `q` saat URL `'/'` dibuka?",
          "opts": [
            "Keduanya string kosong `''`, sehingga `index()` masuk cabang `else` menjalankan `SELECT * FROM tes_fisik ORDER BY id DESC`",
            "Keduanya None yang memicu error",
            "Tetap memfilter 'Kurang Bugar'",
            "Menampilkan tabel kosong"
          ],
          "ans": 0,
          "right": "`request.args.get('filter', '')` mengembalikan default `''` ketika parameter URL tidak ada, sehingga cabang `else` menampilkan semua baris.",
          "wrong": [
            "",
            "Argumen ke-2 `''` menjaga nilai default aman agar tidak None.",
            "Parameter `filter` sudah hilang dari URL.",
            "Seluruh baris di DB ditampilkan."
          ],
          "code": {
            "file": "app.py",
            "start": 102,
            "hl": [
              3,
              4
            ],
            "lines": [
              "    elif q:",
              "        rows = conn.execute(...).fetchall()",
              "    else:",
              "        rows = conn.execute(\"SELECT * FROM tes_fisik ORDER BY id DESC\").fetchall()"
            ]
          }
        }
      ]
    },
    {
      "id": "krs",
      "num": 26,
      "badge": "KASUS #26 • FOLDER 26 (SOAL ASLI UCP DULU)",
      "folderHint": "PERSIAPAN UCP 3/kumpulan studi kasus latihan ucp 3/26 Sistem KRS Program Studi TI",
      "title": "Sistem KRS Program Studi Teknologi Informasi",
      "source": "Soal Asli UCP (Sistem KRS TI)",
      "color": "#1d4ed8",
      "targetMin": 45,
      "story": "MASTER BEDAH KODE PER BARIS — KASUS #26: SISTEM KRS PRODI TI (SOAL ASLI UCP) Pelajari 1 file ini = paham struktur SEMUA 26 studi kasus UCP 3! Semua folder (01 s.d. 26) memakai 5 kerangka inti yang sama persis: [1] Koneksi & Buat Tabel (connectdb + init_db) [2] Fungsi Aturan Logika (if-elif-else -> return 2 nilai: label & kode warna) [3] Fungsi Validasi (proses_input -> cegah data ngawur sebelum masuk SQLite) [4] Route '/' (Tampil Tabel + Search ?q= + Filter ?filter= + Ringkasan) [5] Route '/add', '/edit/<id>', '/delete/<id>' (CRUD lengkap + PRG redirect) 1. IMPORT MODULE BAWAAN & FLASK",
      "schema": "CREATE TABLE IF NOT EXISTS krs_matkul (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    mata_kuliah TEXT NOT NULL,\n    dosen TEXT NOT NULL,\n    sks INTEGER NOT NULL,\n    semester INTEGER NOT NULL,\n    beban TEXT NOT NULL,\n    warna TEXT NOT NULL\n);",
      "reqs": [],
      "steps": [
        "Tahap 1 — Buka folder `26 Sistem KRS Program Studi TI`, tulis `connectdb()` (pakai `sqlite3.Row`) & `init_db()` untuk tabel `krs_matkul`.",
        "Tahap 2 — Buat fungsi logika bertingkat `def klasifikasi_beban(sks, semester):` yang mengembalikan tuple hasil klasifikasi & kode warna hex (`#DC2626`, `#FACC15`, `#16A34A`).",
        "Tahap 3 — Tulis `proses_input(existing=None)` untuk validasi ketat semua input (kosong/angka/rentang/dropdown) sebelum menyentuh database.",
        "Tahap 4 — Buat route `'/'` (tampil tabel + Search `?q=` + Filter `?filter=`) dan `'/add'` (`GET` & `POST` -> `INSERT` + `commit()` + `redirect`).",
        "Tahap 5 — Lengkapi `'/edit/<int:id>'` (hitung ulang aturan saat update!), `'/delete/<int:id>'`, lalu uji input salah & benar di browser."
      ],
      "appPy": "import os       # Mengatur path folder supaya file .db tidak nyasar ke folder luar\nimport sqlite3  # Driver bawaan Python untuk database SQLite lokal (1 file .db)\nfrom flask import Flask, render_template, request, redirect, url_for\n# - Flask           : kerangka utama pembuat aplikasi web server\n# - render_template : mengambil file HTML dari folder templates/ lalu isi datanya\n# - request         : menangkap input form (POST: request.form) & URL (GET: request.args)\n# - redirect        : melempar browser pindah ke halaman lain setelah aksi selesai\n# - url_for         : mengubah nama fungsi route (misal 'index') jadi alamat URL ('/')\n\n# 2. INISIALISASI APLIKASI FLASK & PATH DATABASE ANTI-NYASAR\napp = Flask(__name__)                                    # Buat instance server Flask\nBASE_DIR = os.path.dirname(os.path.abspath(__file__))    # Ambil alamat folder tempat app.py ini berada\nDB_NAME = os.path.join(BASE_DIR, \"krs_prodi.db\")         # Gabungkan folder + nama file DB biar tidak nyasar saat di-run!\n\n\n# 3. FUNGSI KONEKSI DATABASE SQLITE\ndef connectdb():\n    conn = sqlite3.connect(DB_NAME)      # Buka file database (otomatis dibuat jika belum ada)\n    conn.row_factory = sqlite3.Row       # WAJIB! Kasih \"stiker nama kolom\" -> HTML bisa panggil r.mata_kuliah (bukan r[1])\n    return conn                          # Kembalikan objek koneksi aktif ke pemanggil fungsi\n\n\n# 4. PEMBUATAN TABEL OTOMATIS SAAT APP PERTAMA JALAN\ndef init_db():\n    conn = connectdb()                   # Buka koneksi ke krs_prodi.db\n    conn.execute('''\n        CREATE TABLE IF NOT EXISTS krs_matkul (          -- IF NOT EXISTS: buat di run ke-1, aman dilewati di run ke-2!\n            id INTEGER PRIMARY KEY AUTOINCREMENT,        -- Primary Key angka otomatis 1, 2, 3...\n            mata_kuliah TEXT NOT NULL,                   -- Nama mata kuliah (teks wajib isi)\n            dosen TEXT NOT NULL,                         -- Nama dosen pengampu (teks wajib isi)\n            sks INTEGER NOT NULL,                        -- Jumlah SKS (bilangan bulat)\n            semester INTEGER NOT NULL,                   -- Semester mata kuliah (bilangan bulat)\n            beban TEXT NOT NULL,                         -- Label hasil aturan logika bertingkat\n            warna TEXT NOT NULL                          -- Kode warna hex ('#DC2626', '#FACC15', '#16A34A')\n        )                                                -- PERHATIAN: Jangan taruh koma ',' sebelum tanda tutup ')'!\n    ''')\n    conn.commit()                        # Simpan perubahan struktur tabel ke disk (.db)\n    conn.close()                         # Wajib tutup koneksi biar memori/file tidak terkunci!\n\n\n# 5. FUNGSI ATURAN LOGIKA BERTINGKAT (RETURN 2 NILAI SEKALIGUS)\n# Catatan: Selalu taruh syarat paling berat/tinggi di paling atas (`if`),\n# karena Python berhenti di cabang PERTAMA yang bernilai True!\ndef klasifikasi_beban(sks, semester):\n    if sks >= 4:                                         # Syarat 1: SKS 4 ke atas -> zona Merah\n        return \"Matkul Inti / Berat\", \"#DC2626\"          # Return tuple 2 nilai sekaligus: (teks_label, hex_warna)\n    elif sks == 3:                                       # Syarat 2: SKS tepat 3 -> zona Kuning\n        return \"Matkul Reguler\", \"#FACC15\"               # Bisa dipecah jadi: beban, warna = klasifikasi_beban(...)\n    else:                                                # Syarat 3: Sisanya (SKS 1 atau 2) -> zona Hijau\n        return \"Matkul Ringan\", \"#16A34A\"\n\n\n# 6. FUNGSI VALIDASI INPUT FORM (SATPAM SERVER SEBELUM MENYENTUH DATABASE)\n# Kenapa ditulis terpisah? Biar cukup ditulis 1x, lalu dipakai bareng di /add dan /edit!\n# Parameter existing=None dipakai di kasus ber-status (misal #04 Laundry / #18 Booking)\n# untuk mempertahankan status lama saat Edit (`status = existing['status'] if existing else 'Baru'`).\ndef proses_input(existing=None):\n    # Ambil teks dari form POST; default '' kalau tidak ada, lalu .strip() buang spasi pinggir!\n    matkul = request.form.get(\"mata_kuliah\", \"\").strip()\n    dosen = request.form.get(\"dosen\", \"\").strip()\n    sks_s = request.form.get(\"sks\", \"\").strip()          # Input form HTML selalu masuk sebagai STRING (teks)\n    sem_s = request.form.get(\"semester\", \"\").strip()\n\n    # Validasi 1: Cek kosong + cegah angka nyasar di nama orang pakai any(c.isdigit()...)\n    if not matkul or not dosen or any(c.isdigit() for c in dosen):\n        return None, \"Mata Kuliah dan Nama Dosen (tanpa angka) wajib diisi!\"\n\n    # Validasi 2: \"Sabuk pengaman\" try-except ValueError supaya ketik huruf ke angka TIDAK crash Error 500!\n    # CATATAN: Jangan tulis `except nama:` — wajib tulis class error seperti `except ValueError:`!\n    try:\n        sks = int(sks_s)                                 # Ubah teks jadi bilangan bulat; gagal kalau user ketik '3.5' / 'abc'\n        semester = int(sem_s)                            # [VARIASI KASUS LAIN]: Untuk desimal (BMI/Suhu/Tidur) pakai:\n                                                         # float(teks.replace(\",\", \".\")) biar koma '6,5' tidak error!\n        if not (1 <= sks <= 6) or not (1 <= semester <= 8):  # Cek batas rentang angka yang masuk akal\n            return None, \"Jumlah SKS harus 1 - 6 dan Semester mata kuliah harus 1 - 8!\"\n    except ValueError:\n        return None, \"Jumlah SKS dan Semester wajib berupa bilangan bulat!\"\n\n    # [VARIASI KASUS LAIN - DROPDOWN <select>]:\n    # Jika di kasus lain ada combobox wajib pilih, tambahkan cek tuple whitelist:\n    # if pilihan not in (\"Opsi A\", \"Opsi B\"): return None, \"Pilihan wajib dipilih!\"\n\n    # Jika semua validasi lolos, barulah panggil fungsi aturan bertingkat\n    beban, warna = klasifikasi_beban(sks, semester)      # Unpacking tuple 2 nilai ke variabel `beban` dan `warna`\n    return (matkul, dosen, sks, semester, beban, warna), None  # (data_tuple, error=None)\n\n\n# 7. ROUTE HALAMAN UTAMA '/' — TAMPIL DAFTAR + SEARCH (?q=) + FILTER (?filter=) + NOTIF (?notif=)\n@app.route(\"/\")\ndef index():\n    q = request.args.get(\"q\", \"\").strip()                # Tangkap kata kunci Search dari URL (?q=...)\n    notif = request.args.get(\"notif\", \"\").strip()        # Tangkap pesan sukses dari URL (?notif=...) setelah simpan/edit/hapus\n    conn = connectdb()                                   # Buka koneksi SQLite\n\n    flt = request.args.get(\"filter\", \"\").strip()         # Tangkap tombol Filter dari URL (?filter=...)\n    if flt in ('Matkul Inti / Berat', 'Matkul Reguler', 'Matkul Ringan'):\n        # Pakai tanda '?' (parameterized query) untuk anti-SQL Injection!\n        rows = conn.execute(\"SELECT * FROM krs_matkul WHERE beban = ? ORDER BY id DESC\", (flt,)).fetchall()\n    elif q:\n        # Wildcard `%` di SQL LIKE mencari sepenggal kata di awal/tengah/akhir; ada 2 `?` -> tuple isi 2 elemen!\n        # [VARIASI KASUS #15 TO-DO]: ORDER BY CASE WHEN status='Belum Selesai' THEN 0 ELSE 1 END, id DESC\n        rows = conn.execute(\"SELECT * FROM krs_matkul WHERE mata_kuliah LIKE ? OR dosen LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()\n    else:\n        # `ORDER BY id DESC` menaruh data terbaru yang baru di-input di baris paling atas tabel\n        rows = conn.execute(\"SELECT * FROM krs_matkul ORDER BY id DESC\").fetchall()\n\n    # Query ringkasan angka tunggal (pakai fetchone()[0] untuk ambil 1 angka saja)\n    # `COALESCE(..., 0)` menjaga hasil `SUM()` tetap 0 (bukan `None`) saat tabel masih kosong!\n    # [VARIASI KASUS LAIN]: Ada yang pakai `SELECT COUNT(*) FROM ... WHERE ...` untuk hitung jumlah baris status merah.\n    ringkasan = conn.execute(\"SELECT COALESCE(SUM(sks), 0) FROM krs_matkul\").fetchone()[0]\n    conn.close()                                         # Tutup koneksi sebelum render halaman\n\n    # Kirim seluruh variabel (rows, q, ringkasan, flt, notif) agar bisa dicetak Jinja2 di index.html\n    return render_template(\"index.html\", rows=rows, q=q, ringkasan=ringkasan, flt=flt, notif=notif)\n\n\n# 8. ROUTE TAMBAH DATA '/add' — POLA PRG (POST -> REDIRECT -> GET)\n@app.route(\"/add\", methods=[\"GET\", \"POST\"])\ndef add():\n    if request.method == \"POST\":                         # Jalan HANYA saat user menekan tombol Submit form tambah\n        data, error = proses_input()                     # Jalankan satpam validasi\n        if error:\n            # Jika gagal: tahan di add.html, kirim pesan error + `form=request.form` supaya ketikan lama tidak hilang!\n            return render_template(\"add.html\", error=error, form=request.form)\n        conn = connectdb()\n        conn.execute(\n            \"INSERT INTO krs_matkul (mata_kuliah, dosen, sks, semester, beban, warna) VALUES (?, ?, ?, ?, ?, ?)\",\n            data,                                        # Tuple hasil return proses_input() mengisi ke-6 tanda `?`\n        )\n        conn.commit()                                    # WAJIB! Tanpa commit(), data cuma di RAM lalu hilang saat close()!\n        conn.close()\n        # POLA PRG: Redirect balik ke index (bukan render_template!) biar tombol Refresh F5 tidak kirim data ganda!\n        # Sesuai soal KRS: kirim parameter `notif=...` agar pemberitahuan \"data telah disimpan\" tampil di layar!\n        return redirect(url_for(\"index\", notif=\"Data mata kuliah berhasil disimpan ke database!\"))\n\n    # Saat buka '/add' biasa (GET): tampilkan form kosong\n    return render_template(\"add.html\", form={})\n\n\n# 9. ROUTE UBAH DATA '/edit/<int:id>' — TAMPILKAN DATA LAMA DULU + HITUNG ULANG + KONFIRMASI\n@app.route(\"/edit/<int:id>\", methods=[\"GET\", \"POST\"])\ndef edit(id):                                            # `<int:id>` otomatis menangkap angka ID dari URL ke parameter `id`\n    conn = connectdb()\n    row = conn.execute(\"SELECT * FROM krs_matkul WHERE id = ?\", (id,)).fetchone()  # Ambil 1 baris lama dulu\n    if not row:                                          # Guard 404: jika user mengetik /edit/999 yang tidak ada di DB\n        conn.close()                                     # Tutup koneksi dulu di SEMUA jalur return!\n        return \"Data tidak ditemukan\", 404\n\n    if request.method == \"POST\":                         # Jalan saat user klik 'Simpan Perubahan' (dan klik OK konfirmasi)\n        data, error = proses_input(existing=row)         # Validasi & HITUNG ULANG beban + warna baru jika SKS berubah!\n        if error:\n            conn.close()\n            return render_template(\"edit.html\", row=row, error=error)\n        conn.execute(\n            \"UPDATE krs_matkul SET mata_kuliah = ?, dosen = ?, sks = ?, semester = ?, beban = ?, warna = ? WHERE id = ?\",\n            (*data, id),                                 # `*data` membongkar 6 isi tuple, lalu `id` mengisi `WHERE id = ?`!\n        )\n        conn.commit()                                    # Kunci perubahan ke file krs_prodi.db\n        conn.close()\n        return redirect(url_for(\"index\", notif=\"Data mata kuliah berhasil diperbarui!\"))\n\n    conn.close()                                         # Tutup koneksi untuk request GET awal\n    return render_template(\"edit.html\", row=row)         # Kirim `row` agar data lama tampil dulu di kotak form!\n\n\n# [VARIASI KASUS LAIN — TOMBOL AKSI 1-KLIK SEPERTI /selesai/<id> atau /lunas/<id>]:\n# Di kasus antrean (#04 Laundry, #05 IGD, #18 Booking, #20 Pengaduan), tinggal tambah 1 route singkat:\n# @app.route(\"/selesai/<int:id>\")\n# def selesai(id):\n#     conn = connectdb()\n#     conn.execute(\"UPDATE nama_tabel SET status = 'Selesai' WHERE id = ?\", (id,))\n#     conn.commit(); conn.close()\n#     return redirect(url_for(\"index\"))\n\n\n# 10. ROUTE HAPUS DATA '/delete/<int:id>'\n# Catatan: Dialog kesepakatan \"Yakin hapus?\" ada di tombol <a> pada index.html (`onclick=\"return confirm(...)\"`).\n# Jika user klik Cancel, browser membatalkan klik link sehingga route ini TIDAK pernah terpanggil.\n@app.route(\"/delete/<int:id>\")\ndef delete(id):\n    conn = connectdb()\n    # ATURAN PYTHON: Tuple 1 elemen WAJIB diberi tanda koma `(id,)`! Kalau `(id)` tanpa koma dianggap int biasa -> Error!\n    conn.execute(\"DELETE FROM krs_matkul WHERE id = ?\", (id,))\n    conn.commit()\n    conn.close()\n    return redirect(url_for(\"index\", notif=\"Data mata kuliah berhasil dihapus!\"))\n\n\n# 11. TITIK AWAL PROGRAM SAAT DIJALANKAN (`python -B app.py`)\nif __name__ == \"__main__\":\n    init_db()                                            # Pastikan tabel sudah siap sebelum menerima browser\n    app.run(host=\"0.0.0.0\", port=5000, debug=True)       # Jalankan server web Flask di port 5000",
      "htmlCode": "<!-- 1. Looping tabel & badge warna (templates/index.html) -->\n<tbody>\n            <!-- Mesin looping Jinja2: mengulang <tr> sebanyak baris `rows` dari SQLite -->\n            {% for r in rows %}\n            <tr>\n                <!-- Memanggil kolom pakai nama `r.mata_kuliah` berkat `conn.row_factory = sqlite3.Row` -->\n                <!-- Badge warna pakai class CSS (.badge-red/.badge-yellow/.badge-green) biar 0 error VS Code! -->\n                <td>{{ r.id }}</td><td>{{ r.mata_kuliah }}</td><td>{{ r.dosen }}</td><td>{{ r.sks }}</td><td>{{ r.semester }}</td><td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.beban }}</span></td><td><div class=\"aksi-group\"><a href=\"{{ url_for('edit', id=r.id) }}\" class='btn'>Edit</a> <a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a></div></td>\n            </tr>\n            <!-- Bagian else otomatis muncul kalau database masih kosong (`rows` kosong) -->\n            {% else %}\n            <tr>\n                <td colspan=\"7\" class=\"empty-row\">Belum ada data tersimpan.</td>\n            </tr>\n            {% endfor %}\n        </tbody>\n\n<!-- 2. Form input (templates/add.html) -->\n<form method=\"post\" class=\"form\">\n        <!-- `value=\"{{ form.get('...', '') }}\"`: menjaga ketikan user tidak hilang saat validasi gagal! -->\n        <!-- [VARIASI KASUS LAIN - DROPDOWN <select>]: pakai <option value=\"\">-- Pilih --</option> agar validasi wajib pilih bekerja! -->\n        <label>Mata Kuliah:</label>\n        <input type=\"text\" name=\"mata_kuliah\" value=\"{{ form.get('mata_kuliah', '') }}\" placeholder=\"Contoh: Pemrograman Multiplatform\" required>\n        <label>Dosen Pengampu:</label>\n        <input type=\"text\" name=\"dosen\" value=\"{{ form.get('dosen', '') }}\" placeholder=\"Contoh: Bapak Asroni\" required>\n        <label>Jumlah SKS (1-6):</label>\n        <input type=\"number\" name=\"sks\" value=\"{{ form.get('sks', '') }}\" min=\"1\" max=\"6\" required>\n        <label>Semester Matkul (1-8):</label>\n        <input type=\"number\" name=\"semester\" value=\"{{ form.get('semester', '') }}\" min=\"1\" max=\"8\" required>\n        <div class=\"form-actions\">\n            <button type=\"submit\" class=\"btn primary\">Proses & Simpan</button>\n            <a href=\"{{ url_for('index') }}\" class=\"btn\">Kembali</a>\n        </div>\n    </form>",
      "quizzes": [
        {
          "stage": "Tahap 1 • Kenapa Kode Lama Campur Flask + Tkinter Gagal?",
          "q": "Di soal KRS asli sebelumnya, muncul error karena `app.run(...)` dan `dataKRS().mainloop()` digabung serta file DB beda (`books.db` vs `krs_project.db`). Bagaimana struktur yang benar?",
          "opts": [
            "Pisahkan jadi aplikasi web murni Flask + SQLite dengan 1 database `krs_prodi.db`, 1 tabel `krs_matkul`, dan 1 `app.run()` saja!",
            "Panggil Tkinter di dalam HTML Jinja2",
            "Pakai 2 database berbeda untuk INSERT dan SELECT",
            "Menulis koma di akhir kolom SQL sebelum `)`"
          ],
          "ans": 0,
          "right": "Di UCP 3 kita membuat Web App murni dengan Flask + SQLite (`connectdb()` -> `krs_prodi.db`), bukan Tkinter GUI, dan tabel `CREATE TABLE` tidak boleh ada koma sebelum tanda `)`!",
          "wrong": [
            "",
            "Tkinter hanya untuk aplikasi desktop UCP 2.",
            "Jika INSERT dan SELECT beda tabel/DB, data tidak pernah muncul di layar!",
            "Koma berlebih sebelum `)` bikin `sqlite3.OperationalError: near ')': syntax error`."
          ],
          "code": {
            "file": "app.py",
            "start": 40,
            "hl": [
              2,
              3,
              5
            ],
            "lines": [
              "BASE_DIR = os.path.dirname(os.path.abspath(__file__))",
              "DB_NAME = os.path.join(BASE_DIR, \"krs_prodi.db\")",
              "def init_db():",
              "    conn.execute('''CREATE TABLE IF NOT EXISTS krs_matkul (",
              "        id INTEGER PRIMARY KEY AUTOINCREMENT, mata_kuliah TEXT NOT NULL, ... )''')"
            ]
          }
        },
        {
          "stage": "Tahap 1 • Primary Key Otomatis & Kolom Wajib KRS",
          "q": "Sesuai ketentuan soal Yogi (Karyawan Prodi TI), database lokal harus membuat primary key otomatis beserta mata kuliah, dosen pengampu, jumlah SKS, dan semester. Mana baris kolom yang benar?",
          "opts": [
            "`id INTEGER PRIMARY KEY AUTOINCREMENT, mata_kuliah TEXT NOT NULL, dosen TEXT NOT NULL, sks INTEGER NOT NULL, semester INTEGER NOT NULL`",
            "`id TEXT, semester INTEGER,` (ada koma gantung)",
            "`SELECT ID FROM students`",
            "`nim INTEGER` saja tanpa matkul dan SKS"
          ],
          "ans": 0,
          "right": "`INTEGER PRIMARY KEY AUTOINCREMENT` otomatis membuat ID `1, 2, 3...`, sementara `mata_kuliah`, `dosen`, `sks`, `semester` menyimpan seluruh rincian KRS matkul.",
          "wrong": [
            "",
            "Koma di akhir kolom SQL langsung error syntax!",
            "Nama tabelnya `krs_matkul`, harus konsisten.",
            "Soal KRS Prodi meminta matkul, dosen, SKS, dan semester matkul."
          ],
          "code": {
            "file": "app.py",
            "start": 46,
            "hl": [
              2,
              3,
              4
            ],
            "lines": [
              "CREATE TABLE IF NOT EXISTS krs_matkul (",
              "    id INTEGER PRIMARY KEY AUTOINCREMENT,",
              "    mata_kuliah TEXT NOT NULL, dosen TEXT NOT NULL,",
              "    sks INTEGER NOT NULL, semester INTEGER NOT NULL, ... )"
            ]
          }
        },
        {
          "stage": "Tahap 2 • Klasifikasi Beban SKS Mata Kuliah",
          "q": "Jika mahasiswa mengambil mata kuliah `'Pemrograman Multiplatform'` dengan `sks = 4` dan `semester = 5`, apa kembalian fungsi `klasifikasi_beban(sks, semester)`?",
          "opts": [
            "'Matkul Inti / Berat', '#DC2626'",
            "'Matkul Reguler', '#FACC15'",
            "'Matkul Ringan', '#16A34A'",
            "Ditolak validasi"
          ],
          "ans": 0,
          "right": "Syarat `if sks >= 4:` langsung True -> badge merah `'Matkul Inti / Berat'`!",
          "wrong": [
            "",
            "SKS = 3 baru Matkul Reguler.",
            "SKS <= 2 baru Matkul Ringan.",
            "4 masuk rentang SKS 1-6."
          ],
          "code": {
            "file": "app.py",
            "start": 58,
            "hl": [
              2
            ],
            "lines": [
              "def klasifikasi_beban(sks, semester):",
              "    if sks >= 4: return \"Matkul Inti / Berat\", \"#DC2626\"",
              "    elif sks == 3: return \"Matkul Reguler\", \"#FACC15\"",
              "    return \"Matkul Ringan\", \"#16A34A\""
            ]
          }
        },
        {
          "stage": "Tahap 3 • Mengganti 'except nama:' yang Salah di Kode Lama",
          "q": "Pada kode lama tertulis `except nama:` saat validasi, padahal itu error Python (`TypeError`). Penulisan validasi SKS `1-6`, Semester `1-8`, & dosen tanpa angka yang benar adalah...",
          "opts": [
            "Gunakan `except ValueError:` untuk menangkap angka tidak valid, cek `any(c.isdigit() for c in dosen)`, lalu cek `1 <= sks <= 6` dan `1 <= semester <= 8`",
            "Pakai `except nama:` agar error hilang",
            "Izinkan SKS = 0 atau semester = 20 masuk database",
            "Matikan server saat user salah ketik"
          ],
          "ans": 0,
          "right": "`except` hanya boleh menangkap class Exception seperti `ValueError`, bukan variabel string `nama`!",
          "wrong": [
            "",
            "`except nama:` memicu crash di Python.",
            "SKS harus 1-6 dan semester matkul 1-8.",
            "Server cukup me-return pesan error ke form."
          ],
          "code": {
            "file": "app.py",
            "start": 71,
            "hl": [
              1,
              4,
              5
            ],
            "lines": [
              "if not matkul or not dosen or any(c.isdigit() for c in dosen):",
              "    return None, \"Mata Kuliah dan Nama Dosen (tanpa angka) wajib diisi!\"",
              "try:",
              "    sks = int(sks_s); semester = int(sem_s)",
              "    if not (1 <= sks <= 6) or not (1 <= semester <= 8): ...",
              "except ValueError: ..."
            ]
          }
        },
        {
          "stage": "Tahap 4 • Munculkan Pemberitahuan Setelah Data Disimpan",
          "q": "Ketentuan soal KRS mewajibkan: *'ketika selesai menambahkan data akan memunculkan pemberitahuan bahwa data telah disimpan'*. Bagaimana cara `add()` dan `index()` melakukannya?",
          "opts": [
            "`add()` memanggil `redirect(url_for('index', notif='Data mata kuliah berhasil disimpan ke database!'))`, lalu `index.html` menampilkannya di `{% if notif %}<div class='notif'>{{ notif }}</div>{% endif %}`!",
            "Memanggil `msg.showinfo()` Tkinter dari Flask server",
            "Menampilkan kotak error merah",
            "Mengubah warna tabel jadi hitam"
          ],
          "ans": 0,
          "right": "Di web Flask, kirim parameter `?notif=...` lewat `url_for('index', notif=...)` setelah `conn.commit()`, lalu tangkap `request.args.get('notif', '')` di `index()` untuk dicetak di banner `.notif`!",
          "wrong": [
            "",
            "`tkinter.messagebox` hanya muncul di layar laptop lokal server dan bikin browser macet!",
            "Kotak error hanya untuk kegagalan validasi.",
            "Pemberitahuan memakai banner `.notif` hijau."
          ],
          "code": {
            "file": "app.py",
            "start": 112,
            "hl": [
              2,
              3
            ],
            "lines": [
              "conn.commit(); conn.close()",
              "return redirect(url_for(\"index\", notif=\"Data mata kuliah berhasil disimpan ke database!\"))"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Ringkasan Total SKS Terdaftar (COALESCE SUM)",
          "q": "Pada banner biru ringkasan atas halaman utama KRS, tertulis `'Total SKS Terdaftar'`. Query SQL yang tepat untuk menjumlahkan seluruh SKS mata kuliah adalah...",
          "opts": [
            "`SELECT COALESCE(SUM(sks), 0) FROM krs_matkul`",
            "`SELECT COUNT(*) FROM krs_matkul`",
            "`SELECT SUM(semester) FROM krs_matkul`",
            "`SELECT MAX(sks) FROM krs_matkul`"
          ],
          "ans": 0,
          "right": "`SUM(sks)` menjumlahkan total SKS dari semua mata kuliah yang terdaftar, dan `COALESCE(..., 0)` menjaga hasilnya tetap `0` bila tabel masih kosong.",
          "wrong": [
            "",
            "`COUNT(*)` cuma menghitung jumlah matkul, bukan jumlah total SKS.",
            "Yang dijumlahkan adalah SKS, bukan semester.",
            "`MAX(sks)` hanya mencari SKS tertinggi."
          ],
          "code": {
            "file": "app.py",
            "start": 96,
            "hl": [
              1
            ],
            "lines": [
              "ringkasan = conn.execute(\"SELECT COALESCE(SUM(sks), 0) FROM krs_matkul\").fetchone()[0]"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Pastikan Data Lama Terlihat Sebelum Diubah di Edit",
          "q": "Soal mensyaratkan: *'ketika ingin mengubah data pastikan data yg ingin diubah harus bisa terlihat terlebih dahulu sebelum diubah ke data yg baru'*. Bagaimana `edit.html` menampilkan data lama?",
          "opts": [
            "Mengisi atribut `value=\"{{ row.mata_kuliah }}\"`, `value=\"{{ row.dosen }}\"`, `value=\"{{ row.sks }}\"`, `value=\"{{ row.semester }}\"` dari query `SELECT * FROM krs_matkul WHERE id = ?`",
            "Menyembunyikan input dan langsung UPDATE kosong",
            "Menampilkan tabel kosong saja",
            "Mengambil dari halaman add.html"
          ],
          "ans": 0,
          "right": "Saat `GET /edit/<id>` dibuka, Flask mengambil 1 baris `row = conn.execute(...).fetchone()` dan mengirimnya ke `edit.html` agar nilai lama tampil jelas di kolom form!",
          "wrong": [
            "",
            "User tidak tahu data yang sedang di-edit kalau value-nya kosong.",
            "Memakai form `edit.html` dengan value terisi.",
            "`add.html` selalu kosong untuk tambah baru."
          ],
          "code": {
            "file": "templates/edit.html",
            "start": 13,
            "hl": [
              2,
              4
            ],
            "lines": [
              "<label>Mata Kuliah:</label>",
              "<input type=\"text\" name=\"mata_kuliah\" value=\"{{ row.mata_kuliah }}\" required>",
              "<label>Jumlah SKS (1-6):</label>",
              "<input type=\"number\" name=\"sks\" value=\"{{ row.sks }}\" min=\"1\" max=\"6\" required>"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Pilihan Berubah atau Batal Berubah Setelah Edit",
          "q": "Bagaimana `templates/edit.html` memenuhi syarat *'setelah melakukan perubahan data akan berubah atau batal berubah'*?",
          "opts": [
            "Tombol `Simpan Perubahan` diberi `onclick=\"return confirm('Yakin ingin mengubah data ini?');\"` DAN tersedia link `Batal Ubah` menuju `url_for('index', notif='Perubahan data dibatalkan.')`",
            "Hanya ada tombol Tambah Data saja",
            "Setiap klik Edit langsung menghapus data",
            "Browser menutup jendela otomatis"
          ],
          "ans": 0,
          "right": "User bisa membatalkan perubahan baik lewat tombol Cancel di dialog konfirmasi maupun mengklik tombol `Batal Ubah` sehingga database aman tidak terubah!",
          "wrong": [
            "",
            "Itu halaman `/add`.",
            "Edit memakai `UPDATE`, bukan `DELETE`.",
            "Kembali ke daftar tabel `'/'` dengan notifikasi batal."
          ],
          "code": {
            "file": "templates/edit.html",
            "start": 22,
            "hl": [
              2,
              3
            ],
            "lines": [
              "<div class=\"form-actions\">",
              "    <button type=\"submit\" class=\"btn primary\" onclick=\"return confirm('Yakin ingin mengubah data ini?');\">Simpan Perubahan</button>",
              "    <a href=\"{{ url_for('index', notif='Perubahan data dibatalkan.') }}\" class=\"btn\">Batal Ubah</a>",
              "</div>"
            ]
          }
        },
        {
          "stage": "Tahap 5 • Hapus Wajib Setuju Kesepakatan Sistem",
          "q": "Soal menyebut: *'sistem dapat menghapus data dgn catatan harus menyetujui kesepakatan dari sistem dan jika tidak maka otomatis membatalkan penghapusan'*. Baris mana di `index.html` yang mengerjakannya?",
          "opts": [
            "Atribut `onclick=\"return confirm('Yakin hapus data ini?');\"` pada link tombol Hapus — jika pilih Cancel, `confirm()` return `false` dan link `/delete/<id>` batal jalan!",
            "Hapus semua baris saat diklik tanpa konfirmasi",
            "Memakai CSS `.danger` untuk membatalkan klik",
            "Route `/delete/<id>` menghapus tabel"
          ],
          "ans": 0,
          "right": "Ketika dialog `confirm(...)` muncul dan user klik Cancel/Batal, nilai balik `false` membatalkan navigasi `<a href=...>` sehingga SQLite tidak tersentuh!",
          "wrong": [
            "",
            "Wajib pakai dialog kesepakatan `confirm()`.",
            "Class `.danger` hanya warna merah tombol.",
            "Route `/delete/<id>` hanya menghapus 1 ID terpilih setelah user klik OK."
          ],
          "code": {
            "file": "templates/index.html",
            "start": 38,
            "hl": [
              1
            ],
            "lines": [
              "<a href=\"{{ url_for('delete', id=r.id) }}\" class='btn danger' onclick=\"return confirm('Yakin hapus data ini?');\">Hapus</a>"
            ]
          }
        },
        {
          "stage": "Tahap 4 • Pencarian Matkul atau Dosen di Daftar KRS",
          "q": "Karyawan Prodi TI mengetik `'Asroni'` di kotak Cari. Mengapa mata kuliah yang diampu dosen tersebut langsung tampil meski user mencari nama dosennya?",
          "opts": [
            "Karena query pencarian memeriksa kedua kolom: `WHERE mata_kuliah LIKE ? OR dosen LIKE ?` dengan parameter `(f'%{q}%', f'%{q}%')`",
            "Karena `filter` menyaring nama dosen",
            "Karena `COALESCE(SUM(sks), 0)` menyaring teks",
            "Karena `ORDER BY id DESC` mencari dosen"
          ],
          "ans": 0,
          "right": "Klausa `OR dosen LIKE ?` memastikan satu kotak Search cukup untuk mencari baik berdasarkan nama mata kuliah maupun nama dosen pengampunya!",
          "wrong": [
            "",
            "Tombol filter di kasus KRS menyaring `beban` SKS.",
            "Ringkasan hanya menghitung total SKS.",
            "`ORDER BY` hanya mengurutkan data terbaru di atas."
          ],
          "code": {
            "file": "app.py",
            "start": 92,
            "hl": [
              2
            ],
            "lines": [
              "elif q:",
              "    rows = conn.execute(\"SELECT * FROM krs_matkul WHERE mata_kuliah LIKE ? OR dosen LIKE ? ORDER BY id DESC\", (f\"%{q}%\", f\"%{q}%\")).fetchall()"
            ]
          }
        }
      ]
    }
  ],
  "interviews": [
    {
      "stage": "Filter & Search",
      "q": "Saat sesi wawancara, penguji membuka `app.py` kamu lalu bertanya: **'Tunjukin bagian kode mana yang menangani tombol Filter status (misal ?filter=Layak) vs kotak Cari (Search)!'** Apa jawabannya?",
      "opts": [
        "Baris `flt = request.args.get('filter', '')` menyaring tepat 1 kategori (`WHERE hasil = ?`), sedangkan `q = request.args.get('q', '')` mencari potongan kata pakai `LIKE ?`",
        "Keduanya sama-sama memakai `request.form.get()` dari POST",
        "Filter dijalankan oleh CSS di `style.css`",
        "Search dijalankan oleh fungsi `init_db()`"
      ],
      "ans": 0,
      "right": "Jawab santai ke penguji: *'Keduanya pakai `request.args.get()` karena lewat URL GET. Yang `filter` cocokin nilai persis (`WHERE kolom = ?`), yang `q` cari potongan teks pakai `LIKE ?`.'*",
      "wrong": [
        "",
        "`request.form.get` hanya untuk POST form.",
        "CSS hanya mengatur tampilan.",
        "`init_db` cuma bikin tabel."
      ],
      "code": {
        "file": "app.py",
        "start": 62,
        "hl": [],
        "lines": [
          "@app.route('/')",
          "def index():",
          "    q = request.args.get('q', '').strip()",
          "    flt = request.args.get('filter', '').strip()",
          "    if flt in ('Prioritas Layak', 'Perlu Verifikasi', 'Tidak Memenuhi'):",
          "        rows = conn.execute('SELECT * FROM pendaftar WHERE hasil = ? ORDER BY id DESC', (flt,)).fetchall()",
          "    elif q:",
          "        rows = conn.execute('SELECT * FROM pendaftar WHERE nama LIKE ? OR nim LIKE ? ORDER BY id DESC', (f'%{q}%', f'%{q}%')).fetchall()"
        ]
      }
    },
    {
      "stage": "Filter & Search",
      "q": "Penguji menunjuk kotak pencarian di `templates/index.html` dan bertanya: **'Kenapa `<form>` pencarian pakai `method=\"get\"` bukan `method=\"post\"`? Lalu di `app.py` ditangkap pakai apa?'**",
      "opts": [
        "Pakai `method='get'` supaya kata kunci muncul di URL (`?q=...`), aman di-refresh, lalu di `app.py` ditangkap lewat `request.args.get('q', '')`",
        "Pakai `method='get'` biar datanya rahasia dan ditangkap lewat `request.form.get('q')`",
        "Karena SQLite melarang POST untuk SELECT",
        "Supaya CSS form hilang"
      ],
      "ans": 0,
      "right": "Jawab ke penguji: *'Search cuma baca data, bukan ubah database, jadi pakai GET biar URL-nya `/?q=...` dan dibaca lewat `request.args.get`.'*",
      "wrong": [
        "",
        "`request.form.get` hanya bisa menangkap POST.",
        "SQLite bebas dipakai di GET maupun POST.",
        "Tidak memengaruhi CSS."
      ],
      "code": {
        "file": "templates/index.html",
        "start": 12,
        "hl": [
          1,
          2
        ],
        "lines": [
          "<form method=\"get\" action=\"{{ url_for('index') }}\" class=\"search-form\">",
          "    <input type=\"text\" name=\"q\" value=\"{{ q }}\" placeholder=\"Cari data...\">",
          "    <button type=\"submit\" class=\"btn\">Cari</button>",
          "</form>"
        ]
      }
    },
    {
      "stage": "Filter & Search",
      "q": "Penguji menunjuk tanda `%` pada `(f'%{q}%', f'%{q}%')` di `app.py` dan bertanya: **'Baris ini fungsinya buat apa dan kenapa tupelnya ada 2 elemen?'**",
      "opts": [
        "`%` bikin pencarian cocok meski kata cuma sepenggal di tengah/awal/akhir; tupel isi 2 elemen karena ada 2 tanda `?` di query (`nama LIKE ? OR nim LIKE ?`)",
        "`%` untuk menghitung diskon persen; tupel isi 2 biar dijalankan 2 kali",
        "`%` untuk menghapus spasi; tupel wajib selalu 2",
        "Supaya mencari hanya ID yang sama persis"
      ],
      "ans": 0,
      "right": "Jawab ke penguji: *'`%` itu wildcard SQL `LIKE` biar cari sepenggal kata aja ketemu; tupelnya 2 karena tanda `?` di SQL-nya ada 2 (kolom nama dan nim).'*",
      "wrong": [
        "",
        "Di SQL LIKE, `%` bukan operator aritmatika.",
        "Hapus spasi itu `.strip()`.",
        "Sama persis itu `=` tanpa `%`."
      ],
      "code": {
        "file": "app.py",
        "start": 88,
        "hl": [
          2
        ],
        "lines": [
          "if q:",
          "    rows = conn.execute('SELECT * FROM konseling WHERE nama LIKE ? OR nim LIKE ? ORDER BY id DESC', (f'%{q}%', f'%{q}%')).fetchall()"
        ]
      }
    },
    {
      "stage": "Filter & Search",
      "q": "Penguji bertanya langsung: **'Coba tunjuk kode di To-Do List kamu yang bikin tugas `Belum Selesai` selalu nongkrong di paling atas meski inputnya lebih lama!'** Mana barisnya?",
      "opts": [
        "`ORDER BY CASE WHEN status = 'Belum Selesai' THEN 0 ELSE 1 END, id DESC`",
        "`CREATE TABLE IF NOT EXISTS tugas (...)`",
        "`SELECT COUNT(*) FROM tugas`",
        "`return redirect(url_for('index'))`"
      ],
      "ans": 0,
      "right": "Jawab ke penguji: *'Ini Pak/Bu, pakai `ORDER BY CASE WHEN`: yang Belum Selesai dikasih nilai urut 0 biar naik ke atas, yang Selesai dikasih nilai 1 biar turun.'*",
      "wrong": [
        "",
        "Itu cuma bikin tabel.",
        "Itu hitung total jumlah baris.",
        "Itu cuma pindah halaman."
      ],
      "code": {
        "file": "app.py",
        "start": 69,
        "hl": [
          1
        ],
        "lines": [
          "rows = conn.execute(\"SELECT * FROM tugas ORDER BY CASE WHEN status = 'Belum Selesai' THEN 0 ELSE 1 END, id DESC\").fetchall()"
        ]
      }
    },
    {
      "stage": "Filter & Search",
      "q": "Penguji menunjuk kotak ringkasan di `app.py`: `SELECT COALESCE(SUM(total), 0) FROM transaksi_laundry` dan bertanya: **'Buat apa sih repot-repot nulis `COALESCE(..., 0)`? Kalau nggak ditulis apa bedanya?'**",
      "opts": [
        "Kalau tabel masih kosong, `SUM(total)` menghasilkan `None` (jelek di web); `COALESCE(..., 0)` mengubah `None` menjadi angka `0` yang rapi!",
        "Untuk membulatkan koma rupiah",
        "Untuk mengurutkan pendapatan dari terbesar",
        "Supaya transaksi bernilai 0 dihapus"
      ],
      "ans": 0,
      "right": "Jawab ke penguji: *'Kalau tabel belum ada isinya, `SUM()` hasilnya `None`. Jadi `COALESCE(..., 0)` ini penahan biar tampilannya angka `0`, bukan tulisan `None`.'*",
      "wrong": [
        "",
        "Pembulatan itu `round()`.",
        "Urutkan itu `ORDER BY`.",
        "SELECT tidak menghapus data."
      ],
      "code": {
        "file": "app.py",
        "start": 74,
        "hl": [
          1
        ],
        "lines": [
          "ringkasan = conn.execute(\"SELECT COALESCE(SUM(total), 0) FROM transaksi_laundry\").fetchone()[0]"
        ]
      }
    },
    {
      "stage": "Validasi Input",
      "q": "Penguji melihat layar VS Code-mu dan bilang: **'Tunjukin di mana kamu nge-validasi NIM harus angka 5-15 digit dan Nama nggak boleh ada angka!'** Baris mana yang kamu tunjuk?",
      "opts": [
        "`if not nama or any(c.isdigit() for c in nama):` dan `if not nim.isdigit() or not (5 <= len(nim) <= 15):` di fungsi `proses_input()`",
        "`conn.row_factory = sqlite3.Row` di `connectdb()`",
        "`{% for r in rows %}` di `index.html`",
        "`app.run(debug=True)` di paling bawah"
      ],
      "ans": 0,
      "right": "Langsung tunjuk blok `if` di awal `proses_input()`: *'Di sini Pak/Bu: `any(c.isdigit()...)` nolak nama yang ada angkanya, `.isdigit()` & `len(nim)` mastiin NIM murni angka 5-15 digit.'*",
      "wrong": [
        "",
        "Itu cuma setting baca kolom SQLite.",
        "Itu perulangan tabel HTML.",
        "Itu menyalakan server Flask."
      ],
      "code": {
        "file": "app.py",
        "start": 50,
        "hl": [],
        "lines": [
          "def proses_input(existing=None):",
          "    nama = request.form.get('nama', '').strip()",
          "    nim = request.form.get('nim', '').strip()",
          "    if not nama or any(c.isdigit() for c in nama):",
          "        return None, 'Nama tidak boleh kosong atau berisi angka!'",
          "    if not nim.isdigit() or not (5 <= len(nim) <= 15):",
          "        return None, 'NIM wajib berupa angka 5 - 15 digit!'"
        ]
      }
    },
    {
      "stage": "Validasi Input",
      "q": "Penguji menunjuk blok `try: semester = int(sem_s) ... except ValueError:` di VS Code-mu lalu bertanya: **'Kalau `try-except` ini dihapus, apa efeknya waktu user ngetik huruf `dua`?'**",
      "opts": [
        "Aplikasi langsung crash Error 500 (ValueError) di browser karena `int('dua')` gagal! `try-except` menangkapnya biar muncul pesan error rapi di form.",
        "SQLite otomatis mengubah `'dua'` jadi angka `2`",
        "Browser otomatis memblokir sebelum POST tanpa error apa pun",
        "Data tersimpan dengan semester = 0"
      ],
      "ans": 0,
      "right": "Jawab ke penguji: *'Analogi sabuk pengaman: kalau ada user nakal masukin huruf ke `int()`, tanpa `try-except` server langsung crash 500. Dengan ini errornya ketangkep dan balik ke form.'*",
      "wrong": [
        "",
        "Python/SQLite tidak menerjemahkan kata 'dua'.",
        "Jika tipe input text atau di-bypass inspect, server tetap menerima 'dua'.",
        "Tidak tersimpan sama sekali."
      ],
      "code": {
        "file": "app.py",
        "start": 58,
        "hl": [
          1,
          2,
          5,
          6
        ],
        "lines": [
          "try:",
          "    semester = int(sem_s)",
          "    if not (1 <= semester <= 14):",
          "        return None, 'Semester harus bilangan bulat 1 - 14!'",
          "except ValueError:",
          "    return None, 'Semester harus bilangan bulat 1 - 14!'"
        ]
      }
    },
    {
      "stage": "Validasi Input",
      "q": "Penguji bertanya: **'Di `add.html` kan kamu sudah pasang atribut `required` dan `min=\"1\" max=\"10\"`. Ngapain capek-capek nulis validasi ulang lagi di Python `app.py`?'**",
      "opts": [
        "Atribut HTML itu cuma 'satpam luar' di browser yang gampang diakali lewat Inspect Element; validasi Python di server itu 'satpam dalam' penjamin isi database tetap bersih!",
        "Karena Flask akan error syntax kalau Python tidak punya `if`",
        "Agar halaman HTML berubah menjadi warna merah semua",
        "Supaya database SQLite tidak perlu `CREATE TABLE`"
      ],
      "ans": 0,
      "right": "Ini pertanyaan paling sering keluar di interview! Langsung pakai analogi: *'HTML itu satpam luar yang gampang di-bypass via Inspect Element. Python itu satpam dalam di server biar data ngaco nggak masuk DB.'*",
      "wrong": [
        "",
        "Python tidak mewajibkan `if`.",
        "CSS yang mengatur warna.",
        "`CREATE TABLE` tetap wajib."
      ],
      "code": {
        "file": "app.py",
        "start": 68,
        "hl": [
          2,
          3
        ],
        "lines": [
          "# Satpam server: tetap menolak input luar batas meski HTML di-Inspect!",
          "if not (1 <= tingkat_stres <= 10):",
          "    return None, 'Tingkat stres harus bilangan bulat 1 - 10!'"
        ]
      }
    },
    {
      "stage": "Validasi Input",
      "q": "Penguji menunjuk `.replace(',', '.')` di `tidur_s = request.form.get('jam_tidur', '').strip().replace(',', '.')` dan nanya: **'Baris ini kenapa perlu ditulis?'**",
      "opts": [
        "Karena di Indonesia orang sering ngetik desimal pakai koma `'6,5'`, padahal `float()` di Python cuma ngerti titik `'6.5'`",
        "Untuk membuang angka di belakang koma",
        "Supaya spasi berubah menjadi titik",
        "Karena SQLite melarang angka desimal"
      ],
      "ans": 0,
      "right": "Jawab ke penguji: *'Biar user yang ngetik jam tidur `6,5` atau IPK `3,75` nggak kena error saat dikonversi `float()` — komanya otomatis diganti titik.'*",
      "wrong": [
        "",
        "Angka desimal tetap utuh.",
        "Menghapus spasi pinggir itu `.strip()`.",
        "SQLite punya tipe `REAL` untuk desimal."
      ],
      "code": {
        "file": "app.py",
        "start": 52,
        "hl": [
          1,
          2
        ],
        "lines": [
          "tidur_s = request.form.get('jam_tidur', '').strip().replace(',', '.')",
          "jam_tidur = float(tidur_s)"
        ]
      }
    },
    {
      "stage": "Validasi Input",
      "q": "Penguji menunjuk `def proses_input(existing=None):` di `app.py` dan nanya: **'Kenapa ada parameter `existing=None` di situ? Dipakainya di mana aja?'**",
      "opts": [
        "Biar fungsi validasi cukup ditulis 1x buat `/add` (`existing=None` -> status awal baru) DAN `/edit/<id>` (`existing=row` -> pertahankan status layanan lama!)",
        "Untuk menghapus data lama otomatis saat `/add`",
        "Supaya tabel bisa menyimpan 2 baris kembar",
        "Karena Flask memaksa setiap fungsi punya parameter `existing`"
      ],
      "ans": 0,
      "right": "Jawab ke penguji: *'Supaya nggak nulis kode validasi dobel di `/add` dan `/edit`. Waktu `/add`, `existing` kosong jadi status diisi awal; waktu `/edit`, `existing=row` dipakai biar status lama nggak ke-reset.'*",
      "wrong": [
        "",
        "Tidak menghapus data lama.",
        "Bukan soal data kembar.",
        "Itu parameter buatan kita sendiri."
      ],
      "code": {
        "file": "app.py",
        "start": 50,
        "hl": [
          1,
          3
        ],
        "lines": [
          "def proses_input(existing=None):",
          "    ...",
          "    status = existing['status'] if existing else 'Belum Selesai'",
          "    return (..., status), None"
        ]
      }
    },
    {
      "stage": "Logika & Warna",
      "q": "Penguji menunjuk baris pemanggilan `hasil, warna = prediksi_risiko(...)` dan bertanya: **'Kenapa satu fungsi bisa ditaruh ke 2 variabel sebelah kiri tanda `=` gitu?'**",
      "opts": [
        "Karena fungsi `prediksi_risiko()` melakukan `return` 2 nilai sekaligus (tuple: teks hasil + kode warna hex), lalu dipecah langsung ke 2 variabel!",
        "Karena `hasil` dan `warna` nilainya selalu sama persis",
        "Karena Python otomatis membuat database dari 2 variabel itu",
        "Itu sebenarnya 1 string panjang"
      ],
      "ans": 0,
      "right": "Jawab ke penguji: *'Di Python fungsi bisa me-return 2 nilai langsung sebagai tuple `(label, warna)`, terus dipecah (unpacking) ke variabel `hasil, warna` buat disimpan ke SQLite.'*",
      "wrong": [
        "",
        "Nilainya berbeda: 1 teks status, 1 kode warna hex.",
        "Belum menyentuh DB sampai `conn.execute`.",
        "Kalau ditangkap 1 variabel baru jadi tuple, tapi ini dipecah ke 2 variabel."
      ],
      "code": {
        "file": "app.py",
        "start": 35,
        "hl": [
          2,
          3,
          5
        ],
        "lines": [
          "def prediksi_risiko(jam_tidur, tingkat_stres, kecemasan):",
          "    if tingkat_stres >= 8: return 'Risiko Tinggi', '#DC2626'",
          "    elif 5 <= tingkat_stres <= 7: return 'Risiko Sedang', '#FACC15'",
          "    return 'Risiko Rendah', '#16A34A'",
          "hasil, warna = prediksi_risiko(jam_tidur, tingkat_stres, kecemasan)"
        ]
      }
    },
    {
      "stage": "Logika & Warna",
      "q": "Penguji menunjuk `index.html` baris class `.badge-red` / `.badge-yellow` / `.badge-green` dan bertanya: **'Bagaimana caranya warna badge tabel bisa otomatis berubah merah/kuning/hijau saat tampil?'**",
      "opts": [
        "Kode warna hex (`#DC2626` dll) ikut disimpan di kolom `warna` SQLite, lalu Jinja2 di `index.html` memetakan ke class CSS `.badge-red`, `.badge-yellow`, atau `.badge-green` (bersih tanpa garis merah VS Code!)",
        "Browser menebak warna dari panjang nama mahasiswa",
        "Flask mengedit file `style.css` tiap ada data masuk",
        "SQLite punya warna bawaan merah-kuning-hijau"
      ],
      "ans": 0,
      "right": "Jawab ke penguji: *'Fungsi aturan ngembaliin kode hex warna -> ikut saya simpan di kolom `warna` DB -> pas tampil di HTML dicek Jinja2 untuk memilih class CSS `.badge-red`/`.badge-yellow`/`.badge-green`.'*",
      "wrong": [
        "",
        "Tidak menebak dari panjang teks.",
        "CSS file statis tidak diubah tiap input.",
        "SQLite hanya menyimpan teks string hex-nya."
      ],
      "code": {
        "file": "templates/index.html",
        "start": 27,
        "hl": [
          1
        ],
        "lines": [
          "<td><span class=\"badge {% if r.warna == '#DC2626' %}badge-red{% elif r.warna == '#FACC15' %}badge-yellow{% else %}badge-green{% endif %}\">{{ r.hasil }}</span></td>"
        ]
      }
    },
    {
      "stage": "Logika & Warna",
      "q": "Penguji menjebakmu: **'Di kodemu, kenapa `if tingkat_stres >= 8:` ditaruh paling atas? Kalau aku balik `if tingkat_stres >= 5:` duluan apa yang rusak?'**",
      "opts": [
        "Kalau `>= 5` di atas, angka stres `9` dan `10` ikut terjebak di cabang `>= 5` (Kuning) sehingga Risiko Tinggi Merah TIDAK PERNAH keluar!",
        "Server error `SyntaxError` karena angka 5 lebih kecil",
        "Warna hijau yang bakal keluar terus",
        "Nggak ada yang rusak, sama aja"
      ],
      "ans": 0,
      "right": "Jawab ke penguji: *'`if-elif` berhenti di cabang PERTAMA yang benar. Jadi syarat paling kritis/berat (`>= 8`) wajib dicek paling atas dulu.'*",
      "wrong": [
        "",
        "Secara sintaks Python sah, hanya logika bisnisnya rusak.",
        "Angka >= 5 nyangkut di Kuning.",
        "Sangat berbeda hasilnya!"
      ],
      "code": {
        "file": "app.py",
        "start": 36,
        "hl": [
          1,
          2
        ],
        "lines": [
          "if tingkat_stres >= 8:        return 'Risiko Tinggi', '#DC2626'",
          "elif 5 <= tingkat_stres <= 7: return 'Risiko Sedang', '#FACC15'"
        ]
      }
    },
    {
      "stage": "Logika & Warna",
      "q": "Penguji mengetes fitur Edit di browser lalu menunjuk VS Code-mu: **'Waktu aku ganti nilai stres dari 9 jadi 3 di halaman Edit, kok badge-nya langsung ikut berubah hijau? Proses hitung ulangnya di baris mana?'**",
      "opts": [
        "Di dalam route `/edit/<int:id>` saat `POST`, ia memanggil `proses_input(existing=row)` yang otomatis menjalankan ulang `prediksi_risiko()` sebelum `UPDATE`",
        "CSS otomatis menghitung ulang nilai stres di browser",
        "Route `/edit` menghapus baris lama lalu buka `/add`",
        "SQLite menghitungnya lewat trigger database"
      ],
      "ans": 0,
      "right": "Jawab ke penguji: *'Di `/edit` saya panggil `proses_input(existing=row)` lagi Pak/Bu, jadi aturan `if-elif` dan warna dihitung ulang baru di-`UPDATE` ke SQLite.'*",
      "wrong": [
        "",
        "CSS cuma mewarnai, tidak menghitung logika.",
        "Pakai perintah SQL `UPDATE`, bukan `DELETE`+`INSERT`.",
        "Tidak memakai SQL trigger."
      ],
      "code": {
        "file": "app.py",
        "start": 114,
        "hl": [
          2,
          5
        ],
        "lines": [
          "if request.method == 'POST':",
          "    data, error = proses_input(existing=row)",
          "    if error: conn.close(); return render_template('edit.html', row=row, error=error)",
          "    conn.execute('UPDATE konseling SET ..., hasil=?, warna=? WHERE id=?', (*data, id))"
        ]
      }
    },
    {
      "stage": "Logika & Warna",
      "q": "Penguji menunjuk rule CSS `.badge-yellow { background: #FACC15; color: #000; }` dan nanya: **'Kenapa cuma kuning yang `color: #000` sedangkan merah dan hijau `#fff`?'**",
      "opts": [
        "Biar khusus badge warna kuning (`#FACC15`) tulisannya hitam (`#000`) supaya tajam terbaca, sedangkan merah & hijau tulisannya putih (`#fff`)",
        "Supaya badge kuning hilang dari tabel",
        "Untuk membedakan halaman Add dan Edit",
        "Karena `#FACC15` itu kode warna hitam"
      ],
      "ans": 0,
      "right": "Jawab ke penguji: *'Soal kontras mata Pak/Bu — teks putih di atas kuning terang itu silau nggak kebaca, jadi dibikin hitam khusus di class `.badge-yellow`.'*",
      "wrong": [
        "",
        "Badge kuning tetap muncul tajam.",
        "Itu hanya di tabel `index.html` via `style.css`.",
        "`#FACC15` adalah warna kuning."
      ],
      "code": {
        "file": "static/style.css",
        "start": 96,
        "hl": [
          2
        ],
        "lines": [
          ".badge-red { background: #DC2626; color: #fff; }",
          ".badge-yellow { background: #FACC15; color: #000; }",
          ".badge-green { background: #16A34A; color: #fff; }"
        ]
      }
    },
    {
      "stage": "SQLite & CRUD",
      "q": "Penguji menunjuk baris ke-3 di `connectdb()`: `conn.row_factory = sqlite3.Row`. **'Coba jelasin baris ini gunanya buat apa di aplikasi kamu!'**",
      "opts": [
        "Supaya kolom hasil `SELECT` punya 'stiker nama' — bisa dipanggil `r.nama` / `r['nama']` di Python & HTML, bukan tebak nomor index `r[1]`",
        "Supaya SQLite otomatis membuat ID berurutan 1, 2, 3",
        "Untuk menyimpan data secara permanen ke disk",
        "Biar database aman dari SQL Injection"
      ],
      "ans": 0,
      "right": "Jawab pakai analogi gampang: *'Ini ngasih stiker nama ke kolom hasil SELECT Pak/Bu. Kalau nggak pakai ini, di HTML saya harus nebak `r[1]`, `r[2]`, rawan ketuker kalau kolom nambah.'*",
      "wrong": [
        "",
        "ID otomatis itu `AUTOINCREMENT`.",
        "Simpan ke disk itu `conn.commit()`.",
        "Cegah SQL Injection itu tanda `?`."
      ],
      "code": {
        "file": "app.py",
        "start": 10,
        "hl": [
          3
        ],
        "lines": [
          "def connectdb():",
          "    conn = sqlite3.connect(DB_NAME)",
          "    conn.row_factory = sqlite3.Row",
          "    return conn"
        ]
      }
    },
    {
      "stage": "SQLite & CRUD",
      "q": "Penguji menunjuk `conn.commit()` di `add()` / `edit()` / `delete()`: **'Misal baris `conn.commit()` ini aku hapus, pas disubmit browser muncul error apa?'**",
      "opts": [
        "Nggak muncul error apa pun di browser, TAPI datanya hilang nggak tersimpan ke file `.db` pas `conn.close()` jalan!",
        "Langsung error 500 merah di browser",
        "Seluruh file `.db` terhapus",
        "Terminal VS Code otomatis mati"
      ],
      "ans": 0,
      "right": "Jawab pakai analogi laptop/RAM: *'Nggak ada error Pak/Bu, tapi data cuma numpang lewat di RAM lalu dibatalin pas koneksi ditutup — karena `commit()` itu tombol Save ke harddisk `.db`!'*",
      "wrong": [
        "",
        "Justru jebakannya karena tidak muncul error sama sekali.",
        "Data lama aman, hanya transaksi baru yang batal.",
        "Server Flask tetap jalan."
      ],
      "code": {
        "file": "app.py",
        "start": 103,
        "hl": [
          3
        ],
        "lines": [
          "conn = connectdb()",
          "conn.execute('INSERT INTO ... VALUES (...)', data)",
          "conn.commit()",
          "conn.close()"
        ]
      }
    },
    {
      "stage": "SQLite & CRUD",
      "q": "Penguji menunjuk `(?, ?, ?)` pada `conn.execute(...)` lalu nanya: **'Kenapa nggak langsung pakai f-string `VALUES ('{nama}')` aja biar singkat?'**",
      "opts": [
        "Untuk mencegah serangan SQL Injection sekaligus aman kalau user input nama ber-kutip kayak `Ma'ruf` (f-string langsung error SQL syntax!)",
        "Karena f-string dilarang di Flask",
        "Karena tanda `?` mempercepat render CSS",
        "Agar tipe angka berubah menjadi teks"
      ],
      "ans": 0,
      "right": "Jawab ke penguji: *'Pertama buat keamanan anti-SQL Injection, kedua kalau ada mahasiswa namanya pakai petik satu `Ma\\'ruf`, pakai `?` tetep aman nggak bikin SQL error.'*",
      "wrong": [
        "",
        "f-string sah di Python, tapi bahaya di SQL query.",
        "Tidak terkait CSS.",
        "Tipe data tetap terjaga."
      ],
      "code": {
        "file": "app.py",
        "start": 117,
        "hl": [
          1
        ],
        "lines": [
          "conn.execute('UPDATE konseling SET nama = ?, nim = ? WHERE id = ?', (nama, nim, id))"
        ]
      }
    },
    {
      "stage": "SQLite & CRUD",
      "q": "Penguji menunjuk `/delete/<int:id>` dan bertanya: **'Kenapa di parameter `conn.execute('DELETE FROM ... WHERE id = ?', (id,))` setelah `id` harus ada tanda koma `(id,)`?'**",
      "opts": [
        "Karena `execute()` wajib menerima tuple; di Python `(id)` tanpa koma dianggap angka biasa, sedangkan `(id,)` adalah tuple isi 1 elemen!",
        "Karena SQLite minta 2 parameter wajib",
        "Supaya menghapus semua baris selain `id`",
        "Biar nggak usah pakai `conn.commit()`"
      ],
      "ans": 0,
      "right": "Jawab ke penguji: *'Aturan Python Pak/Bu: kurung `(id)` tanpa koma dianggap kurung matematika biasa (int), jadi `execute()` protes butuh tuple — makanya wajib `(id,)`.'*",
      "wrong": [
        "",
        "Cuma ada 1 tanda `?`, komanya cuma penanda tuple Python.",
        "`WHERE id = ?` tetap menghapus 1 ID saja.",
        "`commit()` tetap wajib."
      ],
      "code": {
        "file": "app.py",
        "start": 125,
        "hl": [
          2
        ],
        "lines": [
          "@app.route('/delete/<int:id>')",
          "def delete(id):",
          "    conn = connectdb()",
          "    conn.execute('DELETE FROM konseling WHERE id = ?', (id,))",
          "    conn.commit(); conn.close(); return redirect(url_for('index'))"
        ]
      }
    },
    {
      "stage": "SQLite & CRUD",
      "q": "Penguji membuka URL `/edit/999` yang ID-nya belum ada, lalu bertanya: **'Kode mana di fungsi `edit(id)` yang nahan biar halaman kamu nggak crash 500?'**",
      "opts": [
        "`row = conn.execute(...).fetchone()` diikuti `if not row: conn.close(); return 'Data tidak ditemukan', 404`",
        "`if request.method == 'POST':`",
        "`conn.commit()`",
        "`SELECT * FROM konseling ORDER BY id DESC`"
      ],
      "ans": 0,
      "right": "Jawab ke penguji: *'Pakai `if not row:` setelah `.fetchone()` Pak/Bu. Kalau ID-nya nggak ada, `fetchone()` hasilnya `None`, jadi langsung distop dengan pesan 404.'*",
      "wrong": [
        "",
        "Error terjadi waktu GET `/edit/999` sebelum POST.",
        "GET edit tidak melakukan commit.",
        "Itu di route `index()`."
      ],
      "code": {
        "file": "app.py",
        "start": 107,
        "hl": [],
        "lines": [
          "@app.route('/edit/<int:id>', methods=['GET', 'POST'])",
          "def edit(id):",
          "    conn = connectdb()",
          "    row = conn.execute('SELECT * FROM konseling WHERE id = ?', (id,)).fetchone()",
          "    if not row:",
          "        conn.close()",
          "        return 'Data tidak ditemukan', 404"
        ]
      }
    },
    {
      "stage": "Jinja2 & Live-Edit",
      "q": "Penguji menunjuk file `templates/index.html` di VS Code: **'Jelasin blok `{% for r in rows %} ... {% else %} ... {% endfor %}` ini fungsinya buat apa!'**",
      "opts": [
        "Untuk mengulang baris tabel `<tr>` otomatis sebanyak data dari SQLite; dan kalau tabel masih kosong (`rows` kosong), otomatis tampil bagian `{% else %}` ('Belum ada data tersimpan')",
        "Untuk menghapus data lama dari database",
        "Untuk memvalidasi form saat POST",
        "Supaya CSS berjalan di HTML"
      ],
      "ans": 0,
      "right": "Jawab pakai analogi gampang: *'Ini mesin fotokopi baris Jinja2 Pak/Bu. Ada 5 data di SQLite -> otomatis dicetak 5 baris `<tr>`. Kalau 0 data -> langsung nampilin tulisan `{% else %}`.'*",
      "wrong": [
        "",
        "Jinja2 hanya merender tampilan HTML.",
        "Validasi berjalan di Python `app.py`.",
        "CSS dipanggil lewat `<link>`."
      ],
      "code": {
        "file": "templates/index.html",
        "start": 25,
        "hl": [
          1,
          3,
          5
        ],
        "lines": [
          "{% for r in rows %}",
          "<tr><td>{{ r.id }}</td><td>{{ r.nama }}</td>...</tr>",
          "{% else %}",
          "<tr><td colspan='9'>Belum ada data tersimpan.</td></tr>",
          "{% endfor %}"
        ]
      }
    },
    {
      "stage": "Jinja2 & Live-Edit",
      "q": "Penguji menunjuk `templates/edit.html` dan bertanya: **'Kenapa di `<input>` kamu pakai `value=\"{{ row.nama }}\"`, tapi di `<select>` kamu nulis `{% if row.kecemasan == 'Tinggi' %}selected{% endif %}`?'**",
      "opts": [
        "Karena kotak teks `<input>` menerima nilai lewat atribut `value=`, sedangkan dropdown `<select>` memilih opsi default lewat atribut `selected` di dalam tag `<option>`-nya!",
        "Karena `<select>` tidak didukung oleh Jinja2",
        "Supaya `<select>` tidak bisa diklik lagi saat Edit",
        "Karena `row.kecemasan` bertipe integer"
      ],
      "ans": 0,
      "right": "Jawab ke penguji: *'Aturan tag HTML-nya memang beda: `<input>` pakai `value=`, kalau `<select>` pilihannya ditandai pakai `selected` di tag `<option>` yang cocok dengan isi database.'*",
      "wrong": [
        "",
        "Jinja2 mendukung penuh semua tag HTML.",
        "User tetap bebas memilih opsi lain.",
        "`kecemasan` bertipe TEXT."
      ],
      "code": {
        "file": "templates/edit.html",
        "start": 14,
        "hl": [
          1,
          4
        ],
        "lines": [
          "<input type=\"text\" name=\"nama\" value=\"{{ row.nama }}\" required>",
          "<select name=\"kecemasan\" required>",
          "    <option value=\"\">-- Pilih --</option>",
          "    <option value=\"Tinggi\" {% if (row.kecemasan) == 'Tinggi' %}selected{% endif %}>Tinggi</option>",
          "</select>"
        ]
      }
    },
    {
      "stage": "Jinja2 & Live-Edit",
      "q": "Penguji menunjuk bagian `<link rel='stylesheet' href=\"{{ url_for('static', filename='style.css') }}\">` di `edit.html`: **'Kenapa nggak ditulis pendek aja `href='static/style.css'`?'**",
      "opts": [
        "Kalau ditulis relatif `static/style.css`, pas buka `/edit/1` browser nyarinya ke `/edit/static/style.css` dan CSS-nya gagal keload (404)! `url_for('static', ...)` selalu aman.",
        "Karena HTML melarang tanda garis miring `/`",
        "Supaya warna background berubah jadi gelap",
        "Biar `app.py` nggak usah `import Flask`"
      ],
      "ans": 0,
      "right": "Jawab ke penguji: *'Kalau di URL bertingkat kayak `/edit/1`, path relatif bakal nyasar ke `/edit/static/style.css`. Dengan `url_for`, Flask selalu ngarahin ke `/static/style.css` yang bener.'*",
      "wrong": [
        "",
        "Garis miring valid di HTML.",
        "Isi CSS sama, hanya alamatnya yang aman.",
        "`Flask` tetap wajib di-import."
      ],
      "code": {
        "file": "templates/edit.html",
        "start": 3,
        "hl": [
          2
        ],
        "lines": [
          "<head>",
          "    <link rel=\"stylesheet\" href=\"{{ url_for('static', filename='style.css') }}\">",
          "</head>"
        ]
      }
    },
    {
      "stage": "Jinja2 & Live-Edit",
      "q": "Pertanyaan Live-Edit Penguji: **'Tambahkan 1 kolom `catatan` di tabel sekarang!'** Selain tambah di HTML & INSERT/UPDATE, langkah WAJIB apa yang harus dilakukan ke file `.db` yang sudah terlanjur ada?",
      "opts": [
        "Hapus dulu file `.db` lama (atau jalankan `ALTER TABLE`), baru run ulang `app.py` supaya `init_db()` membuat tabel ulang dengan kolom `catatan`!",
        "Cukup simpan `app.py` lalu tekan F5 di browser — SQLite otomatis menambah kolomnya",
        "Ganti nama folder project",
        "Ubah `CREATE TABLE IF NOT EXISTS` menjadi `SELECT *`"
      ],
      "ans": 0,
      "right": "Ingat jebakan klasik waktu live-edit! Jawab ke penguji: *'Karena `CREATE TABLE IF NOT EXISTS` dilewati kalau file `.db`-nya sudah ada, jadi file `.db` lama harus dihapus dulu biar tabelnya dibuat ulang pakai kolom baru.'*",
      "wrong": [
        "",
        "F5 browser saja akan langsung memunculkan `OperationalError: no such column`!",
        "Nama folder tidak mengubah skema SQLite.",
        "`SELECT` tidak membuat tabel."
      ],
      "code": {
        "file": "app.py",
        "start": 18,
        "hl": [
          2,
          3
        ],
        "lines": [
          "conn.execute('''",
          "    CREATE TABLE IF NOT EXISTS konseling (",
          "        id INTEGER PRIMARY KEY AUTOINCREMENT, ... , catatan TEXT",
          "    )''')  # IF NOT EXISTS tidak mengupdate file .db yang sudah ada!"
        ]
      }
    },
    {
      "stage": "Jinja2 & Live-Edit",
      "q": "Pertanyaan Live-Edit Penguji: **'Di kode kamu, ubah batas Risiko Tinggi jadi `tingkat_stres >= 7` dan tambah 1 tombol aksi cepat `/verifikasi/<id>`!'** Di file mana saja kamu ngeditnya?",
      "opts": [
        "Cukup ubah angka `>= 8` jadi `>= 7` di fungsi aturan + tambah `@app.route('/verifikasi/<int:id>')` di `app.py`, lalu pasang tombol `{{ url_for('verifikasi', id=r.id) }}` di `index.html`!",
        "Ubah di `add.html` saja tanpa sentuh `app.py`",
        "Ubah di `style.css`",
        "Harus bikin file `app2.py` baru"
      ],
      "ans": 0,
      "right": "Jawab rapi & percaya diri ke penguji: *'Aturan nilai dan route baru ada di `app.py`, terus tombol link aksinya cukup ditambah di kolom Aksi `templates/index.html`.'*",
      "wrong": [
        "",
        "Aturan bertingkat dan route hanya ada di Python `app.py`.",
        "`style.css` cuma styling.",
        "Semua cukup di 1 `app.py`."
      ],
      "code": {
        "file": "app.py",
        "start": 35,
        "hl": [
          2,
          5,
          6
        ],
        "lines": [
          "def prediksi_risiko(jam_tidur, tingkat_stres, kecemasan):",
          "    if tingkat_stres >= 7: return 'Risiko Tinggi', '#DC2626'",
          "...",
          "@app.route('/verifikasi/<int:id>')",
          "def verifikasi(id):",
          "    conn.execute(\"UPDATE ... SET status = 'Terverifikasi' WHERE id = ?\", (id,))"
        ]
      }
    }
  ]
};
