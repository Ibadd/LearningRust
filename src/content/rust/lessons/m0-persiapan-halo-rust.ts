import type { LessonData } from "@/types/course";

export const persiapanHaloRustLesson: LessonData = {
  slug: "persiapan-dan-halo-rust",
  moduleId: "modul-0",
  moduleNumber: 0,
  order: 1,
  title: "Persiapan & Halo Rust",
  shortTitle: "Setup Cargo & Halo Rust",
  subtitle:
    "Pasang Rust langkah demi langkah, kenalan dengan `rustup` dan `cargo`, lalu bedah anatomi program Rust pertamamu.",
  estimatedMinutes: 12,
  objectives: [
    "Memasang Rust secara lokal lewat `rustup` dan menyiapkan ekstensi `rust-analyzer` di VS Code (atau memakai Rust Playground).",
    "Memahami fungsi `rustup` (pengelola versi Rust) dan `cargo` (asisten proyek).",
    "Mengetahui perintah wajib: `cargo new`, `cargo check`, dan `cargo run`.",
    "Membaca struktur `fn main()` dan macro `println!` pada program pertama.",
  ],
  sections: [
    {
      type: "concept",
      data: {
        id: "m0-l1-c1",
        badge: "Konsep Inti",
        title: "Kenapa Rust Terasa Berbeda (dan Nyaman Setelah Paham)",
        summary:
          "Rust dirancang supaya bug memori dan kesalahan tipe data tertangkap sebelum program dijalankan. Kamu tidak perlu menghafal seluruh syntax di awal—cukup paham cara kerja alat bantu dan pesan pemeriksanya.",
        analogy: {
          title: "Analogi: Kopilot Penerbangan yang Teliti",
          body: "Bahasa lain sering membiarkan pesawat langsung lepas landas lalu baru berbunyi kalau ada sekrup longgar di udara. Compiler Rust bertindak seperti kopilot yang memeriksa seluruh panel di landasan: mungkin sedikit cerewet sebelum terbang, tapi begitu lolos, program berjalan super cepat dan tenang.",
        },
        glossary: [
          {
            term: "rustup",
            meaning:
              "Alat CLI untuk memasang dan memperbarui compiler Rust serta komponen pendukungnya.",
          },
          {
            term: "cargo",
            meaning:
              "Asisten resmi Rust yang mengurus pembuatan proyek, kompilasi, pengujian, dan paket pustaka.",
          },
          {
            term: "crate",
            meaning:
              "Sebutan untuk satu paket kode atau pustaka (library) di ekosistem Rust.",
          },
          {
            term: "macro",
            meaning:
              "Potongan kode khusus berakhiran tanda seru (seperti `println!`) yang memperluas kode sebelum dikompilasi.",
          },
        ],
      },
    },
    {
      type: "setup",
      data: {
        id: "m0-l1-setup",
        badge: "Setup Lingkungan Belajar",
        title: "Langkah demi Langkah: Instalasi Rust di Komputer",
        subtitle:
          "Pilih sistem operasimu, ikuti 5 langkah berurutan, lalu centang tiap langkah yang sudah beres. Progres checklist tersimpan otomatis di browser.",
        defaultPlatformId: "windows",
        platforms: [
          {
            id: "windows",
            label: "Windows",
            steps: [
              {
                id: "prereq",
                title: "Siapkan Prasyarat Sistem (C++ Build Tools)",
                description:
                  "Di Windows, Rust membutuhkan Microsoft C++ Build Tools (bagian dari Visual Studio Build Tools) sebagai linker untuk menyusun file eksekusi `.exe`. Jika sudah terpasang sebelumnya, kamu bisa langsung lanjut ke langkah berikutnya.",
                links: [
                  {
                    label: "Unduh Visual Studio Build Tools",
                    href: "https://visualstudio.microsoft.com/visual-cpp-build-tools/",
                  },
                ],
                note: "Saat installer Visual Studio terbuka, centang workload \"Desktop development with C++\" lalu selesaikan instalasi.",
              },
              {
                id: "rustup",
                title: "Pasang `rustup`",
                description:
                  "Pasang `rustup` dengan mengunduh installer `rustup-init.exe` dari situs resmi Rust, atau langsung lewat perintah `winget` di PowerShell atau Command Prompt.",
                links: [
                  {
                    label: "Unduh rustup-init.exe (rustup.rs)",
                    href: "https://rustup.rs/",
                  },
                ],
                commands: [
                  {
                    label: "Atau lewat terminal (winget)",
                    command: "winget install Rustlang.Rustup",
                  },
                ],
                note: "Ketika installer menampilkan pilihan di terminal, tekan `Enter` untuk memilih opsi standar (default `1`).",
              },
              {
                id: "verify",
                title: "Buka Ulang Terminal & Verifikasi",
                description:
                  "Tutup jendela terminal lama lalu buka ulang PowerShell, Command Prompt, atau Windows Terminal agar jalur `PATH` Rust terbaca. Jalankan dua perintah ini untuk memastikan `rustc` dan `cargo` sudah aktif.",
                commands: [
                  {
                    command: "rustc --version",
                    expectedOutput: "rustc 1.8x.x (xxxxxxxxx 202x-xx-xx)",
                  },
                  {
                    command: "cargo --version",
                    expectedOutput: "cargo 1.8x.x (xxxxxxxxx 202x-xx-xx)",
                  },
                ],
                note: "Nomor versi persis bisa berbeda mengikuti rilis Rust terbaru—yang terpenting tidak muncul error bahwa perintah tidak dikenali.",
              },
              {
                id: "editor",
                title: "Siapkan Editor (VS Code)",
                description:
                  "Pasang ekstensi `rust-analyzer` di Visual Studio Code agar petunjuk tipe data, autocomplete, dan error compiler langsung muncul saat kamu mengetik kode.",
                links: [
                  {
                    label: "Unduh VS Code",
                    href: "https://code.visualstudio.com/",
                  },
                  {
                    label: "Ekstensi rust-analyzer",
                    href: "https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer",
                  },
                ],
                commands: [
                  {
                    label: "Opsional: pasang ekstensi lewat terminal",
                    command: "code --install-extension rust-lang.rust-analyzer",
                  },
                ],
              },
              {
                id: "first-project",
                title: "Buat & Jalankan Proyek Pertama",
                description:
                  "Uji seluruh rangkaian instalasi dengan membuat proyek baru bernama `halo_rust` lalu menjalankannya lewat `cargo`.",
                commands: [
                  {
                    label: "1. Buat proyek baru",
                    command: "cargo new halo_rust",
                  },
                  {
                    label: "2. Masuk ke folder proyek",
                    command: "cd halo_rust",
                  },
                  {
                    label: "3. Kompilasi & jalankan program",
                    command: "cargo run",
                    expectedOutput:
                      "   Compiling halo_rust v0.1.0 (...\\halo_rust)\n    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.8s\n     Running `target\\debug\\halo_rust.exe`\nHello, world!",
                  },
                ],
                note: "Jika `Hello, world!` sudah tercetak di terminal, komputermu siap dipakai belajar Rust secara lokal.",
              },
            ],
          },
          {
            id: "unix",
            label: "macOS / Linux",
            steps: [
              {
                id: "prereq",
                title: "Siapkan Prasyarat Sistem",
                description:
                  "Pastikan C compiler dan linker sistem sudah tersedia sebelum memasang Rust. Jalankan perintah di bawah sesuai sistem operasimu.",
                commands: [
                  {
                    label: "macOS (Command Line Tools)",
                    command: "xcode-select --install",
                  },
                  {
                    label: "Ubuntu / Debian Linux",
                    command: "sudo apt update && sudo apt install build-essential",
                  },
                ],
                note: "Untuk distro Linux lain: Fedora memakai `sudo dnf groupinstall \"Development Tools\"`, sedangkan Arch Linux memakai `sudo pacman -S base-devel`.",
              },
              {
                id: "rustup",
                title: "Pasang `rustup`",
                description:
                  "Jalankan script installer resmi `rustup` di terminal. Saat muncul pilihan instalasi di layar, tekan `Enter` untuk memilih pengaturan standar.",
                links: [
                  {
                    label: "Halaman resmi rustup.rs",
                    href: "https://rustup.rs/",
                  },
                ],
                commands: [
                  {
                    label: "Terminal macOS / Linux",
                    command: "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh",
                  },
                ],
              },
              {
                id: "verify",
                title: "Buka Ulang Terminal & Verifikasi",
                description:
                  "Tutup lalu buka kembali terminal (atau muat ulang variabel environment `cargo` dengan perintah pertama), lalu pastikan `rustc` dan `cargo` sudah terbaca.",
                commands: [
                  {
                    label: "Opsional tanpa menutup terminal",
                    command: "source \"$HOME/.cargo/env\"",
                  },
                  {
                    command: "rustc --version",
                    expectedOutput: "rustc 1.8x.x (xxxxxxxxx 202x-xx-xx)",
                  },
                  {
                    command: "cargo --version",
                    expectedOutput: "cargo 1.8x.x (xxxxxxxxx 202x-xx-xx)",
                  },
                ],
              },
              {
                id: "editor",
                title: "Siapkan Editor (VS Code)",
                description:
                  "Pasang ekstensi `rust-analyzer` di Visual Studio Code agar petunjuk tipe data, autocomplete, dan error compiler langsung terlihat saat mengetik kode.",
                links: [
                  {
                    label: "Unduh VS Code",
                    href: "https://code.visualstudio.com/",
                  },
                  {
                    label: "Ekstensi rust-analyzer",
                    href: "https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer",
                  },
                ],
                commands: [
                  {
                    label: "Opsional: pasang ekstensi lewat terminal",
                    command: "code --install-extension rust-lang.rust-analyzer",
                  },
                ],
              },
              {
                id: "first-project",
                title: "Buat & Jalankan Proyek Pertama",
                description:
                  "Buat proyek awal dengan `cargo` dan jalankan untuk memastikan compiler serta linker bekerja normal.",
                commands: [
                  {
                    label: "1. Buat proyek baru",
                    command: "cargo new halo_rust",
                  },
                  {
                    label: "2. Masuk ke folder proyek",
                    command: "cd halo_rust",
                  },
                  {
                    label: "3. Kompilasi & jalankan program",
                    command: "cargo run",
                    expectedOutput:
                      "   Compiling halo_rust v0.1.0 (.../halo_rust)\n    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.8s\n     Running `target/debug/halo_rust`\nHello, world!",
                  },
                ],
                note: "Begitu teks `Hello, world!` tercetak, lingkungan Rust lokalmu sudah 100% siap.",
              },
            ],
          },
        ],
        skipNote: {
          title: "Belum di depan laptop atau belum mau install dulu?",
          body: "Tenang! Kamu tetap bisa lanjut belajar semua materi di portal ini dan langsung menjalankan contoh kode di browser lewat",
          linkLabel: "Rust Playground",
          linkHref: "https://play.rust-lang.org/",
        },
      },
    },
    {
      type: "concept",
      data: {
        id: "m0-l1-c2",
        badge: "Alat Kerja Lokal",
        title: "Tiga Perintah Cargo yang Bakal Paling Sering Kamu Pakai",
        summary:
          "Setelah Rust terpasang lewat panduan di atas, hampir semua aktivitas ngoding sehari-hari cukup memakai tiga perintah `cargo` ini di terminal.",
        keyPoints: [
          {
            label: "1. Buat proyek baru — `cargo new halo_rust`",
            text: "Otomatis membuat folder proyek berisi `Cargo.toml` (kartu identitas proyek) dan `src/main.rs` (kode utama).",
          },
          {
            label: "2. Cek cepat tanpa bikin file eksekusi — `cargo check`",
            text: "Memeriksa apakah kodemu lolos aturan compiler dalam hitungan detik. Ideal dipakai sesering mungkin sambil mengetik.",
          },
          {
            label: "3. Kompilasi & jalankan — `cargo run`",
            text: "Mengubah kode Rust menjadi program asli lalu langsung mengeksekusinya di terminal.",
          },
        ],
        callout: {
          tone: "tip",
          title: "Tips alur kerja harian",
          body: "Saat sedang menulis kode, jalankan `cargo check` lebih dulu karena jauh lebih cepat daripada `cargo run`. Pakai `cargo run` saat kodemu sudah bersih dan siap dijalankan.",
        },
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m0-l1-w1",
        title: "Walkthrough: Anatomi Program Halo Rust",
        subtitle:
          "Klik langkah berikutnya untuk melihat urutan eksekusi `fn main()` dan isi variabel.",
        filename: "src/main.rs",
        code: `fn main() {
    // Teks tetap (&str) untuk nama pembelajar
    let nama = "Budi";
    let modul = 0;

    println!("Halo, {}! Selamat datang di Modul {}.", nama, modul);
}`,
        playgroundCode: `fn main() {
    let nama = "Budi";
    let modul = 0;

    println!("Halo, {}! Selamat datang di Modul {}.", nama, modul);
}`,
        steps: [
          {
            title: "Titik masuk utama: `fn main()`",
            description:
              "Setiap program Rust yang bisa dijalankan selalu mulai dari fungsi bernama `main`. Kata kunci `fn` adalah singkatan dari function (fungsi).",
            highlightLines: [1],
            lineStatus: "normal",
            variables: [],
          },
          {
            title: "Menyimpan nama ke variabel immutable",
            description:
              "Baris `let nama = \"Budi\";` membuat variabel `nama` bertipe `&str` (potongan teks tetap). Titik koma `;` wajib di akhir pernyataan.",
            highlightLines: [3],
            lineStatus: "normal",
            variables: [
              {
                name: "nama",
                typeLabel: "&str",
                value: "\"Budi\"",
                location: "stack",
                status: "active",
                note: "Menunjuk ke teks statis di memori program",
              },
            ],
          },
          {
            title: "Menyimpan angka modul",
            description:
              "Rust otomatis menebak (type inference) bahwa `0` adalah bilangan bulat `i32` tanpa perlu kita tulis manual.",
            highlightLines: [4],
            lineStatus: "normal",
            variables: [
              {
                name: "nama",
                typeLabel: "&str",
                value: "\"Budi\"",
                location: "stack",
                status: "active",
              },
              {
                name: "modul",
                typeLabel: "i32",
                value: "0",
                location: "stack",
                status: "active",
                note: "Bilangan bulat default 32-bit",
              },
            ],
          },
          {
            title: "Mencetak ke terminal dengan `println!`",
            description:
              "Tanda seru `!` menandakan `println!` adalah macro, bukan fungsi biasa. Setiap kurung kurawal `{}` diisi berurutan oleh `nama` dan `modul`.",
            highlightLines: [6],
            lineStatus: "success",
            variables: [
              {
                name: "nama",
                typeLabel: "&str",
                value: "\"Budi\"",
                location: "stack",
                status: "active",
              },
              {
                name: "modul",
                typeLabel: "i32",
                value: "0",
                location: "stack",
                status: "active",
              },
            ],
            consoleOutput: ["Halo, Budi! Selamat datang di Modul 0."],
          },
          {
            title: "Program selesai dengan bersih",
            description:
              "Saat mencapai kurung kurawal penutup `}`, ruang lingkup `main` berakhir dan semua variabel dibersihkan otomatis tanpa garbage collector.",
            highlightLines: [7],
            lineStatus: "normal",
            variables: [
              {
                name: "nama",
                typeLabel: "&str",
                value: "\"Budi\"",
                location: "stack",
                status: "dropped",
                note: "Keluar dari scope `main`",
              },
              {
                name: "modul",
                typeLabel: "i32",
                value: "0",
                location: "stack",
                status: "dropped",
                note: "Keluar dari scope `main`",
              },
            ],
            consoleOutput: ["Halo, Budi! Selamat datang di Modul 0."],
          },
        ],
      },
    },
    {
      type: "playground",
      data: {
        id: "m0-l1-p1",
        title: "Eksperimen di Rust Playground",
        description:
          "Ubah nilai `nama` atau tambahkan baris `println!` kedua di Playground resmi Rust, lalu tekan tombol Run (atau `Ctrl+Enter`).",
        code: `fn main() {
    let nama = "Teman Rust";
    let target_hari = 5;

    println!("Halo, {}!", nama);
    println!("Target selesai Modul 0 & 1: {} hari.", target_hari);
}`,
      },
    },
    {
      type: "quiz",
      data: {
        id: "m0-l1-q1",
        kind: "guess-output",
        title: "Mini-Kuis: Tebak Output",
        prompt: "Apa yang akan tercetak di terminal saat kode berikut dijalankan?",
        codeSnippet: `fn main() {
    let bahasa = "Rust";
    let tahun = 2015;
    println!("{} rilis versi 1.0 pada {}", bahasa, tahun);
}`,
        showLineNumbers: true,
        options: [
          {
            id: "a",
            label: "Rust rilis versi 1.0 pada 2015",
          },
          {
            id: "b",
            label: "{} rilis versi 1.0 pada {}",
          },
          {
            id: "c",
            label: "2015 rilis versi 1.0 pada Rust",
          },
          {
            id: "d",
            label: "Gagal compile karena tanda seru pada `println!`",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Tepat! Kurung kurawal `{}` pertama diganti argumen pertama (`bahasa`) dan kurung kurawal kedua diganti argumen kedua (`tahun`). Tanda seru pada `println!` memang syntax resmi macro di Rust.",
      },
    },
  ],
};
