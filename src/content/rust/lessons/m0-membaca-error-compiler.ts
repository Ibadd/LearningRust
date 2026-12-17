import type { LessonData } from "@/types/course";

export const membacaErrorCompilerLesson: LessonData = {
  slug: "membaca-error-compiler",
  moduleId: "modul-0",
  moduleNumber: 0,
  order: 2,
  title: "Membaca Error Compiler Rust",
  shortTitle: "Membaca Error Compiler",
  subtitle:
    "Berhenti menebak-nebak saat muncul teks merah: pesan error compiler Rust justru sering memberi tahu jawaban persisnya.",
  estimatedMinutes: 7,
  objectives: [
    "Mengenali 4 bagian penting pesan error `rustc`: kode error, lokasi baris, sorotan `^^^`, dan saran `help:`.",
    "Memahami bahwa error saat kompilasi adalah fitur pengaman, bukan kegagalan pribadi.",
    "Memperbaiki error pemula paling sering (`E0384`) hanya dalam satu langkah.",
  ],
  sections: [
    {
      type: "concept",
      data: {
        id: "m0-l2-c1",
        badge: "Pola Pikir",
        title: "Compiler Rust Itu Tutor Paling Sabar",
        summary:
          "Saat pertama belajar Rust, kamu akan sering melihat pesan error berwarna merah di terminal. Jangan langsung bingung atau menganggap kodemu hancur—tim Rust menulis pesan errornya agar bisa dibaca seperti petunjuk perbaikan langkah demi langkah.",
        analogy: {
          title: "Analogi: Editor Naskah dengan Stabilo & Catatan Kaki",
          body: "Alih-alih cuma bilang 'tulisanmu salah', compiler Rust langsung menggarisbawahi kata yang bermasalah dengan tanda panah `^^^`, menyebutkan halaman dan barisnya, lalu menulis catatan kaki berlabel `help:` tentang cara membetulkannya.",
        },
        keyPoints: [
          {
            label: "1. Header `error[E0384]`",
            text: "Judul masalah dan kode uniknya. Jika masih bingung, kamu bisa menyalin kode `E0384` ke mesin pencari atau menjalankan `rustc --explain E0384`.",
          },
          {
            label: "2. Lokasi `--> src/main.rs:3:5`",
            text: "Artinya masalah ada di file `src/main.rs`, baris ke-3, kolom ke-5. Ini titik awal yang harus kamu buka.",
          },
          {
            label: "3. Panah penunjuk `^^^` vs garis `---`",
            text: "Tanda `^^^` menandai bagian yang memicu error, sedangkan garis `---` menunjuk konteks penyebabnya di baris sebelumnya.",
          },
          {
            label: "4. Saran perbaikan `help:`",
            text: "Hampir selalu disertai contoh persis perubahan kode yang disarankan compiler.",
          },
        ],
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m0-l2-w1",
        title: "Walkthrough: Membedah Error `E0384`",
        subtitle: "Lihat bagaimana compiler menangkap perubahan variabel yang tidak diizinkan.",
        filename: "src/main.rs",
        code: `fn main() {
    let skor = 10;
    skor = 20;
    println!("Skor akhir: {}", skor);
}`,
        playgroundCode: `fn main() {
    // Coba jalankan kode ini di Playground untuk melihat error E0384 aslinya,
    // lalu ubah baris 2 menjadi: let mut skor = 10;
    let skor = 10;
    skor = 20;
    println!("Skor akhir: {}", skor);
}`,
        steps: [
          {
            title: "Deklarasi variabel default (immutable)",
            description:
              "Di Rust, setiap variabel yang dibuat hanya dengan `let` bersifat tetap (immutable). Setelah bernilai `10`, nilainya terkunci.",
            highlightLines: [2],
            lineStatus: "normal",
            variables: [
              {
                name: "skor",
                typeLabel: "i32",
                value: "10",
                location: "stack",
                status: "active",
                note: "Terkunci (`immutable`) secara default",
              },
            ],
          },
          {
            title: "Compiler menolak baris 3 (`E0384`)",
            description:
              "Saat mencoba mengubah `skor = 20;`, compiler langsung berhenti sebelum program dibuat. Pesan error menunjuk persis ke baris 3 dengan saran `help: consider making this binding mutable: mut skor`.",
            highlightLines: [3],
            lineStatus: "error",
            variables: [
              {
                name: "skor",
                typeLabel: "i32",
                value: "10 (tidak bisa jadi 20)",
                location: "stack",
                status: "error",
                note: "`E0384`: cannot assign twice to immutable variable",
              },
            ],
            consoleOutput: [
              "error[E0384]: cannot assign twice to immutable variable `skor`",
              " --> src/main.rs:3:5",
              "  |",
              "2 |     let skor = 10;",
              "  |         ---- first assignment to `skor`",
              "3 |     skor = 20;",
              "  |     ^^^^^^^^^ cannot assign twice to immutable variable",
              "  |",
              "help: consider making this binding mutable: `mut skor`",
            ],
          },
          {
            title: "Terapkan saran help: tambahkan `mut`",
            description:
              "Jika baris 2 kita ubah menjadi `let mut skor = 10;`, izin perubahan dibuka. Compiler pun langsung menyetujui baris 3!",
            highlightLines: [2, 3],
            lineStatus: "success",
            variables: [
              {
                name: "skor",
                typeLabel: "i32 (mut)",
                value: "20",
                location: "stack",
                status: "mutated",
                note: "Berhasil diperbarui setelah memakai `let mut`",
              },
            ],
          },
          {
            title: "Program berjalan dan mencetak hasil",
            description:
              "Setelah error compile beres, program dieksekusi dan mencetak skor terbaru yaitu `20`.",
            highlightLines: [4],
            lineStatus: "success",
            variables: [
              {
                name: "skor",
                typeLabel: "i32 (mut)",
                value: "20",
                location: "stack",
                status: "active",
              },
            ],
            consoleOutput: ["Skor akhir: 20"],
          },
        ],
      },
    },
    {
      type: "concept",
      data: {
        id: "m0-l2-c2",
        badge: "Kebiasaan Baik",
        title: "Checklist 10 Detik Saat Menemui Error Baru",
        summary:
          "Saat muncul beberapa error sekaligus di terminal, jangan panik melihat panjangnya teks.",
        keyPoints: [
          {
            label: "Fokus pada error paling atas dulu",
            text: "Satu kesalahan kecil di baris atas sering memicu error berantai di bawahnya. Bereskan yang pertama, lalu jalankan `cargo check` lagi.",
          },
          {
            label: "Baca baris `help:` sampai tuntas",
            text: "Sekitar 7 dari 10 error pemula sudah punya solusi langsung di baris `help:` atau `note:`.",
          },
        ],
      },
    },
    {
      type: "playground",
      data: {
        id: "m0-l2-p1",
        title: "Latihan Memperbaiki Error di Playground",
        description:
          "Kode di Playground ini sengaja punya error `E0384`. Jalankan sekali untuk melihat pesan compiler asli, lalu perbaiki sesuai saran `help:`!",
        code: `fn main() {
    let level = 1;
    level = level + 1;
    println!("Naik ke level {}", level);
}`,
      },
    },
    {
      type: "quiz",
      data: {
        id: "m0-l2-q1",
        kind: "find-error",
        title: "Mini-Kuis: Temukan Baris Bermasalah",
        prompt:
          "Baris mana yang akan ditolak oleh compiler Rust, dan apa penyebabnya?",
        codeSnippet: `fn main() {
    let mut nyawa = 3;
    nyawa = nyawa - 1;
    let batas = 10;
    batas = 15;
    println!("Nyawa: {}, Batas: {}", nyawa, batas);
}`,
        showLineNumbers: true,
        options: [
          {
            id: "a",
            label: "Baris 3: `nyawa` tidak bisa dikurangi",
          },
          {
            id: "b",
            label: "Baris 5: `batas` dibuat tanpa `mut` sehingga tidak boleh diubah",
          },
          {
            id: "c",
            label: "Baris 6: `println!` hanya menerima satu variabel",
          },
          {
            id: "d",
            label: "Tidak ada error, program mencetak Nyawa: 2, Batas: 15",
          },
        ],
        correctOptionId: "b",
        explanation:
          "Betul! Variabel `nyawa` memakai `let mut` jadi baris 3 sah. Sebaliknya, `batas` di baris 4 dideklarasikan tanpa `mut`, sehingga baris 5 memicu error `E0384`.",
      },
    },
  ],
};
