import type { LessonData } from "@/types/course";

export const dasarOwnershipLesson: LessonData = {
  slug: "dasar-ownership",
  moduleId: "modul-1",
  moduleNumber: 1,
  order: 2,
  title: "Dasar Ownership: Move, Clone & Borrow",
  shortTitle: "Dasar Ownership",
  subtitle:
    "Konsep paling khas di Rust—dan alasan kenapa Rust super cepat sekaligus bebas kebocoran memori tanpa garbage collector.",
  estimatedMinutes: 12,
  objectives: [
    "Memahami 3 aturan emas Ownership di Rust dengan intuisi sederhana.",
    "Membedakan Copy (angka di Stack) vs Move (`String` di Heap) dan mengenali error `E0382`.",
    "Memilih kapan perlu menggandakan data (`.clone()`) dan kapan cukup meminjam (`&`).",
  ],
  sections: [
    {
      type: "concept",
      data: {
        id: "m1-l2-c1",
        badge: "Konsep Paling Penting",
        title: "3 Aturan Emas Ownership & Analogi Buku Fisik",
        summary:
          "Di banyak bahasa, pengelola memori (garbage collector) memantau di latar belakang siapa yang masih memakai data. Rust memilih cara berbeda: setiap data hanya punya SATU pemilik sah pada satu waktu, dan begitu pemiliknya keluar dari blok kode, datanya otomatis dibersihkan.",
        analogy: {
          title: "Analogi: Buku Fisik (Move), Fotokopi (Clone), Pinjam Baca (Borrow `&`)",
          body: "Bayangkan kamu punya satu buku catatan fisik (`String`). Kalau kamu serahkan buku itu ke temanmu (Move: `let b = a;`), buku di tanganmu pindah—kamu tidak bisa membacanya lagi. Kalau kalian berdua mau versi terpisah, kamu memfotokopinya (Clone: `a.clone()`). Tapi kalau temanmu cuma perlu melihat isinya sebentar tanpa memiliki, cukup pinjamkan untuk dibaca (Borrow: `&a`)!",
        },
        keyPoints: [
          {
            label: "Aturan 1 — Satu Pemilik",
            text: "Setiap nilai di Rust memiliki tepat satu variabel yang disebut owner (pemilik).",
          },
          {
            label: "Aturan 2 — Tidak Ada Pemilik Ganda",
            text: "Hanya boleh ada satu pemilik aktif dalam satu waktu; jika diserahkan, pemilik lama tidak valid lagi.",
          },
          {
            label: "Aturan 3 — Otomatis Bersih",
            text: "Ketika owner keluar dari scope (tanda `}`), memori nilainya langsung dilepas otomatis.",
          },
        ],
        glossary: [
          {
            term: "Ownership",
            meaning:
              "Sistem aturan kepemilikan memori Rust yang dicek saat kompilasi agar tidak ada data ganda atau bocor.",
          },
          {
            term: "Stack",
            meaning:
              "Memori super cepat untuk data berukuran tetap dan kecil (seperti `i32`, `bool`, atau pointer).",
          },
          {
            term: "Heap",
            meaning:
              "Memori fleksibel untuk data yang ukurannya bisa berubah saat program berjalan (seperti `String`).",
          },
          {
            term: "Move",
            meaning:
              "Perpindahan kepemilikan data Heap ke variabel baru sehingga variabel lama dinonaktifkan.",
          },
          {
            term: "Copy",
            meaning:
              "Duplikasi otomatis yang super murah untuk tipe kecil di Stack (seperti `i32`, `bool`, `f64`).",
          },
          {
            term: "Clone",
            meaning:
              "Menyalin seluruh isi data Heap secara eksplisit memakai `.clone()`.",
          },
          {
            term: "Borrow (&)",
            meaning:
              "Meminjam akses baca ke data milik variabel lain tanpa mengambil alih kepemilikannya.",
          },
        ],
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m1-l2-w1",
        title: "Walkthrough A: Copy (Stack) vs Move (Heap) & Error `E0382`",
        subtitle:
          "Perhatikan bedanya menyalin angka kecil `i32` dibanding memindahkan `String` di Heap.",
        filename: "src/main.rs",
        code: `fn main() {
    let x = 42;
    let y = x; // Copy otomatis (i32 ada di Stack)

    let s1 = String::from("Halo Rust");
    let s2 = s1; // Ownership pindah (Move) ke s2!

    // println!("{}", s1); // Error E0382 jika baris ini diaktifkan
    println!("x={}, y={}, s2={}", x, y, s2);
}`,
        playgroundCode: `fn main() {
    let x = 42;
    let y = x;

    let s1 = String::from("Halo Rust");
    let s2 = s1;

    // Coba hapus komentar baris di bawah untuk melihat error use-after-move (E0382):
    // println!("{}", s1);
    println!("x={}, y={}, s2={}", x, y, s2);
}`,
        steps: [
          {
            title: "Nilai kecil di Stack langsung di-Copy",
            description:
              "`x` bernilai `42` (`i32`) disimpan langsung di Stack. Saat `let y = x;` dijalankan, nilainya disalin otomatis (Copy) sehingga `x` dan `y` sama-sama aktif dan mandiri.",
            highlightLines: [2, 3],
            lineStatus: "normal",
            variables: [
              {
                name: "x",
                typeLabel: "i32",
                value: "42",
                location: "stack",
                status: "active",
                note: "Masih valid setelah di-Copy",
              },
              {
                name: "y",
                typeLabel: "i32",
                value: "42",
                location: "stack",
                status: "cloned",
                note: "Salinan independen dari `x`",
              },
            ],
          },
          {
            title: "`s1` memiliki teks dinamis di Heap",
            description:
              "`String::from(\"Halo Rust\")` menaruh isi teks di Heap (`#1`), sementara `s1` di Stack hanya memegang penunjuk (pointer) dan panjang teksnya.",
            highlightLines: [5],
            lineStatus: "normal",
            variables: [
              {
                name: "x",
                typeLabel: "i32",
                value: "42",
                location: "stack",
                status: "active",
              },
              {
                name: "y",
                typeLabel: "i32",
                value: "42",
                location: "stack",
                status: "active",
              },
              {
                name: "s1",
                typeLabel: "String",
                value: "ptr -> Heap #1",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Halo Rust\"",
                note: "Pemilik sah Heap #1 saat ini",
              },
            ],
          },
          {
            title: "Ownership berpindah (Move) dari `s1` ke `s2`",
            description:
              "Agar memori Heap #1 tidak dibersihkan dua kali nanti, Rust memindahkan kepemilikan dari `s1` ke `s2`. Variabel `s1` langsung dianggap sudah dipindah (invalid).",
            highlightLines: [6],
            lineStatus: "warning",
            variables: [
              {
                name: "x",
                typeLabel: "i32",
                value: "42",
                location: "stack",
                status: "active",
              },
              {
                name: "y",
                typeLabel: "i32",
                value: "42",
                location: "stack",
                status: "active",
              },
              {
                name: "s1",
                typeLabel: "String",
                value: "(dipindah ke s2)",
                location: "stack",
                status: "moved",
                note: "Tidak boleh dipakai lagi!",
              },
              {
                name: "s2",
                typeLabel: "String",
                value: "ptr -> Heap #1",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Halo Rust\"",
                note: "Pemilik baru Heap #1",
              },
            ],
          },
          {
            title: "Kenapa baris 8 ditolak compiler (`E0382`)?",
            description:
              "Jika komentar pada baris 8 dibuka, compiler menolak dengan error `E0382: borrow of moved value s1`. Ini menyelamatkan program dari membaca memori yang bukan miliknya lagi.",
            highlightLines: [8],
            lineStatus: "error",
            variables: [
              {
                name: "s1",
                typeLabel: "String",
                value: "(sudah moved)",
                location: "stack",
                status: "error",
                note: "`E0382`: value borrowed here after move",
              },
              {
                name: "s2",
                typeLabel: "String",
                value: "ptr -> Heap #1",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Halo Rust\"",
              },
            ],
            consoleOutput: [
              "error[E0382]: borrow of moved value: `s1`",
              "  --> src/main.rs:8:20",
              "   |",
              "5  |     let s1 = String::from(\"Halo Rust\");",
              "   |         -- move occurs because `s1` has type `String`",
              "6  |     let s2 = s1;",
              "   |              -- value moved here",
              "8  |     println!(\"{}\", s1);",
              "   |                    ^^ value borrowed here after move",
            ],
          },
          {
            title: "Menggunakan `s2` berjalan mulus & selesai bersih",
            description:
              "Baris 9 memakai `x`, `y`, dan `s2` yang semuanya masih sah. Saat `main` selesai di baris 10, hanya `s2` yang perlu melepas Heap #1.",
            highlightLines: [9, 10],
            lineStatus: "success",
            variables: [
              {
                name: "x",
                typeLabel: "i32",
                value: "42",
                location: "stack",
                status: "dropped",
              },
              {
                name: "y",
                typeLabel: "i32",
                value: "42",
                location: "stack",
                status: "dropped",
              },
              {
                name: "s1",
                typeLabel: "String",
                value: "(moved)",
                location: "stack",
                status: "moved",
              },
              {
                name: "s2",
                typeLabel: "String",
                value: "Heap #1 dilepas",
                location: "heap",
                status: "dropped",
                note: "`Drop` dipanggil tepat satu kali untuk Heap #1",
              },
            ],
            consoleOutput: ["x=42, y=42, s2=Halo Rust"],
          },
        ],
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m1-l2-w2",
        title: "Walkthrough B: Solusi Nyata — `.clone()` vs Borrow (`&`)",
        subtitle:
          "Lihat perbedaan menggandakan data dengan `.clone()` vs meminjam sementara lewat `&`.",
        filename: "src/main.rs",
        code: `fn hitung_panjang(teks: &String) -> usize {
    teks.len()
}

fn main() {
    let asli = String::from("Rust");
    let salinan = asli.clone();

    let panjang = hitung_panjang(&asli);
    println!("Asli: {}, Salinan: {}, Panjang: {}", asli, salinan, panjang);
}`,
        playgroundCode: `fn hitung_panjang(teks: &String) -> usize {
    teks.len()
}

fn main() {
    let asli = String::from("Rust");
    let salinan = asli.clone();

    let panjang = hitung_panjang(&asli);
    println!("Asli: {}, Salinan: {}, Panjang: {}", asli, salinan, panjang);
}`,
        steps: [
          {
            title: "Membuat pemilik utama: `asli`",
            description:
              "Variabel `asli` memegang kepemilikan data `\"Rust\"` di Heap #1.",
            highlightLines: [6],
            lineStatus: "normal",
            variables: [
              {
                name: "asli",
                typeLabel: "String",
                value: "ptr -> Heap #1",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Rust\"",
              },
            ],
          },
          {
            title: "Menggandakan penuh dengan `.clone()`",
            description:
              "`asli.clone()` benar-benar membuat blok Heap baru (`#2`) dengan isi sama. Sekarang `asli` dan `salinan` masing-masing punya data sendiri!",
            highlightLines: [7],
            lineStatus: "success",
            variables: [
              {
                name: "asli",
                typeLabel: "String",
                value: "ptr -> Heap #1",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Rust\"",
                note: "Tetap memiliki Heap #1",
              },
              {
                name: "salinan",
                typeLabel: "String",
                value: "ptr -> Heap #2",
                location: "heap",
                status: "cloned",
                heapId: "Heap #2",
                heapValue: "\"Rust\"",
                note: "Pemilik Heap #2 (memori baru)",
              },
            ],
          },
          {
            title: "Meminjamkan ke fungsi dengan `&asli` (Borrow)",
            description:
              "Daripada memindahkan atau menyalin memori lagi, kita kirim `&asli`. Parameter `teks` bertipe `&String` hanya meminjam referensi untuk membaca panjangnya.",
            highlightLines: [1, 2, 9],
            lineStatus: "success",
            variables: [
              {
                name: "asli",
                typeLabel: "String",
                value: "ptr -> Heap #1",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Rust\"",
                note: "Tetap menjadi pemilik saat dipinjam",
              },
              {
                name: "teks",
                typeLabel: "&String (pinjam)",
                value: "ref -> asli",
                location: "ref",
                status: "borrowed",
                heapId: "Heap #1",
                heapValue: "\"Rust\"",
                note: "Hanya membaca sebentar tanpa mengambil ownership",
              },
              {
                name: "salinan",
                typeLabel: "String",
                value: "ptr -> Heap #2",
                location: "heap",
                status: "active",
                heapId: "Heap #2",
                heapValue: "\"Rust\"",
              },
            ],
          },
          {
            title: "Pinjaman selesai, hasil `panjang` disimpan",
            description:
              "Begitu `hitung_panjang` selesai, pinjaman `teks` hilang tapi `asli` tetap hidup dan aman dipakai!",
            highlightLines: [9],
            lineStatus: "normal",
            variables: [
              {
                name: "asli",
                typeLabel: "String",
                value: "ptr -> Heap #1",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Rust\"",
              },
              {
                name: "salinan",
                typeLabel: "String",
                value: "ptr -> Heap #2",
                location: "heap",
                status: "active",
                heapId: "Heap #2",
                heapValue: "\"Rust\"",
              },
              {
                name: "panjang",
                typeLabel: "usize",
                value: "4",
                location: "stack",
                status: "active",
              },
            ],
          },
          {
            title: "Semua variabel bisa dicetak bersama",
            description:
              "Baik `asli`, `salinan`, maupun `panjang` masih sah dipakai di baris 10!",
            highlightLines: [10],
            lineStatus: "success",
            variables: [
              {
                name: "asli",
                typeLabel: "String",
                value: "ptr -> Heap #1",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Rust\"",
              },
              {
                name: "salinan",
                typeLabel: "String",
                value: "ptr -> Heap #2",
                location: "heap",
                status: "active",
                heapId: "Heap #2",
                heapValue: "\"Rust\"",
              },
              {
                name: "panjang",
                typeLabel: "usize",
                value: "4",
                location: "stack",
                status: "active",
              },
            ],
            consoleOutput: ["Asli: Rust, Salinan: Rust, Panjang: 4"],
          },
        ],
      },
    },
    {
      type: "playground",
      data: {
        id: "m1-l2-p1",
        title: "Eksperimen Ownership di Rust Playground",
        description:
          "Uji sendiri perbedaan Move, Clone, dan Borrow (`&`) di Rust Playground. Coba ubah `&pesan` menjadi `pesan` di panggilan fungsi untuk melihat bagaimana compiler melindungi kepemilikan data.",
        code: `fn sapa(nama: &String) {
    println!("Halo, {}!", nama);
}

fn main() {
    let pesan = String::from("Pembelajar Rust");
    let salinan = pesan.clone();

    sapa(&pesan);
    println!("Setelah fungsi selesai, pesan tetap ada: {}", pesan);
    println!("Salinan mandiri: {}", salinan);
}`,
      },
    },
    {
      type: "quiz",
      data: {
        id: "m1-l2-q1",
        kind: "find-error",
        title: "Mini-Kuis 1: Deteksi Use-After-Move",
        prompt: "Perhatikan potongan kode ini. Baris mana yang menyebabkan error `E0382` saat dikompilasi?",
        codeSnippet: `fn cetak(teks: String) {
    println!("Isi: {}", teks);
}

fn main() {
    let judul = String::from("Belajar Rust");
    cetak(judul);
    println!("Judul lagi: {}", judul);
}`,
        showLineNumbers: true,
        options: [
          {
            id: "a",
            label: "Baris 6: `String::from` tidak bisa disimpan dengan `let`",
          },
          {
            id: "b",
            label: "Baris 7: `cetak(judul)` melarang pemakaian `String`",
          },
          {
            id: "c",
            label: "Baris 8: `judul` sudah pindah (moved) ke fungsi `cetak` di baris 7",
          },
          {
            id: "d",
            label: "Tidak ada error, program berjalan normal",
          },
        ],
        correctOptionId: "c",
        explanation:
          "Tepat! Karena fungsi `cetak` menerima `String` (bukan `&String`), kepemilikan `judul` berpindah ke dalam fungsi `cetak` lalu dilepas saat fungsi selesai. Memakai `judul` lagi di baris 8 memicu error `E0382`.",
      },
    },
    {
      type: "quiz",
      data: {
        id: "m1-l2-q2",
        kind: "concept-check",
        title: "Mini-Kuis 2: Memilih Cara Terhemat",
        prompt:
          "Kamu ingin mengirim sebuah `String` besar ke fungsi yang hanya perlu membaca isinya, lalu kamu masih mau memakai `String` itu lagi setelah fungsi selesai. Cara mana yang paling idiomatik dan hemat memori?",
        options: [
          {
            id: "a",
            label: "Mengubah parameter fungsi menjadi `&String` dan mengirim `&data` (Borrow)",
          },
          {
            id: "b",
            label: "Selalu memanggil `data.clone()` untuk setiap pemanggilan fungsi",
          },
          {
            id: "c",
            label: "Menjadikan semua variabel global dengan `static mut`",
          },
          {
            id: "d",
            label: "Membiarkan ownership pindah lalu menebak nilai sebelumnya",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Benar! Meminjam dengan `&` (Borrow) tidak menyalin isi Heap sama sekali, tetap menjaga kepemilikan di pemanggil, dan sangat cepat.",
      },
    },
  ],
};
