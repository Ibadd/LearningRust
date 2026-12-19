import type { ModuleData } from "@/types/course";

export const rustModules: ModuleData[] = [
  {
    id: "modul-0",
    number: 0,
    title: "Persiapan & Halo Rust",
    subtitle: "Dari nol hingga paham pesan compiler",
    description:
      "Pasang alat kerja Rust, jalankan program pertamamu dengan Cargo, dan kenali cara membaca pesan error compiler Rust tanpa panik.",
    status: "active",
    lessonSlugs: ["persiapan-dan-halo-rust", "membaca-error-compiler"],
  },
  {
    id: "modul-1",
    number: 1,
    title: "Variabel, Tipe Data & Dasar Ownership",
    subtitle: "Inti kekuatan Rust yang bikin kode aman",
    description:
      "Kuasai variabel immutable vs mutable, tipe data utama, dan lihat langsung bagaimana Ownership (Move, Clone, & Borrow) bekerja di memori.",
    status: "active",
    lessonSlugs: ["variabel-dan-tipe-data", "dasar-ownership"],
  },
  {
    id: "modul-2",
    number: 2,
    title: "Borrowing Lanjut & Slices",
    subtitle: "Pinjam data aman tanpa saling tabrak",
    description:
      "Mengubah data lewat referensi mutable (&mut), aturan pinjaman simultan, dan memotong sebagian teks atau daftar dengan slice.",
    status: "active",
    lessonSlugs: ["borrowing-mutable-dan-aturan-pinjam", "string-dan-array-slice"],
  },
  {
    id: "modul-3",
    number: 3,
    title: "Structs, Enums & Pattern Matching",
    subtitle: "Bentuk data rapi dan bebas nilai null",
    description:
      "Memodelkan data nyata dengan Struct, menggantikan null dengan Option<T>, dan menangani setiap kemungkinan lewat match.",
    status: "active",
    lessonSlugs: ["memodelkan-data-dengan-struct", "enum-option-dan-match"],
  },
  {
    id: "modul-4",
    number: 4,
    title: "Error Handling & Collections",
    subtitle: "Program tangguh siap pakai harian",
    description:
      "Menangani kegagalan dengan Result<T, E> dan operator ?, serta mengelola daftar dinamis memakai Vec dan HashMap.",
    status: "active",
    lessonSlugs: ["result-dan-operator-tanya", "vector-hashmap-dan-iterator"],
  },
  {
    id: "modul-5",
    number: 5,
    title: "Jembatan ke Proyek Nyata",
    subtitle: "Crate luar, JSON dengan Serde & Async Tokio",
    description:
      "Pasang library luar dengan Cargo, ubah Struct ke JSON memakai Serde, dan kenali pola Async/Await dengan Tokio.",
    status: "active",
    lessonSlugs: ["crates-traits-dan-serde", "async-await-dasar-tokio"],
  },
  {
    id: "modul-6",
    number: 6,
    title: "Proyek Mini: Web Sederhana dengan Axum",
    subtitle: "Bangun & kembangkan Web Catatan di lokal",
    description:
      "Bangun aplikasi Web Catatan lengkap di komputer lokalmu dengan Axum 0.8, lalu taklukkan 3 tantangan fitur tambahan.",
    status: "active",
    lessonSlugs: ["membangun-web-catatan-axum", "arena-tantangan-web-rust"],
  },
  {
    id: "modul-7",
    number: 7,
    title: "Testing, Lifetimes & Database SQLite",
    subtitle: "Unit test bawaan, lifetime ('a) & database lokal",
    description:
      "Menjamin kode tetap aman saat berubah, memahami umur referensi ('a), dan menyimpan data permanen dengan SQLx.",
    status: "active",
    lessonSlugs: [
      "menulis-test-dan-memahami-lifetime",
      "menyimpan-data-sqlite-dengan-sqlx",
    ],
  },
];
