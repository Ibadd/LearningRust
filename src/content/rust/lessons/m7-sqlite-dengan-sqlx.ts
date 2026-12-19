import type { LessonData } from "@/types/course";

const CARGO_TOML_DEPS = `[dependencies]
axum = "0.8"
tokio = { version = "1", features = ["full"] }
serde = { version = "1", features = ["derive"] }
sqlx = { version = "0.8", features = ["runtime-tokio", "sqlite"] }`;

export const sqliteDenganSqlxLesson: LessonData = {
  slug: "menyimpan-data-sqlite-dengan-sqlx",
  moduleId: "modul-7",
  moduleNumber: 7,
  order: 2,
  title: "Menyimpan Data Permanen ke SQLite dengan SQLx",
  shortTitle: "Database SQLite & SQLx",
  subtitle:
    "Upgrade aplikasi Web Catatan Axum 0.8 dari memori sementara ke database SQLite permanen dalam satu file lokal menggunakan crate SQLx 0.8.",
  estimatedMinutes: 25,
  objectives: [
    "Memahami kenapa data di `Mutex<Vec<...>>` hilang saat server dimatikan, dan bagaimana SQLite menyelesaikannya dalam satu file lokal tanpa install server database.",
    "Mengonfigurasi `sqlx` 0.8 (fitur `runtime-tokio` dan `sqlite`) di `Cargo.toml` serta membagikan `SqlitePool` sebagai State di Axum 0.8.",
    "Menjalankan query `CREATE TABLE IF NOT EXISTS`, `INSERT`, `SELECT`, dan `DELETE` secara aman memakai parameter binding (`?`) tanpa risiko SQL injection.",
  ],
  sections: [
    {
      type: "concept",
      data: {
        id: "m7-l2-c1",
        badge: "Penyimpanan Permanen",
        title: "Dari Memori Sementara ke SQLite + `SqlitePool`",
        summary:
          "Di Modul 6, catatan kita disimpan di dalam `Arc<Mutex<Vec<Note>>>` di RAM. Begitu kamu menekan `Ctrl+C` untuk mematikan server, semua catatan langsung lenyap! Dengan SQLite, seluruh data disimpan permanen di satu file lokal (misalnya `catatan.db`) tanpa perlu memasang server database terpisah seperti PostgreSQL atau MySQL.",
        analogy: {
          title: "Analogi: Papan Tulis vs Buku Arsip + Loket Layanan",
          body: "Menyimpan data di `Vec` ibarat menulis di papan tulis kantor: begitu kantor tutup (server mati), papan tulis dihapus bersih. SQLite adalah buku arsip fisik yang tetap tersimpan di lemari walau lampu dimatikan. Sementara `SqlitePool` adalah sekumpulan loket layanan yang siap pakai: setiap handler Axum cukup mengambil satu koneksi dari pool, menjalankan query, lalu mengembalikannya otomatis, bahkan tanpa perlu membungkusnya dengan `Arc<Mutex<...>>` lagi karena `SqlitePool` sudah aman disalin (`Clone`) lintas request!",
        },
        keyPoints: [
          {
            label: "Satu file, nol konfigurasi server",
            text: "SQLite langsung membaca dan menulis ke satu file `catatan.db` di folder proyekmu. Sangat cocok untuk belajar, aplikasi desktop, dan proyek web skala kecil-menengah.",
          },
          {
            label: "`create_if_missing(true)`",
            text: "Dengan `SqliteConnectOptions::from_str(\"sqlite://catatan.db\")?.create_if_missing(true)`, file `catatan.db` akan otomatis dibuat saat server pertama kali dijalankan.",
          },
          {
            label: "`SqlitePool` langsung jadi State Axum",
            text: "Berbeda dari `Vec` yang butuh `Arc<Mutex<...>>`, `SqlitePool` di SQLx secara internal sudah memakai `Arc`. Cukup pasang `.with_state(pool)` di `Router` dan ambil lewat `State(pool): State<SqlitePool>`.",
          },
        ],
        glossary: [
          {
            term: "SQLite",
            meaning:
              "Database relasional ringan yang menyimpan seluruh tabel dan data di dalam satu file lokal.",
          },
          {
            term: "SQLx",
            meaning:
              "Crate database async populer di Rust yang bekerja mulus di atas runtime Tokio.",
          },
          {
            term: "connection pool (SqlitePool)",
            meaning:
              "Kumpulan koneksi database siap pakai yang diatur otomatis agar banyak request web bisa berjalan bersamaan dengan cepat.",
          },
        ],
      },
    },
    {
      type: "concept",
      data: {
        id: "m7-l2-c2",
        badge: "Query Aman",
        title: "Parameter Binding (`?`) & Kenapa Kita Memakai `sqlx::query` Runtime",
        summary:
          "Saat memasukkan teks kiriman pengguna ke dalam perintah SQL, jangan pernah menempelkan teks langsung dengan `format!(\"... '{}'\", input)` karena sangat rentan terhadap serangan SQL injection. SQLx membuat cara yang aman menjadi cara yang paling mudah lewat tanda tanya (`?`) dan `.bind(...)`.",
        keyPoints: [
          {
            label: "Parameter Binding (`?`)",
            text: "Tulis tempat kosong `?` di dalam string SQL, lalu isi nilainya lewat `.bind(nilai)`. SQLite memperlakukan isi `.bind(...)` murni sebagai data, bukan perintah SQL yang bisa membajak database.",
          },
          {
            label: "`sqlx::query(...)` vs `sqlx::query_as::<_, Catatan>(...)`",
            text: "Pakai `sqlx::query(...)` untuk perintah yang tidak mengembalikan baris tabel (seperti `CREATE TABLE`, `INSERT`, `DELETE`). Pakai `sqlx::query_as::<_, Catatan>(...)` untuk `SELECT` agar setiap baris langsung berubah menjadi Struct `Catatan` berkat `#[derive(FromRow)]`.",
          },
          {
            label: "Kenapa versi fungsi (runtime), bukan macro `query!`?",
            text: "SQLx punya macro `query!` yang mengecek SQL saat compile, tetapi butuh memasang `sqlx-cli` dan mengatur variabel lingkungan `DATABASE_URL` terlebih dahulu. Memakai fungsi `sqlx::query` dan `sqlx::query_as` jauh lebih ramah pemula: cukup `cargo run` dan langsung jalan!",
          },
        ],
        callout: {
          tone: "warning",
          title: "Gunakan `i64` untuk kolom `INTEGER` di SQLite",
          body: "Di SQLite, tipe `INTEGER` adalah bilangan bulat bertanda 64-bit. Karena itu, di struct Rust yang memakai `#[derive(FromRow)]`, gunakan `id: i64` (bukan `u64`) agar SQLx bisa memetakan kolom `id` secara langsung tanpa error konversi tipe.",
        },
      },
    },
    {
      type: "setup",
      data: {
        id: "m7-l2-s1",
        badge: "Setup Proyek Lokal",
        title: "Langkah Lokal: Menyiapkan Proyek `web-catatan-sqlite`",
        subtitle:
          "SQLx memerlukan akses file lokal untuk membuat `catatan.db`, sehingga proyek ini dijalankan langsung di komputermu lewat `cargo run`.",
        defaultPlatformId: "windows",
        platforms: [
          {
            id: "windows",
            label: "Windows (PowerShell)",
            steps: [
              {
                id: "m7-s1",
                title: "Buat proyek Cargo baru",
                description:
                  "Buat proyek terpisah bernama `web-catatan-sqlite` agar proyek Modul 6 milikmu tetap rapi sebagai arsip.",
                commands: [
                  {
                    label: "Terminal",
                    command: "cargo new web-catatan-sqlite; cd web-catatan-sqlite",
                  },
                ],
                note: "Kamu akan melihat file `catatan.db` muncul otomatis di folder ini setelah server dijalankan nanti.",
              },
              {
                id: "m7-s2",
                title: "Pasang Axum 0.8, Tokio 1, Serde, dan SQLx 0.8",
                description:
                  "Buka `Cargo.toml` dan isi bagian `[dependencies]` persis seperti di bawah. Fitur `\"runtime-tokio\"` dan `\"sqlite\"` sudah menyertakan mesin SQLite bawaan, jadi kamu tidak perlu install SQLite terpisah.",
                commands: [
                  {
                    label: "Cargo.toml",
                    command: CARGO_TOML_DEPS,
                  },
                ],
                note: "Kompilasi pertama dengan SQLx bisa memakan waktu ~1–2 menit karena Cargo mengompilasi driver SQLite dari sumbernya. Kompilasi selanjutnya akan cepat.",
              },
              {
                id: "m7-s3",
                title: "Salin kode lengkap ke `src/main.rs` & jalankan",
                description:
                  "Salin seluruh kode `src/main.rs` dari bagian Walkthrough di bawah, simpan, lalu jalankan `cargo run`.",
                commands: [
                  {
                    label: "Terminal",
                    command: "cargo run",
                    expectedOutput: "Server SQLite berjalan di http://localhost:3000",
                  },
                ],
                note: "Jika muncul \"Server SQLite berjalan di http://localhost:3000\", coba cek folder proyekmu: file `catatan.db` sudah otomatis terbuat!",
              },
              {
                id: "m7-s4",
                title: "Uji tambah data, matikan server, lalu nyalakan lagi!",
                description:
                  "Kirim 1 catatan lewat terminal, tekan `Ctrl+C` untuk mematikan server, jalankan `cargo run` lagi, lalu cek `GET /catatan`: catatanmu tetap ada!",
                commands: [
                  {
                    label: "PowerShell",
                    command:
                      'Invoke-RestMethod -Method Post -Uri http://localhost:3000/catatan -ContentType "application/json" -Body \'{"isi":"Tersimpan permanen di SQLite!"}\'; Invoke-RestMethod http://localhost:3000/catatan',
                  },
                ],
                note: "Untuk menguji hapus catatan dengan ID 1: `Invoke-RestMethod -Method Delete -Uri http://localhost:3000/catatan/1`.",
              },
            ],
          },
          {
            id: "unix",
            label: "macOS / Linux",
            steps: [
              {
                id: "m7-s1",
                title: "Buat proyek Cargo baru",
                description:
                  "Buat proyek terpisah bernama `web-catatan-sqlite` agar proyek Modul 6 milikmu tetap rapi sebagai arsip.",
                commands: [
                  {
                    label: "Terminal",
                    command: "cargo new web-catatan-sqlite && cd web-catatan-sqlite",
                  },
                ],
                note: "Kamu akan melihat file `catatan.db` muncul otomatis di folder ini setelah server dijalankan nanti.",
              },
              {
                id: "m7-s2",
                title: "Pasang Axum 0.8, Tokio 1, Serde, dan SQLx 0.8",
                description:
                  "Buka `Cargo.toml` dan isi bagian `[dependencies]` persis seperti di bawah. Fitur `\"runtime-tokio\"` dan `\"sqlite\"` sudah menyertakan mesin SQLite bawaan, jadi kamu tidak perlu install SQLite terpisah.",
                commands: [
                  {
                    label: "Cargo.toml",
                    command: CARGO_TOML_DEPS,
                  },
                ],
                note: "Kompilasi pertama dengan SQLx bisa memakan waktu ~1–2 menit karena Cargo mengompilasi driver SQLite dari sumbernya. Kompilasi selanjutnya akan cepat.",
              },
              {
                id: "m7-s3",
                title: "Salin kode lengkap ke `src/main.rs` & jalankan",
                description:
                  "Salin seluruh kode `src/main.rs` dari bagian Walkthrough di bawah, simpan, lalu jalankan `cargo run`.",
                commands: [
                  {
                    label: "Terminal",
                    command: "cargo run",
                    expectedOutput: "Server SQLite berjalan di http://localhost:3000",
                  },
                ],
                note: "Jika muncul \"Server SQLite berjalan di http://localhost:3000\", coba cek folder proyekmu: file `catatan.db` sudah otomatis terbuat!",
              },
              {
                id: "m7-s4",
                title: "Uji tambah data, matikan server, lalu nyalakan lagi!",
                description:
                  "Kirim 1 catatan lewat terminal, tekan `Ctrl+C` untuk mematikan server, jalankan `cargo run` lagi, lalu cek `GET /catatan`: catatanmu tetap ada!",
                commands: [
                  {
                    label: "macOS / Linux",
                    command:
                      'curl -X POST http://localhost:3000/catatan -H "Content-Type: application/json" -d \'{"isi":"Tersimpan permanen di SQLite!"}\' && curl http://localhost:3000/catatan',
                  },
                ],
                note: "Untuk menguji hapus catatan dengan ID 1: `curl -i -X DELETE http://localhost:3000/catatan/1`.",
              },
            ],
          },
        ],
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m7-l2-w1",
        title: "Walkthrough: Server Axum 0.8 dengan Database SQLite (SQLx 0.8)",
        subtitle:
          "Telusuri alur lengkap mulai dari membuat koneksi `SqlitePool`, inisialisasi tabel, hingga handler `GET`, `POST`, dan `DELETE` yang aman dari SQL injection.",
        filename: "src/main.rs",
        code: `use axum::{
    extract::{Path, State},
    http::StatusCode,
    routing::{delete, get},
    Json, Router,
};
use serde::{Deserialize, Serialize};
use sqlx::sqlite::{SqliteConnectOptions, SqlitePoolOptions};
use sqlx::{FromRow, SqlitePool};
use std::str::FromStr;

#[derive(Serialize, FromRow)]
struct Catatan {
    id: i64,
    isi: String,
}

#[derive(Deserialize)]
struct CatatanBaru {
    isi: String,
}

async fn daftar_catatan(
    State(pool): State<SqlitePool>,
) -> Result<Json<Vec<Catatan>>, StatusCode> {
    let rows = sqlx::query_as::<_, Catatan>(
        "SELECT id, isi FROM catatan ORDER BY id DESC",
    )
    .fetch_all(&pool)
    .await
    .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;

    Ok(Json(rows))
}

async fn tambah_catatan(
    State(pool): State<SqlitePool>,
    Json(payload): Json<CatatanBaru>,
) -> Result<(StatusCode, Json<Catatan>), StatusCode> {
    let isi_bersih = payload.isi.trim();
    if isi_bersih.is_empty() {
        return Err(StatusCode::BAD_REQUEST);
    }

    let hasil = sqlx::query("INSERT INTO catatan (isi) VALUES (?)")
        .bind(isi_bersih)
        .execute(&pool)
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;

    let baru = Catatan {
        id: hasil.last_insert_rowid(),
        isi: isi_bersih.to_string(),
    };
    Ok((StatusCode::CREATED, Json(baru)))
}

async fn hapus_catatan(
    State(pool): State<SqlitePool>,
    Path(id): Path<i64>,
) -> Result<StatusCode, StatusCode> {
    let hasil = sqlx::query("DELETE FROM catatan WHERE id = ?")
        .bind(id)
        .execute(&pool)
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;

    if hasil.rows_affected() > 0 {
        Ok(StatusCode::NO_CONTENT)
    } else {
        Ok(StatusCode::NOT_FOUND)
    }
}

#[tokio::main]
async fn main() {
    let opsi = SqliteConnectOptions::from_str("sqlite://catatan.db")
        .expect("URL database tidak valid")
        .create_if_missing(true);

    let pool = SqlitePoolOptions::new()
        .max_connections(5)
        .connect_with(opsi)
        .await
        .expect("Gagal membuka database SQLite");

    sqlx::query(
        "CREATE TABLE IF NOT EXISTS catatan (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            isi TEXT NOT NULL
        )",
    )
    .execute(&pool)
    .await
    .expect("Gagal membuat tabel catatan");

    let app = Router::new()
        .route("/catatan", get(daftar_catatan).post(tambah_catatan))
        .route("/catatan/{id}", delete(hapus_catatan))
        .with_state(pool);

    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000")
        .await
        .unwrap();
    println!("Server SQLite berjalan di http://localhost:3000");
    axum::serve(listener, app).await.unwrap();
}`,
        steps: [
          {
            title: "Model `Catatan` dengan `#[derive(FromRow)]`",
            description:
              "Atribut `FromRow` dari SQLx otomatis memetakan kolom `id` (`i64`) dan `isi` (`String`) dari hasil query SQL ke field struct. `Serialize` tetap dipakai untuk mengirimnya sebagai JSON.",
            highlightLines: [12, 13, 14, 15, 16],
            lineStatus: "normal",
            variables: [
              {
                name: "Catatan",
                typeLabel: "struct",
                value: "Serialize + FromRow",
                location: "stack",
                status: "active",
                note: "Cocok langsung dengan kolom tabel `catatan`",
              },
            ],
          },
          {
            title: "Membuka koneksi `SqlitePool` + auto-create file",
            description:
              "`SqliteConnectOptions::from_str(\"sqlite://catatan.db\")` dengan `.create_if_missing(true)` memastikan file `catatan.db` otomatis dibuat bila belum ada. `SqlitePoolOptions::new().max_connections(5)` menyiapkan hingga 5 koneksi paralel.",
            highlightLines: [77, 78, 79, 81, 82, 83, 84, 85],
            lineStatus: "normal",
            variables: [
              {
                name: "pool",
                typeLabel: "SqlitePool",
                value: "max 5 koneksi",
                location: "heap",
                status: "active",
                note: "Siap dibagikan ke semua handler Axum",
              },
            ],
          },
          {
            title: "Inisialisasi tabel otomatis saat startup",
            description:
              "`CREATE TABLE IF NOT EXISTS` membuat tabel `catatan` hanya pada saat pertama kali dijalankan. Jika server dimatikan lalu dinyalakan ulang, tabel dan datanya tetap aman.",
            highlightLines: [87, 88, 89, 90, 91, 92, 93, 94, 95],
            lineStatus: "normal",
            variables: [
              {
                name: "tabel",
                typeLabel: "SQLite",
                value: "catatan(id, isi)",
                location: "heap",
                status: "active",
                note: "Tersimpan permanen di file `catatan.db`",
              },
            ],
          },
          {
            title: "Membaca semua catatan dengan `sqlx::query_as`",
            description:
              "Handler `daftar_catatan` mengambil `State(pool)` tanpa perlu `.lock()`. `query_as::<_, Catatan>(...).fetch_all(&pool).await` mengubah seluruh baris tabel menjadi `Vec<Catatan>`.",
            highlightLines: [23, 24, 25, 26, 27, 28, 29, 30, 31, 33],
            lineStatus: "success",
            variables: [
              {
                name: "rows",
                typeLabel: "Vec<Catatan>",
                value: "hasil SELECT",
                location: "heap",
                status: "active",
                note: "Diurutkan dari ID terbaru (`DESC`)",
              },
            ],
          },
          {
            title: "Menyimpan catatan baru dengan `.bind()` yang aman",
            description:
              "Tanda `?` diisi lewat `.bind(isi_bersih)` sehingga bebas SQL injection. Setelah `.execute(&pool).await` berhasil, `hasil.last_insert_rowid()` memberi ID baru yang dihasilkan SQLite.",
            highlightLines: [36, 37, 38, 39, 45, 46, 47, 48, 49, 51, 52, 53, 54, 55],
            lineStatus: "success",
            variables: [
              {
                name: "baru",
                typeLabel: "Catatan",
                value: "id: 1, isi: h1",
                location: "heap",
                status: "active",
                heapId: "h1",
                heapValue: '"Tersimpan permanen!"',
                note: "Dikembalikan dengan HTTP 201 Created",
              },
            ],
          },
          {
            title: "Merakit `Router` Axum 0.8 & menyalakan server",
            description:
              "Perhatikan sintaks `\"/catatan/{id}\"` khas Axum 0.8 untuk rute `DELETE`, lalu `.with_state(pool)` membagikan pool ke semua handler.",
            highlightLines: [97, 98, 99, 100, 102, 103, 104, 105, 106],
            lineStatus: "success",
            variables: [
              {
                name: "app",
                typeLabel: "Router",
                value: "GET/POST /catatan, DELETE /catatan/{id}",
                location: "heap",
                status: "active",
              },
            ],
            consoleOutput: ["Server SQLite berjalan di http://localhost:3000"],
          },
        ],
      },
    },
    {
      type: "playground",
      data: {
        id: "m7-l2-p1",
        title: "Eksperimen Cepat: Uji Logika Validasi Catatan (Tanpa Database)",
        description:
          "Catatan penting: kode penuh SQLx + SQLite di atas perlu dijalankan secara lokal di komputermu lewat `cargo run` (karena Rust Playground online tidak menyediakan crate `sqlx` maupun file `catatan.db` permanen). Sambil belajar, kamu bisa langsung menguji fungsi validasi teks catatan + unit test-nya di Rust Playground lewat potongan mandiri di bawah ini.",
        code: `#[derive(Debug, PartialEq)]
struct Catatan {
    id: i64,
    isi: String,
}

fn validasi_isi(input: &str) -> Result<String, &'static str> {
    let bersih = input.trim();
    if bersih.is_empty() {
        return Err("Isi catatan tidak boleh kosong");
    }
    if bersih.chars().count() > 140 {
        return Err("Isi catatan maksimal 140 karakter");
    }
    Ok(bersih.to_string())
}

fn main() {
    match validasi_isi("  Belajar SQLx 0.8 di Rust  ") {
        Ok(teks) => {
            let catatan = Catatan { id: 1, isi: teks };
            println!("Siap simpan ke SQLite: {:?}", catatan);
        }
        Err(pesan) => println!("Ditolak: {}", pesan),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn menerima_catatan_valid() {
        assert_eq!(
            validasi_isi("  Halo SQLite  "),
            Ok(String::from("Halo SQLite"))
        );
    }

    #[test]
    fn menolak_catatan_spasi_saja() {
        assert!(validasi_isi("   ").is_err());
    }
}`,
      },
    },
    {
      type: "quiz",
      data: {
        id: "m7-l2-q1",
        kind: "concept-check",
        title: "Mini-Kuis: Mengapa Memakai `?` dan `.bind(...)` di SQLx?",
        prompt:
          "Saat membuat query `INSERT` atau `DELETE` dengan input dari pengguna di SQLx, apa keuntungan utama memakai placeholder `?` dan `.bind(nilai)` dibandingkan `format!(\"DELETE FROM catatan WHERE id = {}\", id)`?",
        options: [
          {
            id: "a",
            label:
              "Mencegah serangan SQL injection karena nilai yang di-bind selalu diperlakukan sebagai data, bukan potongan perintah SQL",
          },
          {
            id: "b",
            label: "Supaya file `catatan.db` otomatis terenkripsi dengan kata sandi",
          },
          {
            id: "c",
            label: "Karena macro `format!` tidak bisa dipakai di dalam fungsi `async`",
          },
          {
            id: "d",
            label: "Agar query otomatis berjalan tanpa memerlukan `.await`",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Tepat! Parameter binding memisahkan struktur perintah SQL dari data pengguna. Kalaupun ada orang iseng mengirim teks seperti `' OR 1=1 --`, SQLite tetap menganggapnya teks biasa, bukan perintah untuk menghapus atau membocorkan tabel.",
      },
    },
    {
      type: "challenge",
      data: {
        id: "m7-l2-ch1",
        level: "menengah",
        title: "Tantangan: Tambah Status Selesai & Endpoint `PATCH /catatan/{id}/selesai`",
        scenario:
          "Ubah aplikasi `web-catatan-sqlite` agar setiap catatan punya status selesai (belum atau sudah). Tambahkan kolom `selesai INTEGER NOT NULL DEFAULT 0` di tabel SQLite, tampilkan field `selesai: bool` di struct `Catatan`, lalu buat endpoint `PATCH /catatan/{id}/selesai` untuk menandai catatan tertentu sebagai selesai!",
        checklist: [
          {
            id: "m7-ch1-1",
            text: "Perbarui query `CREATE TABLE IF NOT EXISTS` dengan menambahkan kolom `selesai INTEGER NOT NULL DEFAULT 0` (hapus file `catatan.db` lama dulu agar tabel dibuat ulang dengan kolom baru).",
          },
          {
            id: "m7-ch1-2",
            text: "Tambahkan field `selesai: bool` pada struct `Catatan`, lalu perbarui query `SELECT` menjadi `SELECT id, isi, selesai FROM catatan ORDER BY id DESC` dan set `selesai: false` saat membuat `Catatan` baru di `tambah_catatan`.",
          },
          {
            id: "m7-ch1-3",
            text: "Import `patch` dari `axum::routing`, buat handler `async fn tandai_selesai(State(pool): State<SqlitePool>, Path(id): Path<i64>) -> Result<StatusCode, StatusCode>` yang menjalankan `UPDATE catatan SET selesai = 1 WHERE id = ?`.",
          },
          {
            id: "m7-ch1-4",
            text: "Daftarkan `.route(\"/catatan/{id}/selesai\", patch(tandai_selesai))` (memakai kurung kurawal `{id}` khas Axum 0.8), lalu uji lewat PowerShell atau `curl`.",
          },
        ],
        hints: [
          "SQLite tidak punya tipe `BOOLEAN` terpisah, jadi ia memakai `INTEGER` (`0` = `false`, `1` = `true`). Kabar baiknya, `#[derive(FromRow)]` di SQLx 0.8 otomatis mengonversi `0`/`1` ke tipe `bool` di Rust!",
          "Kalau file `catatan.db` dari latihan sebelumnya sudah ada, hapus dulu file `catatan.db` sebelum menjalankan `cargo run` lagi agar `CREATE TABLE IF NOT EXISTS` membuat tabel dengan kolom `selesai` yang baru.",
          "Periksa `hasil.rows_affected() > 0` setelah `UPDATE`: kembalikan `Ok(StatusCode::NO_CONTENT)` jika ID ditemukan, atau `Ok(StatusCode::NOT_FOUND)` jika ID tidak ada. Uji di PowerShell: `Invoke-RestMethod -Method Patch -Uri http://localhost:3000/catatan/1/selesai` (atau `curl -i -X PATCH http://localhost:3000/catatan/1/selesai`).",
        ],
        solutionFilename: "src/main.rs (potongan perubahan & handler baru)",
        solutionCode: `use axum::routing::{delete, get, patch};

#[derive(Serialize, FromRow)]
struct Catatan {
    id: i64,
    isi: String,
    selesai: bool,
}

// 1. Di main(), perbarui query CREATE TABLE (hapus catatan.db lama terlebih dahulu):
// CREATE TABLE IF NOT EXISTS catatan (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     isi TEXT NOT NULL,
//     selesai INTEGER NOT NULL DEFAULT 0
// )

// 2. Di daftar_catatan(), sertakan kolom selesai:
// SELECT id, isi, selesai FROM catatan ORDER BY id DESC

// 3. Di tambah_catatan(), isi nilai awal selesai: false pada struct Catatan.

// 4. Handler baru untuk menandai catatan selesai:
async fn tandai_selesai(
    State(pool): State<SqlitePool>,
    Path(id): Path<i64>,
) -> Result<StatusCode, StatusCode> {
    let hasil = sqlx::query("UPDATE catatan SET selesai = 1 WHERE id = ?")
        .bind(id)
        .execute(&pool)
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;

    if hasil.rows_affected() > 0 {
        Ok(StatusCode::NO_CONTENT)
    } else {
        Ok(StatusCode::NOT_FOUND)
    }
}

// 5. Daftarkan rute di Router Axum 0.8 sebelum .with_state(pool):
// .route("/catatan/{id}/selesai", patch(tandai_selesai))`,
        solutionExplanation:
          "Menambahkan kolom `selesai INTEGER NOT NULL DEFAULT 0` membuat setiap catatan baru otomatis berstatus belum selesai (`false`). Handler `tandai_selesai` memakai extractor `Path(id): Path<i64>` dengan rute Axum 0.8 `\"/catatan/{id}/selesai\"` dan parameter binding `.bind(id)`, lalu memanfaatkan `hasil.rows_affected()` untuk membedakan sukses (`204`) dan ID tidak ditemukan (`404`).",
      },
    },
  ],
};
