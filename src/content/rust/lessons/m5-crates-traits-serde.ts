import type { LessonData } from "@/types/course";

export const cratesTraitsSerdeLesson: LessonData = {
  slug: "crates-traits-dan-serde",
  moduleId: "modul-5",
  moduleNumber: 5,
  order: 1,
  title: "Crates, Trait Dasar & Serde JSON",
  shortTitle: "Crates, Trait & Serde",
  subtitle:
    "Gunakan library siap pakai dari ekosistem Rust lewat `Cargo.toml`, pahami Trait sebagai kontrak kemampuan, dan ubah Struct ke JSON dengan `serde`.",
  estimatedMinutes: 10,
  objectives: [
    "Menambahkan library luar (`crate`) ke proyek Rust menggunakan `cargo add` atau langsung di `Cargo.toml`.",
    "Memahami peran Trait sebagai \"kontrak kemampuan\" dan cara kerja atribut `#[derive(...)]`.",
    "Mengubah Struct Rust menjadi teks JSON dan sebaliknya memakai crate `serde` serta `serde_json`.",
  ],
  sections: [
    {
      type: "concept",
      data: {
        id: "m5-l1-c1",
        badge: "Ekosistem Cargo",
        title: "Crate & `Cargo.toml`: Memasang Perkakas Siap Pakai",
        summary:
          "Di proyek nyata, kamu tidak perlu menulis semuanya dari nol—seperti mengubah data ke JSON atau menjalankan server web. Komunitas Rust membagikan ribuan paket siap pakai bernama `crate` di situs `crates.io`, dan Cargo membantu memasangnya secara otomatis.",
        analogy: {
          title: "Analogi: Daftar Belanja Bahan Masakan",
          body: "File `Cargo.toml` ibarat daftar belanja di dapur. Kamu cukup menuliskan nama bahan dan versinya (misal `serde = \"1\"`), lalu saat menjalankan `cargo run`, Cargo otomatis pergi ke \"supermarket\" `crates.io` untuk mengunduh dan menyiapkannya.",
        },
        keyPoints: [
          {
            label: "Cara cepat via terminal",
            text: "Ketik `cargo add serde --features derive` dan `cargo add serde_json` di folder proyek; Cargo otomatis menulis baris yang tepat ke `Cargo.toml`.",
          },
          {
            label: "Cara manual di `Cargo.toml`",
            text: "Tambahkan langsung di bawah bagian `[dependencies]`, misalnya `serde = { version = \"1\", features = [\"derive\"] }`.",
          },
          {
            label: "Feature flags",
            text: "Beberapa crate menyembunyikan fitur tambahan agar ukuran kompilasi tetap ramping. Mengaktifkan `features = [\"derive\"]` menyalakan kemampuan `#[derive(Serialize, Deserialize)]`.",
          },
        ],
        glossary: [
          {
            term: "crate",
            meaning:
              "Paket kode atau library di ekosistem Rust yang bisa dipasang ke proyek lain.",
          },
          {
            term: "Cargo.toml",
            meaning:
              "File konfigurasi proyek Rust yang mencatat nama proyek, versi, dan daftar `dependencies`.",
          },
          {
            term: "feature flag",
            meaning:
              "Sakelar opsional pada sebuah crate untuk menyalakan fitur tertentu sesuai kebutuhan.",
          },
        ],
      },
    },
    {
      type: "concept",
      data: {
        id: "m5-l1-c2",
        badge: "Kontrak Kemampuan",
        title: "Trait Dasar & Keajaiban `#[derive(Serialize, Deserialize)]`",
        summary:
          "Trait adalah daftar kemampuan yang bisa dimiliki oleh suatu tipe data—mirip seperti \"sertifikat keahlian\". Kamu sebenarnya sudah sering memakainya saat menulis `#[derive(Debug)]` agar Struct bisa dicetak. Untuk urusan JSON, kita memakai dua Trait dari crate Serde: `Serialize` dan `Deserialize`.",
        analogy: {
          title: "Analogi: Kartu Lisensi & Penerjemah Otomatis",
          body: "Jika Struct adalah objek di dalam program Rust, maka JSON adalah bahasa universal untuk mengirim data lewat internet. Menempelkan `#[derive(Serialize, Deserialize)]` ibarat memberi Struct-mu \"lisensi penerjemah otomatis\" agar bisa berubah menjadi teks JSON dan kembali lagi menjadi Struct.",
        },
        keyPoints: [
          {
            label: "`Serialize` (Struct → JSON)",
            text: "Mengubah data Rust di memori menjadi format teks JSON yang siap dikirim ke browser atau disimpan ke file.",
          },
          {
            label: "`Deserialize` (JSON → Struct)",
            text: "Membaca teks JSON dari luar lalu memvalidasi dan mengubahnya kembali menjadi Struct Rust yang aman tipenya.",
          },
          {
            label: "Atribut `#[derive(...)]`",
            text: "Menyuruh compiler menuliskan kode implementasi Trait standar secara otomatis, sehingga kamu tidak perlu menulis kode konversi per field secara manual.",
          },
        ],
        callout: {
          tone: "tip",
          title: "Jangan lupa crate `serde_json`",
          body: "Crate `serde` menyediakan kerangka kerjanya (`Serialize`/`Deserialize`), sedangkan `serde_json` adalah penerjemah khusus untuk format JSON. Keduanya hampir selalu dipasang berpasangan.",
        },
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m5-l1-w1",
        title: "Walkthrough: Mengubah Struct ke JSON dan Kembali Lagi",
        subtitle:
          "Lihat bagaimana `serde_json::to_string_pretty` mengubah Struct menjadi teks JSON, lalu `serde_json::from_str` membacanya kembali.",
        filename: "src/main.rs",
        code: `use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
struct Catatan {
    id: u64,
    isi: String,
}

fn main() {
    let asli = Catatan {
        id: 1,
        isi: String::from("Belajar Serde di Rust"),
    };

    let json = serde_json::to_string_pretty(&asli).unwrap();
    println!("Hasil JSON:\\n{}", json);

    let kembali: Catatan = serde_json::from_str(&json).unwrap();
    println!("Kembali ke Struct: {:?}", kembali);
}`,
        steps: [
          {
            title: "Menempelkan Trait `Serialize` & `Deserialize`",
            description:
              "Atribut `#[derive(Debug, Serialize, Deserialize)]` memberi `struct Catatan` tiga kemampuan sekaligus: dicetak untuk debug, diubah ke JSON, dan dibaca dari JSON.",
            highlightLines: [1, 3, 4, 5, 6, 7],
            lineStatus: "normal",
            variables: [
              {
                name: "Catatan",
                typeLabel: "struct",
                value: "Debug + Serialize + Deserialize",
                location: "stack",
                status: "active",
                note: "Tipe siap keluar-masuk JSON",
              },
            ],
          },
          {
            title: "Membuat instance Struct di memori",
            description:
              "Variabel `asli` menyimpan `id: 1` dan teks `String` di Heap.",
            highlightLines: [10, 11, 12, 13],
            lineStatus: "normal",
            variables: [
              {
                name: "asli",
                typeLabel: "Catatan",
                value: "id: 1, isi: h1",
                location: "heap",
                status: "active",
                heapId: "h1",
                heapValue: '"Belajar Serde di Rust"',
              },
            ],
          },
          {
            title: "Serialisasi: Struct → Teks JSON",
            description:
              "`serde_json::to_string_pretty(&asli)` meminjam `asli` tanpa mengambil ownership-nya, lalu menghasilkan `String` berformat JSON rapi.",
            highlightLines: [15, 16],
            lineStatus: "success",
            variables: [
              {
                name: "json",
                typeLabel: "String",
                value: "h2",
                location: "heap",
                status: "active",
                heapId: "h2",
                heapValue: '{\n  "id": 1,\n  "isi": "Belajar Serde di Rust"\n}',
              },
            ],
            consoleOutput: [
              "Hasil JSON:",
              "{",
              '  "id": 1,',
              '  "isi": "Belajar Serde di Rust"',
              "}",
            ],
          },
          {
            title: "Deserialisasi: Teks JSON → Struct baru",
            description:
              "`serde_json::from_str(&json)` membaca teks JSON dan membentuk instance `Catatan` baru. Anotasi tipe `: Catatan` memberi tahu Rust bentuk tujuan yang diinginkan.",
            highlightLines: [18, 19],
            lineStatus: "success",
            variables: [
              {
                name: "kembali",
                typeLabel: "Catatan",
                value: "id: 1, isi: h3",
                location: "heap",
                status: "active",
                heapId: "h3",
                heapValue: '"Belajar Serde di Rust"',
                note: "Berhasil dipulihkan dari teks JSON",
              },
            ],
            consoleOutput: [
              "Hasil JSON:",
              "{",
              '  "id": 1,',
              '  "isi": "Belajar Serde di Rust"',
              "}",
              'Kembali ke Struct: Catatan { id: 1, isi: "Belajar Serde di Rust" }',
            ],
          },
        ],
      },
    },
    {
      type: "quiz",
      data: {
        id: "m5-l1-q1",
        kind: "concept-check",
        title: "Mini-Kuis: Memilih Trait Serde yang Tepat",
        prompt:
          "Server web Rust milikmu menerima kiriman data JSON dari form browser dan ingin mengubahnya menjadi Struct `PesanBaru`. Trait apa yang wajib dimiliki `PesanBaru`?",
        options: [
          {
            id: "a",
            label: "`Deserialize` (karena mengubah JSON dari luar menjadi Struct Rust)",
          },
          {
            id: "b",
            label: "`Serialize` (karena hanya dipakai membaca data masuk)",
          },
          {
            id: "c",
            label: "`Debug` (cukup untuk mengubah JSON menjadi Struct)",
          },
          {
            id: "d",
            label: "`Copy` (wajib untuk semua data JSON)",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Tepat! `Deserialize` mengubah format luar (seperti JSON) menjadi Struct Rust, sedangkan `Serialize` mengubah Struct Rust menjadi format luar.",
      },
    },
    {
      type: "quiz",
      data: {
        id: "m5-l1-q2",
        kind: "find-error",
        title: "Mini-Kuis: Kenapa `#[derive(Serialize)]` Gagal?",
        prompt:
          "Kamu sudah menulis `serde = \"1\"` di `Cargo.toml`, tetapi compiler menolak baris `#[derive(Serialize)]` di kode Rust. Apa penyebab paling umum?",
        options: [
          {
            id: "a",
            label:
              "Fitur `\"derive\"` belum diaktifkan di `Cargo.toml`; seharusnya `serde = { version = \"1\", features = [\"derive\"] }`",
          },
          {
            id: "b",
            label: "Struct di Rust tidak boleh memiliki lebih dari satu `#[derive(...)]`",
          },
          {
            id: "c",
            label: "Serde hanya bekerja pada tipe `enum`, bukan `struct`",
          },
          {
            id: "d",
            label: "Nama crate di `Cargo.toml` seharusnya ditulis huruf kapital `SERDE`",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Benar! Macro `#[derive(Serialize, Deserialize)]` berada di balik feature flag `\"derive\"` agar kompilasi proyek yang tidak memakainya tetap ringan.",
      },
    },
  ],
};
