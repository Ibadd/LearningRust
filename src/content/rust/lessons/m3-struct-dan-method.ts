import type { LessonData } from "@/types/course";

export const structDanMethodLesson: LessonData = {
  slug: "memodelkan-data-dengan-struct",
  moduleId: "modul-3",
  moduleNumber: 3,
  order: 1,
  title: "Struct & Method dengan impl",
  shortTitle: "Struct & Method",
  subtitle:
    "Kelompokkan data yang saling berkaitan ke dalam satu bentuk rapi dengan `struct`, lalu tempelkan perilakunya lewat blok `impl`.",
  estimatedMinutes: 10,
  objectives: [
    "Membuat tipe data kustom dengan `struct` dan mencetaknya saat debugging memakai `#[derive(Debug)]`.",
    "Membedakan associated function (seperti `Struct::new`) dengan method (`&self` dan `&mut self`).",
    "Memahami efek ownership pada `struct` yang menyimpan field Heap seperti `String`.",
  ],
  sections: [
    {
      type: "concept",
      data: {
        id: "m3-l1-c1",
        badge: "Model Data",
        title: "`Struct`: Membungkus Data yang Saling Terkait",
        summary:
          "Daripada menyimpan nama, harga, dan stok produk di tiga variabel terpisah yang mudah tertukar, Rust menyediakan `struct` untuk menyatukan semuanya menjadi satu tipe data berlabel jelas. Di era AI, memahami bentuk `struct` membantumu cepat membaca desain data proyek Rust tanpa harus menghafal detail boilerplate.",
        analogy: {
          title: "Analogi: Kartu Identitas Berkotak Label",
          body: "Bayangkan kartu identitas karyawan: ada kotak khusus untuk Nama, Divisi, dan Status Aktif. Kamu tidak perlu menebak urutan kolom seperti pada tuple; cukup panggil nama kotaknya, misalnya `produk.harga`.",
        },
        keyPoints: [
          {
            label: "`#[derive(Debug)]`",
            text: "Atribut di atas `struct` agar kita bisa mencetak seluruh isinya untuk inspeksi memakai `{:?}` atau `{:#?}`.",
          },
          {
            label: "Field Init Shorthand",
            text: "Jika nama variabel sama dengan nama field (misal `nama`), cukup tulis `nama` saja, tidak perlu `nama: nama`.",
          },
          {
            label: "Struct Update Syntax (`..produk_lama`)",
            text: "Menyalin sisa field dari `struct` lain. Hati-hati: jika field yang tersalin bertipe `String`, ownership field tersebut ikut berpindah (move).",
          },
        ],
        glossary: [
          {
            term: "struct",
            meaning:
              "Tipe data kustom yang mengelompokkan beberapa nilai terkait dengan nama field masing-masing.",
          },
          {
            term: "instance",
            meaning:
              "Wujud nyata dari sebuah `struct` yang sudah diisi nilai konkret.",
          },
          {
            term: "#[derive(Debug)]",
            meaning:
              "Instruksi otomatis ke compiler agar `struct` bisa dicetak saat debugging.",
          },
        ],
      },
    },
    {
      type: "concept",
      data: {
        id: "m3-l1-c2",
        badge: "Perilaku Data",
        title: "Blok `impl`: Menempelkan Method ke `Struct`",
        summary:
          "Di Rust, data (`struct`) dan fungsinya (`impl`) ditulis terpisah tetapi tetap terikat rapi. Kuncinya ada pada parameter pertama fungsi di dalam blok `impl`.",
        keyPoints: [
          {
            label: "Associated Function (tanpa `self`)",
            text: "Dipanggil lewat nama tipe dengan `::`, misalnya `Produk::new(\"Kopi\", 25000)`. Umumnya dipakai sebagai pembuat instance awal (constructor).",
          },
          {
            label: "Method baca (`&self`)",
            text: "Meminjam `struct` secara immutable untuk membaca data tanpa mengambil ownership-nya.",
          },
          {
            label: "Method ubah (`&mut self`)",
            text: "Meminjam `struct` secara mutable untuk mengubah isi field. Variabel pemanggilnya wajib dideklarasikan dengan `let mut`.",
          },
        ],
        callout: {
          tone: "tip",
          title: "Kenapa pakai `-> Self` di `fn new`?",
          body: "Di dalam blok `impl Produk`, kata kunci `Self` (huruf `S` besar) adalah singkatan otomatis untuk tipe `Produk` itu sendiri. Lebih bersih dan aman kalau suatu saat nama `struct` berubah.",
        },
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m3-l1-w1",
        title: "Walkthrough: Membuat `Produk` & Memberi Diskon",
        subtitle:
          "Perhatikan perbedaan pemanggilan `Produk::new(...)` dengan method ber-titik seperti `item.terapkan_diskon(20)`.",
        filename: "src/main.rs",
        code: `#[derive(Debug)]
struct Produk {
    nama: String,
    harga: u32,
}

impl Produk {
    fn new(nama: &str, harga: u32) -> Self {
        Self {
            nama: String::from(nama),
            harga,
        }
    }

    fn terapkan_diskon(&mut self, persen: u32) {
        let potongan = (self.harga * persen) / 100;
        self.harga -= potongan;
    }

    fn ringkasan(&self) -> String {
        format!("{} - Rp{}", self.nama, self.harga)
    }
}

fn main() {
    let mut kopi = Produk::new("Kopi Susu", 25_000);
    kopi.terapkan_diskon(20);
    println!("{}", kopi.ringkasan());
}`,
        playgroundCode: `#[derive(Debug)]
struct Produk {
    nama: String,
    harga: u32,
}

impl Produk {
    fn new(nama: &str, harga: u32) -> Self {
        Self {
            nama: String::from(nama),
            harga,
        }
    }

    fn terapkan_diskon(&mut self, persen: u32) {
        let potongan = (self.harga * persen) / 100;
        self.harga -= potongan;
    }

    fn ringkasan(&self) -> String {
        format!("{} - Rp{}", self.nama, self.harga)
    }
}

fn main() {
    let mut kopi = Produk::new("Kopi Susu", 25_000);
    kopi.terapkan_diskon(20);
    println!("{}", kopi.ringkasan());
}`,
        steps: [
          {
            title: "Membuat instance mutable dengan `Produk::new`",
            description:
              "Associated function `Produk::new` mengubah `&str` menjadi `String` di Heap dan mengembalikan `struct` `Produk`. Variabel `kopi` wajib `mut` karena nanti harganya akan diubah.",
            highlightLines: [26],
            lineStatus: "normal",
            variables: [
              {
                name: "kopi",
                typeLabel: "Produk",
                value: "nama: h1, harga: 25_000",
                location: "heap",
                status: "active",
                heapId: "h1",
                heapValue: "\"Kopi Susu\"",
                note: "Instance dibuat lewat `Produk::new`",
              },
            ],
          },
          {
            title: "Meminjam `&mut self` di `terapkan_diskon`",
            description:
              "Rust meminjam `kopi` secara mutable selama method berjalan. Potongan 20% dari `25_000` adalah `5_000`, lalu `self.harga` diperbarui menjadi `20_000`.",
            highlightLines: [15, 16, 17, 27],
            lineStatus: "normal",
            variables: [
              {
                name: "kopi",
                typeLabel: "Produk",
                value: "nama: h1, harga: 20_000",
                location: "heap",
                status: "mutated",
                heapId: "h1",
                heapValue: "\"Kopi Susu\"",
                note: "Field `harga` berubah di tempat via `&mut self`",
              },
            ],
          },
          {
            title: "Membaca data aman lewat `&self`",
            description:
              "Method `ringkasan` hanya meminjam `&self` (baca saja), jadi kepemilikan `kopi` tetap utuh di `main` setelah baris ini selesai.",
            highlightLines: [20, 21, 28],
            lineStatus: "success",
            variables: [
              {
                name: "kopi",
                typeLabel: "Produk",
                value: "nama: h1, harga: 20_000",
                location: "heap",
                status: "borrowed",
                heapId: "h1",
                heapValue: "\"Kopi Susu\"",
                note: "Dipinjam baca oleh `ringkasan(&self)`",
              },
            ],
            consoleOutput: ["Kopi Susu - Rp20000"],
          },
        ],
      },
    },
    {
      type: "playground",
      data: {
        id: "m3-l1-p1",
        title: "Eksperimen: Tambah Method Baru pada `Struct`",
        description:
          "Coba tambahkan method `is_terjangkau(&self, batas: u32) -> bool` di dalam `impl Produk`, lalu cetak hasilnya di `main()`.",
        code: `#[derive(Debug)]
struct Produk {
    nama: String,
    harga: u32,
}

impl Produk {
    fn new(nama: &str, harga: u32) -> Self {
        Self {
            nama: String::from(nama),
            harga,
        }
    }

    fn terapkan_diskon(&mut self, persen: u32) {
        self.harga -= (self.harga * persen) / 100;
    }
}

fn main() {
    let mut item = Produk::new("Matcha Latte", 30_000);
    item.terapkan_diskon(10);
    println!("Info debug: {:?}", item);
}`,
      },
    },
    {
      type: "quiz",
      data: {
        id: "m3-l1-q1",
        kind: "find-error",
        title: "Mini-Kuis: Temukan Penyebab Error",
        prompt:
          "Kode di bawah gagal dikompilasi saat ingin mengubah field `stok`. Di mana letak masalahnya?",
        codeSnippet: `struct Barang {
    stok: u32,
}

impl Barang {
    fn tambah_stok(&self, jumlah: u32) {
        self.stok += jumlah;
    }
}`,
        showLineNumbers: true,
        options: [
          {
            id: "a",
            label:
              "Baris 6 memakai `&self` (immutable), seharusnya `&mut self` agar boleh mengubah field",
          },
          {
            id: "b",
            label: "Baris 2 seharusnya memakai `i32` bukan `u32`",
          },
          {
            id: "c",
            label:
              "Struct `Barang` wajib memiliki `#[derive(Debug)]` agar punya method",
          },
          {
            id: "d",
            label: "Operator `+=` tidak didukung pada field `struct` di Rust",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Tepat! `&self` hanya mengizinkan akses baca. Untuk mengubah field di dalam method, parameter pertama wajib `&mut self`.",
      },
    },
    {
      type: "quiz",
      data: {
        id: "m3-l1-q2",
        kind: "concept-check",
        title: "Mini-Kuis: Membedakan `::` dan `.`",
        prompt:
          "Kapan kita memanggil fungsi di blok `impl` menggunakan tanda titik dua ganda (`::`) seperti `Akun::new(...)` daripada tanda titik (`.`)?",
        options: [
          {
            id: "a",
            label: "Saat fungsi tidak memiliki parameter `self` (associated function)",
          },
          {
            id: "b",
            label: "Saat fungsi mengembalikan tipe `String`",
          },
          {
            id: "c",
            label: "Saat fungsi mengubah nilai field dengan `&mut self`",
          },
          {
            id: "d",
            label: "Keduanya bebas ditukar kapan saja",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Benar! Fungsi tanpa `self` (associated function) terikat pada tipe `struct`-nya sehingga dipanggil dengan `NamaTipe::fungsi(...)`. Method yang memiliki `self` dipanggil pada instance dengan tanda titik.",
      },
    },
  ],
};
