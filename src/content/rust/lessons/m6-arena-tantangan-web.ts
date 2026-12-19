import type { LessonData } from "@/types/course";

export const arenaTantanganWebLesson: LessonData = {
  slug: "arena-tantangan-web-rust",
  moduleId: "modul-6",
  moduleNumber: 6,
  order: 2,
  title: "Arena Tantangan: Kembangkan Web Catatanmu",
  shortTitle: "Arena Tantangan Web",
  subtitle:
    "Asah pemahamanmu lewat 3 tantangan bertahap langsung di atas proyek `web-catatan`: tambah endpoint status, hapus catatan, dan validasi input.",
  estimatedMinutes: 20,
  objectives: [
    "Menguji endpoint `GET`, `POST`, dan `DELETE` secara langsung lewat browser, PowerShell, atau `curl`.",
    "Mengambil parameter dinamis dari URL di Axum 0.8 memakai sintaks `/{id}` dan extractor `Path<u64>`.",
    "Mengembalikan kode status HTTP yang tepat (`201`, `204`, `400`, `404`) untuk validasi dan penanganan error.",
  ],
  sections: [
    {
      type: "concept",
      data: {
        id: "m6-l2-c1",
        badge: "Cara Uji API",
        title: "Menguji Endpoint Selain `GET`: PowerShell & `curl`",
        summary:
          "Browser biasa sangat mudah untuk membuka alamat `GET` (seperti `http://localhost:3000/api/status`), tetapi untuk menguji permintaan `POST` atau `DELETE` langsung dari terminal, kita bisa memakai PowerShell di Windows atau `curl` di macOS/Linux.",
        keyPoints: [
          {
            label: "Uji `GET` (Browser / Terminal)",
            text: "Cukup buka `http://localhost:3000/api/status` di browser, atau jalankan `Invoke-RestMethod http://localhost:3000/api/status` di PowerShell.",
          },
          {
            label: "Uji `DELETE` (Windows PowerShell)",
            text: "`Invoke-RestMethod -Method Delete -Uri http://localhost:3000/api/notes/1`",
          },
          {
            label: "Uji `DELETE` (macOS/Linux `curl`)",
            text: "`curl -i -X DELETE http://localhost:3000/api/notes/1`",
          },
          {
            label: "Uji `POST` kosong (PowerShell & `curl`)",
            text: "PowerShell: `Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/notes -ContentType \"application/json\" -Body '{\"isi\":\"   \"}'`. Di macOS/Linux: `curl -i -X POST http://localhost:3000/api/notes -H \"Content-Type: application/json\" -d '{\"isi\":\"   \"}'`.",
          },
        ],
        callout: {
          tone: "tip",
          title: "Ingat restart server setelah ubah kode",
          body: "Setiap kali kamu selesai mengedit `src/main.rs`, tekan `Ctrl+C` di terminal lalu jalankan `cargo run` lagi agar perubahan aktif.",
        },
      },
    },
    {
      type: "challenge",
      data: {
        id: "m6-l2-ch1",
        level: "mudah",
        title: "Tantangan 1: Tambah Endpoint `GET /api/status`",
        scenario:
          "Tambahkan rute baru `GET /api/status` pada proyek `web-catatan` agar siapa pun bisa mengecek kesehatan server sekaligus melihat berapa jumlah catatan yang sedang tersimpan saat ini dalam format JSON.",
        checklist: [
          {
            id: "m6-ch1-1",
            text: "Buat struct `StatusResponse` dengan `#[derive(Serialize)]` yang punya field `status: &'static str` dan `total_catatan: usize`.",
          },
          {
            id: "m6-ch1-2",
            text: "Buat handler `async fn status(State(state): State<AppState>) -> Json<StatusResponse>` yang membaca panjang `Vec` catatan.",
          },
          {
            id: "m6-ch1-3",
            text: "Daftarkan `.route(\"/api/status\", get(status))` pada `Router` di `main()`.",
          },
          {
            id: "m6-ch1-4",
            text: "Jalankan `cargo run` dan buka `http://localhost:3000/api/status` di browser untuk melihat respons JSON-nya.",
          },
        ],
        hints: [
          "Untuk menghitung jumlah catatan di dalam `Vec`, cukup kunci state lalu panggil `notes.len()` yang bertipe `usize`.",
          "Tipe `&'static str` cocok untuk teks tetap seperti `\"ok\"` karena tidak perlu alokasi `String` baru.",
          "Pastikan rute baru dipasang sebelum `.with_state(state)` di dalam `main()`.",
        ],
        solutionFilename: "src/main.rs (potongan tambahan)",
        solutionCode: `#[derive(Serialize)]
struct StatusResponse {
    status: &'static str,
    total_catatan: usize,
}

async fn status(State(state): State<AppState>) -> Json<StatusResponse> {
    let notes = state.lock().unwrap();
    Json(StatusResponse {
        status: "ok",
        total_catatan: notes.len(),
    })
}

// Di dalam main(), tambahkan baris rute ini sebelum .with_state(state):
// .route("/api/status", get(status))`,
        solutionExplanation:
          "Handler `status` meminjam `State(state)`, membuka gembok `Mutex` sebentar hanya untuk membaca `notes.len()`, lalu langsung mengembalikan `StatusResponse` dalam bungkus `Json(...)`. Saat dibuka di browser, hasilnya tampil seperti `{\"status\":\"ok\",\"total_catatan\":1}`.",
      },
    },
    {
      type: "challenge",
      data: {
        id: "m6-l2-ch2",
        level: "menengah",
        title: "Tantangan 2: Hapus Catatan dengan `DELETE /api/notes/{id}`",
        scenario:
          "Saat ini catatan baru bisa ditambah tetapi belum bisa dihapus. Buat endpoint `DELETE /api/notes/{id}` untuk menghapus catatan berdasarkan ID-nya. Jika ID ketemu dan terhapus, balas status `204 No Content`; jika ID tidak ada, balas status `404 Not Found`.",
        checklist: [
          {
            id: "m6-ch2-1",
            text: "Import `Path` dari `axum::extract`, `StatusCode` dari `axum::http`, dan `delete` dari `axum::routing`.",
          },
          {
            id: "m6-ch2-2",
            text: "Buat handler `async fn delete_note(State(state): State<AppState>, Path(id): Path<u64>) -> StatusCode`.",
          },
          {
            id: "m6-ch2-3",
            text: "Hapus catatan yang cocok dari `Vec` (misal memakai `.retain(|n| n.id != id)`) dan cek apakah jumlah catatan berkurang.",
          },
          {
            id: "m6-ch2-4",
            text: "Daftarkan `.route(\"/api/notes/{id}\", delete(delete_note))` — perhatikan kurung kurawal `/{id}` khas Axum 0.8 — lalu uji lewat PowerShell atau `curl`.",
          },
        ],
        hints: [
          "Simpan panjang sebelum dihapus (`let sebelum = notes.len();`), panggil `notes.retain(|n| n.id != id);`, lalu bandingkan dengan `notes.len()`.",
          "Di Axum 0.8, parameter jalur ditulis `\"/api/notes/{id}\"` (BUKAN `\"/api/notes/:id\"` seperti versi lama).",
          "Kembalikan `StatusCode::NO_CONTENT` jika catatan berhasil terhapus, atau `StatusCode::NOT_FOUND` jika panjang `Vec` tidak berubah.",
        ],
        solutionFilename: "src/main.rs (potongan tambahan)",
        solutionCode: `use axum::{
    extract::{Path, State},
    http::StatusCode,
    routing::{delete, get},
};

async fn delete_note(
    State(state): State<AppState>,
    Path(id): Path<u64>,
) -> StatusCode {
    let mut notes = state.lock().unwrap();
    let sebelum = notes.len();
    notes.retain(|n| n.id != id);

    if notes.len() < sebelum {
        StatusCode::NO_CONTENT
    } else {
        StatusCode::NOT_FOUND
    }
}

// Di dalam main(), tambahkan baris rute ini sebelum .with_state(state):
// .route("/api/notes/{id}", delete(delete_note))`,
        solutionExplanation:
          "Extractor `Path(id): Path<u64>` otomatis membaca angka dari segmen `/{id}` di URL dan menolak permintaan jika bukan angka valid. Method `Vec::retain` menyimpan semua elemen selain ID yang diminta; membandingkan panjang sebelum dan sesudah adalah cara bersih menentukan respons `204` vs `404`.",
      },
    },
    {
      type: "challenge",
      data: {
        id: "m6-l2-ch3",
        level: "bonus",
        title: "Tantangan 3: Tolak Catatan Kosong dengan HTTP 400",
        scenario:
          "Bagaimana jika seseorang mengirim `{\"isi\": \"   \"}` (spasi saja) langsung ke `POST /api/notes` lewat API? Ubah handler `create_note` agar memangkas spasi dengan `.trim()`. Jika kosong, tolak permintaan dengan status `400 Bad Request` + JSON pesan error rapi; jika valid, simpan dan balas `201 Created`.",
        checklist: [
          {
            id: "m6-ch3-1",
            text: "Buat struct `ErrorResponse { error: String }` dengan `#[derive(Serialize)]`.",
          },
          {
            id: "m6-ch3-2",
            text: "Ubah tipe kembalian `create_note` menjadi `Result<(StatusCode, Json<Note>), (StatusCode, Json<ErrorResponse>)>`.",
          },
          {
            id: "m6-ch3-3",
            text: "Cek `let isi_bersih = payload.isi.trim();`—jika `isi_bersih.is_empty()`, langsung kembalikan `Err((StatusCode::BAD_REQUEST, Json(ErrorResponse { ... })))`.",
          },
          {
            id: "m6-ch3-4",
            text: "Jika valid, simpan `isi_bersih.to_string()` dan kembalikan `Ok((StatusCode::CREATED, Json(note)))`, lalu uji kirim teks kosong via terminal.",
          },
        ],
        hints: [
          "Di Axum 0.8, tuple `(StatusCode, Json<T>)` otomatis menjadi respons HTTP lengkap dengan kode status dan body JSON.",
          "`Result<OkType, ErrType>` juga langsung didukung sebagai tipe kembalian handler selama kedua sisinya valid sebagai respons Axum—persis seperti `Result<T, E>` yang kamu pelajari di Modul 4!",
          "Lakukan pengecekan `isi_bersih.is_empty()` sebelum mengunci `state.lock()` agar gembok `Mutex` tidak perlu dibuka saat input sudah jelas tidak valid.",
        ],
        solutionFilename: "src/main.rs (pengganti create_note)",
        solutionCode: `#[derive(Serialize)]
struct ErrorResponse {
    error: String,
}

async fn create_note(
    State(state): State<AppState>,
    Json(payload): Json<CreateNote>,
) -> Result<(StatusCode, Json<Note>), (StatusCode, Json<ErrorResponse>)> {
    let isi_bersih = payload.isi.trim();
    if isi_bersih.is_empty() {
        return Err((
            StatusCode::BAD_REQUEST,
            Json(ErrorResponse {
                error: String::from("Isi catatan tidak boleh kosong"),
            }),
        ));
    }

    let mut notes = state.lock().unwrap();
    let next_id = notes.iter().map(|n| n.id).max().unwrap_or(0) + 1;
    let note = Note {
        id: next_id,
        isi: isi_bersih.to_string(),
    };
    notes.push(note.clone());

    Ok((StatusCode::CREATED, Json(note)))
}`,
        solutionExplanation:
          "Memakai `Result<(StatusCode, Json<Note>), (StatusCode, Json<ErrorResponse>)>` membuat jalur sukses (`201 Created`) dan jalur gagal (`400 Bad Request`) terbaca jelas di tanda tangan fungsi. Validasi dilakukan sebelum mengunci `Mutex` sehingga lebih efisien dan rapi.",
      },
    },
  ],
};
