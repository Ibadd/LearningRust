import type { LessonData } from "@/types/course";

export const borrowingMutableLesson: LessonData = {
  slug: "borrowing-mutable-dan-aturan-pinjam",
  moduleId: "modul-2",
  moduleNumber: 2,
  order: 1,
  title: "Borrowing Mutable (&mut) & Aturan Pinjaman",
  shortTitle: "Borrowing Mutable (&mut)",
  subtitle:
    "Ubah data milik variabel lain dengan aman lewat `&mut`, pahami aturan anti bentrok `&` vs `&mut`, dan lihat cara Rust mencegah data race sejak kompilasi.",
  estimatedMinutes: 12,
  objectives: [
    "Meminjam sekaligus mengubah data milik variabel lain dengan `&mut` tanpa memindahkan Ownership.",
    "Menerapkan aturan emas pinjaman Rust: banyak pembaca (`&T`) sekaligus ATAU satu penulis (`&mut T`) untuk mencegah `data race`.",
    "Mengenali error `E0499` / `E0502` serta cara kerja Non-Lexical Lifetimes (`NLL`) saat pinjaman selesai dipakai.",
  ],
  sections: [
    {
      type: "concept",
      data: {
        id: "m2-l1-c1",
        badge: "Aturan Emas Borrowing",
        title: "Pinjam untuk Mengubah (`&mut`) & Aturan Anti Data Race",
        summary:
          "Sebelumnya kamu memakai `&T` hanya untuk membaca data milik orang lain. Saat sebuah fungsi perlu mengedit isi data itu langsung tanpa mengambil alih Ownership, Rust menyediakan referensi mutable (`&mut T`). Agar perubahan tetap aman dan bebas tabrakan, compiler menjaga ketat siapa saja yang boleh meminjam pada satu waktu.",
        analogy: {
          title: "Analogi: Mengedit Dokumen Bersama",
          body: "Bayangkan satu dokumen Google Docs. Banyak orang boleh membuka mode lihat (`&dokumen`) secara bersamaan karena tidak ada yang mengubah isinya. Namun, begitu satu orang memegang hak edit eksklusif (`&mut dokumen`), pembaca maupun editor lain harus menunggu giliran sampai proses edit itu selesai supaya teks tidak saling timpa.",
        },
        keyPoints: [
          {
            label: "Pemilik Wajib Mengizinkan (`let mut`)",
            text: "Kamu hanya bisa membuat referensi `&mut x` jika variabel pemiliknya dideklarasikan dengan `let mut x`. Data tetap aman dari perubahan tak terduga.",
          },
          {
            label: "Banyak Pembaca (`&T`) ATAU Satu Penulis (`&mut T`)",
            text: "Pada satu waktu yang sama, Rust mengizinkan jumlah `&T` tak terbatas, ATAU tepat satu `&mut T`. Keduanya tidak boleh aktif bersamaan agar tidak terjadi `data race`.",
          },
          {
            label: "Non-Lexical Lifetimes (`NLL`): Berakhir Saat Terakhir Dipakai",
            text: "Kabar baiknya, masa hidup pinjaman modern di Rust berakhir tepat pada baris terakhir pinjaman itu digunakan—bukan harus menunggu kurung kurawal penutup `}`.",
          },
        ],
        glossary: [
          {
            term: "&mut T",
            meaning:
              "Referensi mutable yang memberi izin meminjam sekaligus memodifikasi nilai asli tanpa memindahkan Ownership.",
          },
          {
            term: "Data Race",
            meaning:
              "Kondisi berbahaya saat dua akses menyentuh memori yang sama bersamaan dengan minimal satu akses menulis tanpa sinkronisasi.",
          },
          {
            term: "Borrow Checker",
            meaning:
              "Bagian compiler Rust yang memeriksa aturan `&T` vs `&mut T` sebelum program dijalankan.",
          },
          {
            term: "NLL",
            meaning:
              "Non-Lexical Lifetimes: aturan compiler yang mengakhiri pinjaman segera setelah baris pemakaian terakhirnya selesai.",
          },
          {
            term: "E0499 / E0502",
            meaning:
              "Kode error saat ada dua `&mut` aktif bersamaan (`E0499`) atau saat `&` dan `&mut` saling bertabrakan (`E0502`).",
          },
        ],
        callout: {
          tone: "tip",
          title: "Kenapa aturan ini justru bikin hidup lebih tenang?",
          body: "Di banyak bahasa lain, bug akibat dua bagian kode diam-diam mengubah data yang sama baru meledak saat dipakai pengguna. Rust menolak kode berisiko itu lebih awal lewat `E0499` atau `E0502` sebelum program sempat dijalankan.",
        },
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m2-l1-w1",
        title: "Walkthrough A: Mengubah Data Lewat `&mut` Tanpa Move",
        subtitle:
          "Lihat bagaimana `tambah_tag` meminjam `dokumen` secara mutable, mengedit Heap #1 langsung, lalu mengembalikan kendali ke `main`.",
        filename: "src/main.rs",
        code: `fn tambah_tag(dok: &mut String) {
    dok.push_str(" [Disetujui]");
}

fn main() {
    let mut dokumen = String::from("Draf Modul 2");
    tambah_tag(&mut dokumen);
    println!("Hasil akhir: {}", dokumen);
}`,
        playgroundCode: `fn tambah_tag(dok: &mut String) {
    dok.push_str(" [Disetujui]");
}

fn main() {
    let mut dokumen = String::from("Draf Modul 2");
    tambah_tag(&mut dokumen);
    println!("Hasil akhir: {}", dokumen);
}`,
        steps: [
          {
            title: "Inisialisasi: Pemilik dibuat dengan `let mut`",
            description:
              "Variabel `dokumen` di `main` dibuat memakai `let mut` agar datanya di `Heap #1` boleh diubah, termasuk lewat pinjaman `&mut`.",
            highlightLines: [6],
            lineStatus: "normal",
            variables: [
              {
                name: "dokumen",
                typeLabel: "String",
                value: "ptr -> Heap #1",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Draf Modul 2\"",
                note: "Pemilik sah dengan izin `mut`",
              },
            ],
          },
          {
            title: "Pinjam Edit: Mengirim `&mut dokumen` ke fungsi",
            description:
              "Baris 7 memanggil `tambah_tag(&mut dokumen)`. Ownership tidak pindah! Parameter `dok` (`&mut String`) hanya meminjam akses tulis eksklusif ke `Heap #1`.",
            highlightLines: [1, 7],
            lineStatus: "normal",
            variables: [
              {
                name: "dokumen",
                typeLabel: "String",
                value: "ptr -> Heap #1",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Draf Modul 2\"",
                note: "Tetap pemilik, sementara menunggu fungsi selesai",
              },
              {
                name: "dok",
                typeLabel: "&mut String",
                value: "mut ref -> dokumen",
                location: "ref",
                status: "borrowed",
                heapId: "Heap #1",
                heapValue: "\"Draf Modul 2\"",
                note: "Satu-satunya akses edit yang aktif",
              },
            ],
          },
          {
            title: "Modifikasi: Isi `Heap #1` diubah di tempat",
            description:
              "Baris 2 menjalankan `dok.push_str(...)` yang langsung menambahkan teks ke `Heap #1` milik `dokumen` tanpa membuat alokasi terpisah atau menyalin ulang.",
            highlightLines: [2],
            lineStatus: "success",
            variables: [
              {
                name: "dokumen",
                typeLabel: "String",
                value: "ptr -> Heap #1",
                location: "heap",
                status: "mutated",
                heapId: "Heap #1",
                heapValue: "\"Draf Modul 2 [Disetujui]\"",
                note: "Isi teks berubah langsung di memori asli",
              },
              {
                name: "dok",
                typeLabel: "&mut String",
                value: "mut ref -> dokumen",
                location: "ref",
                status: "borrowed",
                heapId: "Heap #1",
                heapValue: "\"Draf Modul 2 [Disetujui]\"",
                note: "Pinjaman mutable selesai di akhir fungsi",
              },
            ],
          },
          {
            title: "Selesai: Pinjaman berakhir & nilai baru tercetak",
            description:
              "Begitu `tambah_tag` selesai, pinjaman `dok` berakhir otomatis. Di baris 8 `dokumen` tetap valid dan sudah berisi teks hasil edit.",
            highlightLines: [8, 9],
            lineStatus: "success",
            variables: [
              {
                name: "dokumen",
                typeLabel: "String",
                value: "ptr -> Heap #1",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Draf Modul 2 [Disetujui]\"",
                note: "Siap dibaca atau dipinjam kembali",
              },
            ],
            consoleOutput: ["Hasil akhir: Draf Modul 2 [Disetujui]"],
          },
        ],
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m2-l1-w2",
        title: "Walkthrough B: Bentrok `&` vs `&mut` (`E0502`) & Solusi NLL",
        subtitle:
          "Perhatikan kapan dua pembaca `&` aman dipakai bersama, kenapa `&mut` di tengah ditolak (`E0502`), dan kenapa di baris 10 langsung boleh berkat NLL.",
        filename: "src/main.rs",
        code: `fn main() {
    let mut dokumen = String::from("Catatan");

    let pembaca1 = &dokumen;
    let pembaca2 = &dokumen;
    // let editor = &mut dokumen; // Error E0502 jika aktif di sini!
    println!("Baca bersama: {} & {}", pembaca1, pembaca2);
    // ^ Pemakaian terakhir pembaca1 & pembaca2 (NLL selesai)

    let editor = &mut dokumen;
    editor.push_str(" Final");
    println!("Setelah diedit: {}", editor);
}`,
        playgroundCode: `fn main() {
    let mut dokumen = String::from("Catatan");

    let pembaca1 = &dokumen;
    let pembaca2 = &dokumen;
    // Coba hapus tanda komentar di bawah untuk melihat error E0502:
    // let editor = &mut dokumen;
    println!("Baca bersama: {} & {}", pembaca1, pembaca2);

    // Berkat NLL, pembaca1 & pembaca2 sudah selesai dipakai di baris atas,
    // sehingga baris di bawah ini 100% sah:
    let editor = &mut dokumen;
    editor.push_str(" Final");
    println!("Setelah diedit: {}", editor);
}`,
        steps: [
          {
            title: "Mulai: Siapkan dokumen mutable",
            description:
              "`dokumen` menyimpan `\"Catatan\"` di `Heap #1` dan punya izin `mut`.",
            highlightLines: [2],
            lineStatus: "normal",
            variables: [
              {
                name: "dokumen",
                typeLabel: "String",
                value: "ptr -> Heap #1",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Catatan\"",
              },
            ],
          },
          {
            title: "Banyak Pembaca: Dua referensi `&` boleh bersamaan",
            description:
              "`pembaca1` dan `pembaca2` sama-sama meminjam akses baca (`&String`). Karena tidak ada yang mengubah `Heap #1`, Rust mengizinkan keduanya aktif berbarengan.",
            highlightLines: [4, 5],
            lineStatus: "success",
            variables: [
              {
                name: "dokumen",
                typeLabel: "String",
                value: "ptr -> Heap #1",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Catatan\"",
              },
              {
                name: "pembaca1",
                typeLabel: "&String",
                value: "ref -> dokumen",
                location: "ref",
                status: "borrowed",
                heapId: "Heap #1",
                heapValue: "\"Catatan\"",
                note: "Pembaca aktif #1",
              },
              {
                name: "pembaca2",
                typeLabel: "&String",
                value: "ref -> dokumen",
                location: "ref",
                status: "borrowed",
                heapId: "Heap #1",
                heapValue: "\"Catatan\"",
                note: "Pembaca aktif #2 (aman bersama pembaca1)",
              },
            ],
          },
          {
            title: "Bentrok E0502: Kenapa baris 6 dikomentari?",
            description:
              "Jika baris 6 dibuka, kamu meminta `&mut dokumen` sementara `pembaca1` & `pembaca2` masih akan dipakai di baris 7. Compiler langsung menolak dengan `E0502` agar pembaca tidak melihat data yang berubah di tengah jalan.",
            highlightLines: [6],
            lineStatus: "error",
            variables: [
              {
                name: "dokumen",
                typeLabel: "String",
                value: "ptr -> Heap #1",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Catatan\"",
              },
              {
                name: "pembaca1",
                typeLabel: "&String",
                value: "ref -> dokumen",
                location: "ref",
                status: "borrowed",
                heapId: "Heap #1",
                heapValue: "\"Catatan\"",
                note: "Masih dibutuhkan di baris 7",
              },
              {
                name: "pembaca2",
                typeLabel: "&String",
                value: "ref -> dokumen",
                location: "ref",
                status: "borrowed",
                heapId: "Heap #1",
                heapValue: "\"Catatan\"",
                note: "Masih dibutuhkan di baris 7",
              },
              {
                name: "editor",
                typeLabel: "&mut String",
                value: "ditolak (bentrok &)",
                location: "ref",
                status: "error",
                note: "`E0502`: tidak boleh `&mut` saat `&` masih aktif",
              },
            ],
            consoleOutput: [
              "error[E0502]: cannot borrow `dokumen` as mutable because it is also borrowed as immutable",
              "  --> src/main.rs:6:18",
              "   |",
              "4  |     let pembaca1 = &dokumen;",
              "   |                    -------- immutable borrow occurs here",
              "6  |     let editor = &mut dokumen;",
              "   |                  ^^^^^^^^^^^^ mutable borrow occurs here",
              "7  |     println!(\"Baca bersama: {} & {}\", pembaca1, pembaca2);",
              "   |                                       --------- immutable borrow later used here",
            ],
          },
          {
            title: "NLL Berakhir: Pembaca selesai di baris 7",
            description:
              "Setelah `println!` di baris 7 mencetak `pembaca1` dan `pembaca2`, keduanya tidak pernah dipakai lagi. Berkat Non-Lexical Lifetimes (`NLL`), kedua pinjaman baca langsung selesai di sini!",
            highlightLines: [7, 8],
            lineStatus: "warning",
            variables: [
              {
                name: "dokumen",
                typeLabel: "String",
                value: "ptr -> Heap #1",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Catatan\"",
                note: "Bebas dari semua pinjaman baca",
              },
              {
                name: "pembaca1",
                typeLabel: "&String",
                value: "pinjaman berakhir (NLL)",
                location: "ref",
                status: "dropped",
                note: "Pemakaian terakhir sudah lewat",
              },
              {
                name: "pembaca2",
                typeLabel: "&String",
                value: "pinjaman berakhir (NLL)",
                location: "ref",
                status: "dropped",
                note: "Pemakaian terakhir sudah lewat",
              },
            ],
            consoleOutput: ["Baca bersama: Catatan & Catatan"],
          },
          {
            title: "Aman Diedit: `editor` bekerja tanpa konflik",
            description:
              "Karena tidak ada lagi pembaca aktif, baris 10–12 sah membuat `editor = &mut dokumen`, menambah teks `\" Final\"`, dan mencetak hasilnya.",
            highlightLines: [10, 11, 12],
            lineStatus: "success",
            variables: [
              {
                name: "dokumen",
                typeLabel: "String",
                value: "ptr -> Heap #1",
                location: "heap",
                status: "mutated",
                heapId: "Heap #1",
                heapValue: "\"Catatan Final\"",
                note: "Diperbarui lewat `editor`",
              },
              {
                name: "editor",
                typeLabel: "&mut String",
                value: "mut ref -> dokumen",
                location: "ref",
                status: "borrowed",
                heapId: "Heap #1",
                heapValue: "\"Catatan Final\"",
                note: "Pinjaman mutable tunggal yang sah",
              },
            ],
            consoleOutput: [
              "Baca bersama: Catatan & Catatan",
              "Setelah diedit: Catatan Final",
            ],
          },
        ],
      },
    },
    {
      type: "playground",
      data: {
        id: "m2-l1-p1",
        title: "Eksperimen `&mut`, Banyak Pembaca & NLL di Playground",
        description:
          "Jalankan kode ini, lalu coba buat dua `&mut` sekaligus atau pindahkan `let ubah = &mut catatan;` ke atas `println!` pembaca untuk melihat Borrow Checker menjaga kode dari `E0499` dan `E0502`.",
        code: `fn tambahkan_progres(catatan: &mut String, tambahan: &str) {
    catatan.push_str(tambahan);
}

fn main() {
    let mut catatan = String::from("Modul 2");

    let lihat_a = &catatan;
    let lihat_b = &catatan;
    println!("Pembaca: {} | {}", lihat_a, lihat_b);

    // Setelah baris 10, lihat_a dan lihat_b selesai dipakai (NLL),
    // jadi kita aman membuat pinjaman mutable:
    let ubah = &mut catatan;
    tambahkan_progres(ubah, " -> Borrowing Lanjut");
    println!("Update: {}", catatan);
}`,
      },
    },
    {
      type: "quiz",
      data: {
        id: "m2-l1-q1",
        kind: "find-error",
        title: "Mini-Kuis 1: Deteksi Bentrok Dua Penulis",
        prompt:
          "Perhatikan kode di bawah. Baris mana yang memicu penolakan compiler (`E0499`) karena melanggar aturan pinjaman mutable?",
        codeSnippet: `fn main() {
    let mut skor = 10;
    let r1 = &mut skor;
    let r2 = &mut skor;
    println!("{} dan {}", r1, r2);
}`,
        showLineNumbers: true,
        options: [
          {
            id: "a",
            label: "Baris 2: `let mut skor = 10;` tidak bisa dipinjam dengan `&mut`",
          },
          {
            id: "b",
            label: "Baris 4: membuat `&mut skor` kedua saat `r1` masih dipakai di baris 5 (`E0499`)",
          },
          {
            id: "c",
            label: "Baris 5: `println!` tidak boleh mencetak nilai referensi",
          },
          {
            id: "d",
            label: "Tidak ada error, hasilnya `10 dan 10`",
          },
        ],
        correctOptionId: "b",
        explanation:
          "Tepat! Rust hanya mengizinkan SATU referensi mutable (`&mut`) aktif pada satu waktu. Karena `r1` masih dipakai di baris 5, membuat `r2 = &mut skor` di baris 4 memicu `error[E0499]: cannot borrow skor as mutable more than once at a time`.",
      },
    },
    {
      type: "quiz",
      data: {
        id: "m2-l1-q2",
        kind: "guess-output",
        title: "Mini-Kuis 2: Tebak Hasil Berkat NLL",
        prompt:
          "Apakah kode berikut berhasil dikompilasi, dan apa yang tercetak di terminal?",
        codeSnippet: `fn main() {
    let mut teks = String::from("Rust");
    let baca = &teks;
    println!("Awal: {}", baca);

    let ubah = &mut teks;
    ubah.push_str(" Aman");
    println!("Akhir: {}", ubah);
}`,
        showLineNumbers: true,
        options: [
          {
            id: "a",
            label: "Error `E0502` karena `baca` (`&`) dan `ubah` (`&mut`) ada di blok `main` yang sama",
          },
          {
            id: "b",
            label: "Berhasil, mencetak `Awal: Rust` lalu `Akhir: Rust Aman`",
          },
          {
            id: "c",
            label: "Error `E0382` karena `teks` dipindahkan ke `ubah`",
          },
          {
            id: "d",
            label: "Berhasil, mencetak `Awal: Rust Aman` lalu `Akhir: Rust Aman`",
          },
        ],
        correctOptionId: "b",
        explanation:
          "Benar! Berkat Non-Lexical Lifetimes (`NLL`), masa pinjam `baca` selesai begitu baris 4 (`println!`) tuntas. Baris 6 pun bebas mengambil `&mut teks` dan mengubahnya menjadi `\"Rust Aman\"`.",
      },
    },
  ],
};
