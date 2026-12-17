import type { LessonData } from "@/types/course";

export const variabelTipeDataLesson: LessonData = {
  slug: "variabel-dan-tipe-data",
  moduleId: "modul-1",
  moduleNumber: 1,
  order: 1,
  title: "Variabel, Mutability & Tipe Data",
  shortTitle: "Variabel & Tipe Data",
  subtitle:
    "Kapan memakai `let`, `let mut`, atau shadowing, serta mengenal 4 tipe data paling sering dipakai di Rust.",
  estimatedMinutes: 10,
  objectives: [
    "Membedakan `let` (tetap), `let mut` (bisa diubah), dan shadowing (deklarasi ulang nama yang sama).",
    "Mengenali tipe data inti: bilangan bulat (`i32`/`usize`), desimal (`f64`), logika (`bool`), dan teks (`&str` vs `String`).",
    "Membaca kode yang memanfaatkan shadowing untuk mengubah tipe nilai dengan aman.",
  ],
  sections: [
    {
      type: "concept",
      data: {
        id: "m1-l1-c1",
        badge: "Variabel",
        title: "`let` vs `let mut` vs Shadowing",
        summary:
          "Di Rust, ketidakmampuan mengubah nilai variabel secara default justru membuat kode lebih mudah ditebak. Jika butuh mengubah isi variabel, kita harus mengatakannya secara sadar dengan `mut`.",
        analogy: {
          title: "Analogi: Tinta Permanen, Spidol Papan Tulis, dan Label Baru",
          body: "`let` biasa seperti menulis dengan tinta permanen—nilainya aman tidak sengaja berubah. `let mut` seperti spidol papan tulis—bisa dihapus dan diisi angka baru selama tipenya sama. Sementara shadowing (menulis `let` lagi dengan nama sama) seperti menempel label baru di atas kotak baru, bahkan boleh berbeda tipe datanya.",
        },
        keyPoints: [
          {
            label: "`let x = 5;`",
            text: "Nilai tetap (immutable). Aman dari perubahan tak sengaja.",
          },
          {
            label: "`let mut x = 5; x = 6;`",
            text: "Bisa diubah (mutable), tapi tipe datanya harus tetap sama.",
          },
          {
            label: "`let x = \"abc\"; let x = x.len();`",
            text: "Shadowing: membuat variabel baru dengan nama sama, sehingga tipe boleh berubah dari `&str` menjadi `usize`.",
          },
        ],
        glossary: [
          {
            term: "immutable",
            meaning: "Nilai yang tidak dapat diubah setelah ditetapkan pertama kali.",
          },
          {
            term: "mutable",
            meaning: "Nilai yang diizinkan berubah melalui kata kunci `mut`.",
          },
          {
            term: "shadowing",
            meaning:
              "Mendeklarasikan ulang variabel dengan kata kunci `let` dan nama yang sama untuk mengganti nilai atau tipenya.",
          },
          {
            term: "type inference",
            meaning:
              "Kemampuan compiler Rust menebak tipe data variabel secara otomatis dari nilainya.",
          },
        ],
      },
    },
    {
      type: "concept",
      data: {
        id: "m1-l1-c2",
        badge: "Tipe Data Inti",
        title: "Empat Keluarga Tipe Data yang Wajib Kamu Kenal",
        summary:
          "Rust adalah bahasa dengan tipe data ketat (statically typed). Kabar baiknya, kamu tidak perlu menghafal puluhan tipe sekaligus—cukup kuasai empat kelompok inti ini dulu.",
        keyPoints: [
          {
            label: "Bilangan bulat — `i32`, `u32`, `usize`",
            text: "`i32` bisa positif/negatif (default angka bulat). Awalan `u` (unsigned) hanya `0` ke atas. `usize` dipakai untuk ukuran atau indeks panjang teks/koleksi.",
          },
          {
            label: "Bilangan desimal — `f64`",
            text: "Tipe standar angka berkoma seperti `3.14` atau `98.5`. Catatan: Rust tidak otomatis menjumlahkan `i32` dengan `f64` tanpa konversi.",
          },
          {
            label: "Logika — `bool`",
            text: "Hanya punya dua nilai: `true` atau `false`. Dipakai untuk kondisi `if` dan status aktif.",
          },
          {
            label: "Teks — `&str` vs `String`",
            text: "`&str` adalah potongan teks tetap (seperti literal `\"Halo\"`), sedangkan `String` adalah teks yang bisa tumbuh dan diubah saat program berjalan.",
          },
        ],
        callout: {
          tone: "note",
          title: "Kenapa ada dua jenis teks (`&str` dan `String`)?",
          body: "Perbedaan ini berhubungan langsung dengan Ownership yang akan kita bedah di bab berikutnya. Untuk saat ini, ingat saja: `\"teks biasa\"` bertipe `&str`, dan `String::from(\"teks\")` bertipe `String`.",
        },
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m1-l1-w1",
        title: "Walkthrough: Perjalanan `mut` & Shadowing",
        subtitle: "Perhatikan perubahan nilai dan tipe data variabel di panel kanan.",
        filename: "src/main.rs",
        code: `fn main() {
    let mut poin: i32 = 10;
    poin += 5;

    let input = "Rust";
    let input = input.len();
    let siap: bool = input > 0;

    println!("Poin: {}, Panjang: {}, Siap: {}", poin, input, siap);
}`,
        playgroundCode: `fn main() {
    let mut poin: i32 = 10;
    poin += 5;

    let input = "Rust";
    let input = input.len();
    let siap: bool = input > 0;

    println!("Poin: {}, Panjang: {}, Siap: {}", poin, input, siap);
}`,
        steps: [
          {
            title: "Membuat variabel mutable bertipe `i32`",
            description:
              "`poin` ditandai `mut` sehingga nilainya boleh bertambah nanti. Penulisan `: i32` bersifat opsional di sini, berguna jika ingin memperjelas tipe.",
            highlightLines: [2],
            lineStatus: "normal",
            variables: [
              {
                name: "poin",
                typeLabel: "i32 (mut)",
                value: "10",
                location: "stack",
                status: "active",
              },
            ],
          },
          {
            title: "Memperbarui nilai variabel `mut`",
            description:
              "`poin += 5;` sama dengan `poin = poin + 5;`. Karena `mut` aktif dan tipenya tetap `i32`, nilai berubah mulus menjadi `15`.",
            highlightLines: [3],
            lineStatus: "success",
            variables: [
              {
                name: "poin",
                typeLabel: "i32 (mut)",
                value: "15",
                location: "stack",
                status: "mutated",
                note: "Nilai bertambah `+5` di slot memori yang sama",
              },
            ],
          },
          {
            title: "Variabel teks awal bernama `input`",
            description:
              "`input` dimulai sebagai potongan teks `&str` bernilai `\"Rust\"`.",
            highlightLines: [5],
            lineStatus: "normal",
            variables: [
              {
                name: "poin",
                typeLabel: "i32 (mut)",
                value: "15",
                location: "stack",
                status: "active",
              },
              {
                name: "input",
                typeLabel: "&str",
                value: "\"Rust\"",
                location: "stack",
                status: "active",
              },
            ],
          },
          {
            title: "Shadowing mengubah `&str` menjadi `usize`",
            description:
              "Baris `let input = input.len();` memakai kata kunci `let` lagi! Ini valid karena shadowing membuat ikatan baru bertipe `usize` (panjang teks = `4`) sambil tetap memakai nama `input` yang rapi.",
            highlightLines: [6],
            lineStatus: "success",
            variables: [
              {
                name: "poin",
                typeLabel: "i32 (mut)",
                value: "15",
                location: "stack",
                status: "active",
              },
              {
                name: "input",
                typeLabel: "usize (shadowed)",
                value: "4",
                location: "stack",
                status: "cloned",
                note: "Menggantikan label `input` sebelumnya; tipe berubah dari `&str` -> `usize`",
              },
            ],
          },
          {
            title: "Mengevaluasi boolean dan mencetak semua hasil",
            description:
              "Ekspresi `input > 0` menghasilkan nilai `bool` `true`, lalu `println!` mencetak seluruh ringkasan.",
            highlightLines: [7, 9],
            lineStatus: "success",
            variables: [
              {
                name: "poin",
                typeLabel: "i32 (mut)",
                value: "15",
                location: "stack",
                status: "active",
              },
              {
                name: "input",
                typeLabel: "usize",
                value: "4",
                location: "stack",
                status: "active",
              },
              {
                name: "siap",
                typeLabel: "bool",
                value: "true",
                location: "stack",
                status: "active",
              },
            ],
            consoleOutput: ["Poin: 15, Panjang: 4, Siap: true"],
          },
        ],
      },
    },
    {
      type: "playground",
      data: {
        id: "m1-l1-p1",
        title: "Coba Ubah Tipe Data di Playground",
        description:
          "Ubah isi teks `catatan` dan lihat apakah perhitungan `catatan.len()` berubah otomatis. Coba juga perhatikan apa yang terjadi jika kamu menghapus kata kunci `let` di baris shadowing.",
        code: `fn main() {
    let mut saldo = 50_000;
    saldo -= 12_500;

    let catatan = "Belajar Rust";
    let catatan = catatan.len();

    println!("Sisa saldo: {}, jumlah karakter: {}", saldo, catatan);
}`,
      },
    },
    {
      type: "quiz",
      data: {
        id: "m1-l1-q1",
        kind: "find-error",
        title: "Mini-Kuis 1: `mut` vs Shadowing",
        prompt: "Mengapa kode di bawah ini gagal dikompilasi pada baris ke-3?",
        codeSnippet: `fn main() {
    let mut nama = "Kopi";
    nama = nama.len();
    println!("{}", nama);
}`,
        showLineNumbers: true,
        options: [
          {
            id: "a",
            label: "Karena `nama` bukan variabel `mut`",
          },
          {
            id: "b",
            label: "Karena `mut` boleh ubah nilai, tapi tidak boleh ubah tipe dari `&str` ke `usize`",
          },
          {
            id: "c",
            label: "Karena method `.len()` hanya ada pada tipe angka",
          },
          {
            id: "d",
            label: "Karena `println!` tidak mendukung angka",
          },
        ],
        correctOptionId: "b",
        explanation:
          "Tepat sekali! `let mut` hanya mengizinkan perubahan nilai dengan tipe yang sama (`&str`). Kalau ingin mengubah tipe menjadi angka panjang (`usize`), gunakan shadowing (`let nama = nama.len();`).",
      },
    },
    {
      type: "quiz",
      data: {
        id: "m1-l1-q2",
        kind: "guess-output",
        title: "Mini-Kuis 2: Efek Shadowing di Dalam Blok",
        prompt: "Apa output yang dicetak baris terakhir di terminal?",
        codeSnippet: `fn main() {
    let angka = 10;
    {
        let angka = angka * 2;
        println!("Dalam blok: {}", angka);
    }
    println!("Luar blok: {}", angka);
}`,
        showLineNumbers: true,
        options: [
          {
            id: "a",
            label: "Dalam blok: 20, lalu Luar blok: 20",
          },
          {
            id: "b",
            label: "Dalam blok: 20, lalu Luar blok: 10",
          },
          {
            id: "c",
            label: "Error compile karena nama `angka` dipakai dua kali",
          },
          {
            id: "d",
            label: "Dalam blok: 10, lalu Luar blok: 20",
          },
        ],
        correctOptionId: "b",
        explanation:
          "Benar! Shadowing di dalam tanda kurung kurawal `{ ... }` hanya berlaku di blok dalam tersebut. Setelah blok selesai, variabel `angka` luar tetap bernilai `10`.",
      },
    },
  ],
};
