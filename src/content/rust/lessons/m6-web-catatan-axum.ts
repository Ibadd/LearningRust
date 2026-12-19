import type { LessonData } from "@/types/course";

const CARGO_TOML_DEPS = `[dependencies]
axum = "0.8"
tokio = { version = "1", features = ["full"] }
serde = { version = "1", features = ["derive"] }`;

export const webCatatanAxumLesson: LessonData = {
  slug: "membangun-web-catatan-axum",
  moduleId: "modul-6",
  moduleNumber: 6,
  order: 1,
  title: "Membangun Web Catatan dengan Axum",
  shortTitle: "Web Catatan (Axum)",
  subtitle:
    "Gabungkan Struct, Serde, dan Tokio menjadi aplikasi Web Catatan sungguhan yang bisa dibuka di browser pada `http://localhost:3000`.",
  estimatedMinutes: 15,
  objectives: [
    "Memahami 3 pilar aplikasi web Axum: `Router`, Handler, dan State bersama.",
    "Menyiapkan dan menjalankan proyek web Rust lokal memakai `axum` 0.8, `tokio`, dan `serde`.",
    "Membangun halaman HTML interaktif sekaligus API JSON (`GET` dan `POST`) dalam satu file `src/main.rs`.",
  ],
  sections: [
    {
      type: "concept",
      data: {
        id: "m6-l1-c1",
        badge: "Arsitektur Web",
        title: "3 Pilar Axum: `Router`, Handler, dan State Bersama",
        summary:
          "Server web sebenarnya punya alur kerja yang sederhana: menerima permintaan dari browser, memprosesnya, lalu mengirim balasan (berupa halaman HTML atau data JSON). Di Axum 0.8, alur itu dibagi menjadi tiga bagian yang jelas.",
        analogy: {
          title: "Analogi: Resepsionis, Staf Khusus, dan Buku Catatan Bergembok",
          body: "Router adalah resepsionis yang melihat tujuan tamu (misal `GET /` atau `POST /api/notes`) lalu mengarahkannya ke staf yang tepat. Handler adalah staf khusus yang memproses permintaan tersebut. State (`Arc<Mutex<Vec<Note>>>`) adalah buku catatan bersama di ruang kantor yang punya kunci gembok: banyak staf boleh memegang salinan kunci aksesnya (`Arc`), tetapi pada satu waktu hanya satu staf yang boleh membuka gembok untuk menulis (`Mutex`) agar tulisan tidak saling timpa.",
        },
        keyPoints: [
          {
            label: "`Router`",
            text: "Memetakan alamat URL dan metode HTTP (seperti `get` atau `post`) ke fungsi handler, lalu menyimpan state bersama lewat `.with_state(...)`.",
          },
          {
            label: "Handler",
            text: "Fungsi `async` biasa yang mengambil data dari permintaan lewat \"extractor\" seperti `State(...)` atau `Json(...)`, lalu mengembalikan balasan seperti `Html(...)` atau `Json(...)`.",
          },
          {
            label: "`Arc<Mutex<Vec<Note>>>`",
            text: "`Arc` (Atomic Reference Counting) memungkinkan state dibagikan aman ke banyak request paralel; `Mutex` (Mutual Exclusion) memastikan akses baca/tulis antre rapi tanpa tabrakan.",
          },
        ],
        glossary: [
          {
            term: "Router",
            meaning:
              "Pengatur lalu lintas yang mencocokkan alamat URL dengan fungsi handler yang sesuai.",
          },
          {
            term: "Handler",
            meaning:
              "Fungsi `async` yang memproses satu permintaan HTTP dan mengembalikan respons.",
          },
          {
            term: "Arc<Mutex<T>>",
            meaning:
              "Pembungkus standar Rust untuk berbagi data (`Arc`) yang boleh diubah dengan aman (`Mutex`) di banyak tugas async sekaligus.",
          },
        ],
      },
    },
    {
      type: "setup",
      data: {
        id: "m6-l1-s1",
        badge: "Setup Proyek Lokal",
        title: "Langkah Lokal: Menyiapkan Proyek `web-catatan`",
        subtitle:
          "Ikuti 5 langkah berurutan ini di terminal komputermu. Semua berjalan 100% lokal tanpa perlu server atau akun cloud.",
        defaultPlatformId: "windows",
        platforms: [
          {
            id: "windows",
            label: "Windows (PowerShell)",
            steps: [
              {
                id: "m6-s1",
                title: "Buat proyek Cargo baru",
                description:
                  "Buka terminal di folder tempatmu biasa menyimpan latihan, lalu buat proyek baru bernama `web-catatan`.",
                commands: [
                  {
                    label: "Terminal",
                    command: "cargo new web-catatan; cd web-catatan",
                  },
                ],
                note: "Perintah ini membuat folder `web-catatan` berisi `Cargo.toml` dan `src/main.rs`.",
              },
              {
                id: "m6-s2",
                title: "Tambahkan dependency Axum 0.8, Tokio, dan Serde",
                description:
                  "Buka file `Cargo.toml` di editor (VS Code), lalu pastikan bagian `[dependencies]` persis seperti di bawah.",
                commands: [
                  {
                    label: "Cargo.toml",
                    command: CARGO_TOML_DEPS,
                  },
                ],
                note: "Pastikan versi `axum` adalah `\"0.8\"` agar seluruh sintaks di Modul 6 cocok tanpa error.",
              },
              {
                id: "m6-s3",
                title: "Salin kode lengkap ke `src/main.rs`",
                description:
                  "Ganti seluruh isi file `src/main.rs` dengan kode lengkap dari bagian Walkthrough di bawah, lalu simpan (`Ctrl+S` / `Cmd+S`).",
                commands: [
                  {
                    label: "Buka di VS Code",
                    command: "code src/main.rs",
                  },
                ],
                note: "Kalau tidak memakai VS Code, kamu bebas membuka `src/main.rs` dengan editor apa saja.",
              },
              {
                id: "m6-s4",
                title: "Jalankan server lokal",
                description:
                  "Compile dan jalankan server. Kompilasi pertama mungkin butuh 30–60 detik karena Cargo mengunduh crate; berikutnya jauh lebih cepat.",
                commands: [
                  {
                    label: "Terminal",
                    command: "cargo run",
                    expectedOutput: "Server berjalan di http://localhost:3000",
                  },
                ],
                note: "Jika muncul tulisan \"Server berjalan di http://localhost:3000\", artinya servermu sudah siap! Biarkan terminal ini tetap terbuka.",
              },
              {
                id: "m6-s5",
                title: "Buka di browser & coba tambah catatan",
                description:
                  "Buka alamat `http://localhost:3000` di browser favoritmu. Ketik satu catatan di form, klik Simpan, lalu lihat daftar catatan langsung muncul! Untuk menghentikan server nanti, tekan `Ctrl+C` di terminal.",
                commands: [
                  {
                    label: "PowerShell",
                    command: "start http://localhost:3000",
                  },
                ],
                note: "Di Linux, ganti `open` dengan `xdg-open http://localhost:3000` atau ketik alamatnya langsung di browser.",
              },
            ],
          },
          {
            id: "unix",
            label: "macOS / Linux",
            steps: [
              {
                id: "m6-s1",
                title: "Buat proyek Cargo baru",
                description:
                  "Buka terminal di folder tempatmu biasa menyimpan latihan, lalu buat proyek baru bernama `web-catatan`.",
                commands: [
                  {
                    label: "Terminal",
                    command: "cargo new web-catatan && cd web-catatan",
                  },
                ],
                note: "Perintah ini membuat folder `web-catatan` berisi `Cargo.toml` dan `src/main.rs`.",
              },
              {
                id: "m6-s2",
                title: "Tambahkan dependency Axum 0.8, Tokio, dan Serde",
                description:
                  "Buka file `Cargo.toml` di editor (VS Code), lalu pastikan bagian `[dependencies]` persis seperti di bawah.",
                commands: [
                  {
                    label: "Cargo.toml",
                    command: CARGO_TOML_DEPS,
                  },
                ],
                note: "Pastikan versi `axum` adalah `\"0.8\"` agar seluruh sintaks di Modul 6 cocok tanpa error.",
              },
              {
                id: "m6-s3",
                title: "Salin kode lengkap ke `src/main.rs`",
                description:
                  "Ganti seluruh isi file `src/main.rs` dengan kode lengkap dari bagian Walkthrough di bawah, lalu simpan (`Ctrl+S` / `Cmd+S`).",
                commands: [
                  {
                    label: "Buka di VS Code",
                    command: "code src/main.rs",
                  },
                ],
                note: "Kalau tidak memakai VS Code, kamu bebas membuka `src/main.rs` dengan editor apa saja.",
              },
              {
                id: "m6-s4",
                title: "Jalankan server lokal",
                description:
                  "Compile dan jalankan server. Kompilasi pertama mungkin butuh 30–60 detik karena Cargo mengunduh crate; berikutnya jauh lebih cepat.",
                commands: [
                  {
                    label: "Terminal",
                    command: "cargo run",
                    expectedOutput: "Server berjalan di http://localhost:3000",
                  },
                ],
                note: "Jika muncul tulisan \"Server berjalan di http://localhost:3000\", artinya servermu sudah siap! Biarkan terminal ini tetap terbuka.",
              },
              {
                id: "m6-s5",
                title: "Buka di browser & coba tambah catatan",
                description:
                  "Buka alamat `http://localhost:3000` di browser favoritmu. Ketik satu catatan di form, klik Simpan, lalu lihat daftar catatan langsung muncul! Untuk menghentikan server nanti, tekan `Ctrl+C` di terminal.",
                commands: [
                  {
                    label: "macOS / Terminal",
                    command: "open http://localhost:3000",
                  },
                ],
                note: "Di Linux, ganti `open` dengan `xdg-open http://localhost:3000` atau ketik alamatnya langsung di browser.",
              },
            ],
          },
        ],
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m6-l1-w1",
        title: "Walkthrough: Membedah Kode Utuh Web Catatan (Axum 0.8)",
        subtitle:
          "Seluruh aplikasi—halaman HTML, API daftar catatan, dan API tambah catatan—tinggal di satu file `src/main.rs` yang ringkas.",
        filename: "src/main.rs",
        code: `use axum::{
    extract::State,
    response::Html,
    routing::get,
    Json, Router,
};
use serde::{Deserialize, Serialize};
use std::sync::{Arc, Mutex};

#[derive(Clone, Serialize)]
struct Note {
    id: u64,
    isi: String,
}

#[derive(Deserialize)]
struct CreateNote {
    isi: String,
}

type AppState = Arc<Mutex<Vec<Note>>>;

async fn index() -> Html<&'static str> {
    Html(HTML_PAGE)
}

async fn list_notes(State(state): State<AppState>) -> Json<Vec<Note>> {
    let notes = state.lock().unwrap();
    Json(notes.clone())
}

async fn create_note(
    State(state): State<AppState>,
    Json(payload): Json<CreateNote>,
) -> Json<Note> {
    let mut notes = state.lock().unwrap();
    let next_id = notes.iter().map(|n| n.id).max().unwrap_or(0) + 1;
    let note = Note {
        id: next_id,
        isi: payload.isi,
    };
    notes.push(note.clone());
    Json(note)
}

#[tokio::main]
async fn main() {
    let state: AppState = Arc::new(Mutex::new(vec![Note {
        id: 1,
        isi: String::from("Catatan pertama dari Axum 0.8!"),
    }]));

    let app = Router::new()
        .route("/", get(index))
        .route("/api/notes", get(list_notes).post(create_note))
        .with_state(state);

    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000")
        .await
        .unwrap();
    println!("Server berjalan di http://localhost:3000");
    axum::serve(listener, app).await.unwrap();
}

const HTML_PAGE: &str = r#"<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Web Catatan Rust</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 560px; margin: 40px auto; padding: 0 16px; }
    form { display: flex; gap: 8px; margin-bottom: 20px; }
    input { flex: 1; padding: 10px; font-size: 16px; }
    button { padding: 10px 16px; background: #d97706; color: #fff; border: 0; cursor: pointer; }
    li { padding: 10px; border-bottom: 1px solid #e5e7eb; }
  </style>
</head>
<body>
  <h1>Web Catatan Rust</h1>
  <form id="form">
    <input id="isi" placeholder="Tulis catatan baru..." required />
    <button type="submit">Simpan</button>
  </form>
  <ul id="daftar"></ul>
  <script>
    async function muatCatatan() {
      const res = await fetch('/api/notes');
      const data = await res.json();
      document.getElementById('daftar').innerHTML = data
        .map((n) => \`<li><strong>#\${n.id}</strong> \${n.isi}</li>\`)
        .join('');
    }
    document.getElementById('form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = document.getElementById('isi');
      await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isi: input.value }),
      });
      input.value = '';
      muatCatatan();
    });
    muatCatatan();
  </script>
</body>
</html>"#;`,
        steps: [
          {
            title: "Model data & alias `AppState`",
            description:
              "`Note` memakai `Serialize` (dikirim ke browser sebagai JSON) dan `Clone` (agar bisa disalin keluar dari gembok `Mutex`). `CreateNote` memakai `Deserialize` (membaca JSON kiriman form). `AppState` menyingkat tipe `Arc<Mutex<Vec<Note>>>`.",
            highlightLines: [10, 11, 12, 13, 14, 16, 17, 18, 19, 21],
            lineStatus: "normal",
            variables: [
              {
                name: "AppState",
                typeLabel: "type alias",
                value: "Arc<Mutex<Vec<Note>>>",
                location: "heap",
                status: "active",
                note: "Buku catatan bersama bergembok",
              },
            ],
          },
          {
            title: "Handler `GET /` dan `GET /api/notes`",
            description:
              "`index()` mengembalikan halaman HTML utuh. `list_notes` mengambil `State(state)`, membuka gembok dengan `.lock().unwrap()`, lalu mengembalikan salinan daftar catatan dalam bungkus `Json(...)`.",
            highlightLines: [23, 24, 25, 27, 28, 29, 30],
            lineStatus: "normal",
            variables: [
              {
                name: "notes",
                typeLabel: "MutexGuard<Vec<Note>>",
                value: "len=1",
                location: "heap",
                status: "borrowed",
                note: "Gembok terbuka otomatis lepas saat fungsi selesai",
              },
            ],
          },
          {
            title: "Handler `POST /api/notes`",
            description:
              "`create_note` membaca JSON dari browser ke `payload`, membuka gembok mutable, menghitung `next_id` yang selalu unik memakai iterator `.max()`, menyimpan catatan baru ke `Vec`, lalu mengembalikannya sebagai JSON.",
            highlightLines: [32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44],
            lineStatus: "normal",
            variables: [
              {
                name: "next_id",
                typeLabel: "u64",
                value: "2",
                location: "stack",
                status: "active",
                note: "Aman walau nanti ada catatan dihapus",
              },
            ],
          },
          {
            title: "Merakit `Router` & menyalakan server",
            description:
              "`main()` mengisi 1 catatan awal, memasang rute `\"/\"` dan `\"/api/notes\"` (`get` + `post` dalam satu baris), melampirkan `.with_state(state)`, lalu menyalakan server di port 3000 lewat `axum::serve`.",
            highlightLines: [48, 49, 50, 51, 53, 54, 55, 56, 58, 59, 60, 61, 62],
            lineStatus: "success",
            variables: [
              {
                name: "app",
                typeLabel: "Router",
                value: "2 rute aktif",
                location: "heap",
                status: "active",
                note: "`GET /` serta `GET` & `POST /api/notes`",
              },
            ],
            consoleOutput: ["Server berjalan di http://localhost:3000"],
          },
        ],
      },
    },
    {
      type: "quiz",
      data: {
        id: "m6-l1-q1",
        kind: "concept-check",
        title: "Mini-Kuis: Fungsi `Arc` dan `Mutex` pada State Web",
        prompt:
          "Mengapa daftar catatan di aplikasi Axum kita dibungkus dengan `Arc<Mutex<Vec<Note>>>`, bukan langsung `Vec<Note>` biasa?",
        options: [
          {
            id: "a",
            label:
              "Agar daftar catatan bisa dibagikan ke banyak request paralel (`Arc`) sekaligus diubah satu per satu tanpa tabrakan data (`Mutex`)",
          },
          {
            id: "b",
            label: "Karena `Vec<Note>` tidak bisa diubah menjadi JSON oleh Serde",
          },
          {
            id: "c",
            label: "Agar data otomatis tersimpan permanen ke hard disk saat server dimatikan",
          },
          {
            id: "d",
            label: "Karena Axum melarang penggunaan struct di dalam handler",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Tepat! Server web melayani banyak permintaan bersamaan. `Arc` berbagi kepemilikan state secara aman lintas tugas async, sedangkan `Mutex` mencegah dua request menulis ke `Vec` di waktu yang sama.",
      },
    },
    {
      type: "quiz",
      data: {
        id: "m6-l1-q2",
        kind: "find-error",
        title: "Mini-Kuis: Lupa Memasang State di `Router`",
        prompt:
          "Handler `list_notes` membutuhkan `State(state): State<AppState>`, tetapi di `main()` kamu hanya menulis `Router::new().route(\"/api/notes\", get(list_notes))` tanpa `.with_state(state)`. Apa yang terjadi saat `cargo run`?",
        options: [
          {
            id: "a",
            label:
              "Gagal compile—compiler Rust langsung mengingatkan bahwa state belum diberikan ke `Router`",
          },
          {
            id: "b",
            label: "Tetap berhasil compile, tetapi server crash saat alamat dibuka",
          },
          {
            id: "c",
            label: "Axum otomatis membuat `Vec` kosong secara diam-diam",
          },
          {
            id: "d",
            label: "Browser menampilkan halaman kosong tanpa error apa pun",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Benar! Salah satu keunggulan besar Axum + Rust adalah pemeriksaan tipe sejak compile: kalau kamu lupa `.with_state(state)`, program bahkan tidak akan lolos kompilasi.",
      },
    },
  ],
};
