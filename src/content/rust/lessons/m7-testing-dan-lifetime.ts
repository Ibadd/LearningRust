import type { LessonData } from "@/types/course";

export const testingDanLifetimeLesson: LessonData = {
  slug: "menulis-test-dan-memahami-lifetime",
  moduleId: "modul-7",
  moduleNumber: 7,
  order: 1,
  title: "Menulis Unit Test & Memahami Lifetime Dasar",
  shortTitle: "Unit Test & Lifetime ('a)",
  subtitle:
    "Lindungi kodemu dari bug diam-diam lewat unit test bawaan Rust, lalu pahami cara kerja Lifetime (`'a`) agar tidak lagi bingung saat compiler menegur soal umur referensi.",
  estimatedMinutes: 20,
  objectives: [
    "Menulis unit test dengan `#[test]`, `#[cfg(test)]`, `assert_eq!`, `assert!`, dan `#[should_panic]`, lalu menjalankannya lewat `cargo test`.",
    "Memahami kenapa Rust memiliki konsep Lifetime (`'a`) untuk mencegah dangling reference (referensi ke data yang sudah dihapus).",
    "Mengenali kapan compiler bisa menebak lifetime secara otomatis (lifetime elision) dan kapan kita perlu menuliskan `'a` secara eksplisit serta arti singkat `'static`.",
  ],
  sections: [
    {
      type: "concept",
      data: {
        id: "m7-l1-c1",
        badge: "Pengujian Otomatis",
        title: "Unit Test Bawaan Rust & Perintah `cargo test`",
        summary:
          "Saat proyek mulai membesar, mengecek fitur satu per satu secara manual itu melelahkan dan rawan terlewat. Rust sudah menyertakan sistem pengujian (unit test) langsung di dalam bahasa dan Cargo, tanpa perlu memasang library tambahan.",
        analogy: {
          title: "Analogi: Daftar Cek Sebelum Pesawat Lepas Landas",
          body: "Bayangkan pilot yang memeriksa semua instrumen sebelum terbang lewat daftar cek rutin. Unit test adalah daftar cek otomatis untuk kodemu: setiap kali kamu mengubah satu fungsi, cukup jalankan `cargo test`, dan Rust langsung memeriksa puluhan skenario dalam hitungan detik.",
        },
        keyPoints: [
          {
            label: "`#[cfg(test)] mod tests`",
            text: "Wadah khusus di bagian bawah file yang hanya ikut dikompilasi saat kamu menjalankan `cargo test`. Kode test tidak akan membebani ukuran program final (`cargo build --release`).",
          },
          {
            label: "`#[test]`",
            text: "Penanda di atas sebuah fungsi biasa agar Cargo mengenalinya sebagai skenario uji yang harus dijalankan.",
          },
          {
            label: "`assert_eq!(kiri, kanan)` & `assert!(kondisi)`",
            text: "Macro pengecek hasil. Jika nilai tidak cocok atau kondisi bernilai `false`, test langsung gagal dan menampilkan nilai asli vs harapan.",
          },
          {
            label: "`#[should_panic]`",
            text: "Dipasang di bawah `#[test]` saat kamu memang ingin memastikan fungsi akan berhenti (`panic`) ketika diberi input yang melanggar aturan.",
          },
        ],
        glossary: [
          {
            term: "unit test",
            meaning:
              "Tes kecil dan cepat yang menguji satu fungsi atau bagian logika secara terpisah.",
          },
          {
            term: "assertion",
            meaning:
              "Pernyataan pengecekan (seperti `assert_eq!`) yang memastikan hasil kode sesuai ekspektasi.",
          },
          {
            term: "cargo test",
            meaning:
              "Perintah Cargo untuk mengompilasi dan menjalankan seluruh fungsi bertanda `#[test]` di proyek.",
          },
        ],
        callout: {
          tone: "tip",
          title: "Gunakan `use super::*;` di dalam `mod tests`",
          body: "Karena `mod tests` adalah modul anak di file yang sama, baris `use super::*;` di awal blok `tests` membuat semua fungsi di luar modul tersebut langsung bisa dipanggil dan diuji.",
        },
      },
    },
    {
      type: "concept",
      data: {
        id: "m7-l1-c2",
        badge: "Umur Referensi",
        title: "Lifetime (`'a`): Mencegah Referensi Menunjuk Ruang Kosong",
        summary:
          "Di Modul 1 dan 2 kamu belajar bahwa referensi (`&T`) meminjam data tanpa mengambil kepemilikannya. Pertanyaannya: bagaimana kalau pemilik aslinya sudah selesai dan dihapus dari memori, sementara referensinya masih dipegang? Situasi berbahaya itu disebut dangling reference, dan Lifetime (`'a`) adalah cara Rust mencegahnya sejak compile.",
        analogy: {
          title: "Analogi: Kartu Peminjaman Buku Perpustakaan",
          body: "Bayangkan kamu meminjam catatan dari dua teman (A dan B) yang duduk di meja berbeda. Kartu peminjamanmu punya tanggal kedaluwarsa (`'a`). Kalau teman B harus pulang jam 3 sore sedangkan teman A pulang jam 5 sore, catatan hasil pinjamanmu hanya dijamin aman dipakai paling lambat sampai jam 3 sore, yaitu batas umur yang paling pendek di antara keduanya.",
        },
        keyPoints: [
          {
            label: "Lifetime tidak mengubah umur data",
            text: "Menulis `'a` bukan berarti memperpanjang umur variabel. Ia hanya memberi label kepada compiler untuk menjelaskan hubungan umur antara input referensi dan output referensi.",
          },
          {
            label: "Lifetime Elision (Tebakan Otomatis)",
            text: "Untuk kasus sederhana (misalnya fungsi hanya punya 1 parameter referensi seperti `fn huruf_awal(teks: &str) -> &str`), compiler Rust otomatis menebak lifetime-nya sehingga kamu tidak perlu menulis `'a`.",
          },
          {
            label: "Kapan wajib menulis `'a`?",
            text: "Saat fungsi menerima 2 atau lebih referensi lalu mengembalikan referensi (misal `fn pilih_terpanjang<'a>(a: &'a str, b: &'a str) -> &'a str`), compiler butuh tahu referensi hasil terkait dengan input yang mana.",
          },
          {
            label: "Arti singkat `'static`",
            text: "Lifetime spesial yang berarti data hidup selama seluruh program berjalan. Contoh paling umum adalah teks literal seperti `let salam: &'static str = \"Halo!\";`.",
          },
        ],
        glossary: [
          {
            term: "dangling reference",
            meaning:
              "Referensi yang menunjuk ke alamat memori yang datanya sudah dibersihkan; sumber crash klasik di bahasa lain.",
          },
          {
            term: "lifetime ('a)",
            meaning:
              "Label cakupan (scope) yang dipakai compiler Rust untuk memastikan referensi selalu valid selama dipakai.",
          },
          {
            term: "lifetime elision",
            meaning:
              "Aturan pintasan compiler Rust agar kamu tidak perlu menulis `'a` pada fungsi yang polanya sudah jelas.",
          },
        ],
        callout: {
          tone: "note",
          title: "Jangan takut dengan tanda petik `'a`",
          body: "Huruf `'a` hanyalah konvensi nama (seperti `i` pada perulangan). Kamu boleh membacanya sebagai \"selama cakupan a masih hidup\". Yang terpenting: saat dua input sama-sama memakai `'a`, hasilnya dijamin valid selama irisan umur terpendek dari keduanya.",
        },
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m7-l1-w1",
        title: "Walkthrough: Lifetime `'a` pada Dua String Berbeda Cakupan",
        subtitle:
          "Lihat bagaimana fungsi `pilih_terpanjang<'a>` meminjam dua teks dari cakupan luar dan dalam, serta memastikan hasil referensi dipakai sebelum data terdalam dihapus.",
        filename: "src/main.rs",
        code: `fn pilih_terpanjang<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() {
        a
    } else {
        b
    }
}

fn main() {
    let kalimat_luar = String::from("Belajar Rust itu seru");

    {
        let kalimat_dalam = String::from("Halo!");
        let hasil = pilih_terpanjang(
            kalimat_luar.as_str(),
            kalimat_dalam.as_str(),
        );
        println!("Terpanjang: {}", hasil);
    }

    println!("Kalimat luar masih hidup: {}", kalimat_luar);
}`,
        steps: [
          {
            title: "Mendefinisikan kontrak Lifetime `'a`",
            description:
              "Tanda `<'a>` memberi tahu compiler: hasil `&str` yang dikembalikan akan hidup selama kedua input `a` dan `b` sama-sama masih hidup (mengikuti umur yang paling pendek).",
            highlightLines: [1, 2, 3, 4, 5, 6, 7],
            lineStatus: "normal",
            variables: [
              {
                name: "pilih_terpanjang",
                typeLabel: "fn<'a>",
                value: "(&'a str, &'a str) -> &'a str",
                location: "stack",
                status: "active",
                note: "Output terikat pada irisan umur `a` dan `b`",
              },
            ],
          },
          {
            title: "Membuat `String` di cakupan luar",
            description:
              "`kalimat_luar` dibuat di blok `main()`, sehingga ia akan hidup sampai baris terakhir `main()`.",
            highlightLines: [10],
            lineStatus: "normal",
            variables: [
              {
                name: "kalimat_luar",
                typeLabel: "String",
                value: "h1",
                location: "heap",
                status: "active",
                heapId: "h1",
                heapValue: '"Belajar Rust itu seru"',
                note: "Hidup sepanjang fungsi `main()`",
              },
            ],
          },
          {
            title: "Masuk blok dalam & membuat `String` kedua",
            description:
              "`kalimat_dalam` dibuat di dalam blok kurung kurawal `{ ... }`, jadi umurnya jauh lebih pendek dan ia akan dihapus tepat di baris 19.",
            highlightLines: [12, 13],
            lineStatus: "normal",
            variables: [
              {
                name: "kalimat_luar",
                typeLabel: "String",
                value: "h1",
                location: "heap",
                status: "active",
                heapId: "h1",
                heapValue: '"Belajar Rust itu seru"',
              },
              {
                name: "kalimat_dalam",
                typeLabel: "String",
                value: "h2",
                location: "heap",
                status: "active",
                heapId: "h2",
                heapValue: '"Halo!"',
                note: "Hidup hanya di dalam blok `{ ... }`",
              },
            ],
          },
          {
            title: "Meminjam keduanya & memakai hasil di dalam blok aman",
            description:
              "`hasil` meminjam dari `kalimat_luar`, tetapi menurut kontrak `'a`, compiler membatasi umur `hasil` maksimal sampai akhir blok dalam (mengikuti `kalimat_dalam`). Karena `println!` dipanggil di baris 18 (masih di dalam blok), kode lolos aman!",
            highlightLines: [14, 15, 16, 17, 18],
            lineStatus: "success",
            variables: [
              {
                name: "kalimat_luar",
                typeLabel: "String",
                value: "h1",
                location: "heap",
                status: "borrowed",
                heapId: "h1",
                heapValue: '"Belajar Rust itu seru"',
              },
              {
                name: "kalimat_dalam",
                typeLabel: "String",
                value: "h2",
                location: "heap",
                status: "borrowed",
                heapId: "h2",
                heapValue: '"Halo!"',
              },
              {
                name: "hasil",
                typeLabel: "&str",
                value: "-> h1",
                location: "ref",
                status: "active",
                note: "Valid sampai baris 19 (akhir cakupan `'a`)",
              },
            ],
            consoleOutput: ["Terpanjang: Belajar Rust itu seru"],
          },
          {
            title: "Blok dalam selesai, `kalimat_dalam` & `hasil` dibersihkan",
            description:
              "Begitu keluar dari baris 19, `kalimat_dalam` dan `hasil` sudah selesai dipakai. `kalimat_luar` tetap aman digunakan di baris 21. Seandainya `hasil` tadi dicoba dicetak di baris 21, compiler langsung menolaknya demi mencegah dangling reference.",
            highlightLines: [19, 21],
            lineStatus: "success",
            variables: [
              {
                name: "kalimat_luar",
                typeLabel: "String",
                value: "h1",
                location: "heap",
                status: "active",
                heapId: "h1",
                heapValue: '"Belajar Rust itu seru"',
                note: "Masih valid di cakupan luar",
              },
              {
                name: "kalimat_dalam",
                typeLabel: "String",
                value: "dropped",
                location: "heap",
                status: "dropped",
                note: "Sudah dihapus saat keluar blok",
              },
            ],
            consoleOutput: [
              "Terpanjang: Belajar Rust itu seru",
              "Kalimat luar masih hidup: Belajar Rust itu seru",
            ],
          },
        ],
      },
    },
    {
      type: "playground",
      data: {
        id: "m7-l1-p1",
        title: "Eksperimen: Jalankan Unit Test & Uji Lifetime di Rust Playground",
        description:
          "Buka kode ini di Rust Playground, lalu klik panah di sebelah tombol Run dan pilih \"Test\" (setara dengan `cargo test`) untuk melihat 3 unit test lulus sekaligus. Coba ubah angka ekspektasi di salah satu `assert_eq!` agar melihat tampilan pesan gagal test.",
        code: `fn pilih_terpanjang<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() {
        a
    } else {
        b
    }
}

fn hitung_diskon(harga: u32, persen: u32) -> u32 {
    if persen > 100 {
        panic!("Persentase diskon tidak boleh lebih dari 100");
    }
    harga - (harga * persen) / 100
}

fn main() {
    let pemenang = pilih_terpanjang("Rust", "Axum 0.8");
    println!("Teks terpanjang: {}", pemenang);
    println!("Harga akhir: Rp{}", hitung_diskon(50_000, 20));
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn uji_pilih_terpanjang() {
        let hasil = pilih_terpanjang("pendek", "lebih panjang");
        assert_eq!(hasil, "lebih panjang");
    }

    #[test]
    fn uji_diskon_normal() {
        let akhir = hitung_diskon(100_000, 25);
        assert_eq!(akhir, 75_000);
        assert!(akhir < 100_000);
    }

    #[test]
    #[should_panic(expected = "tidak boleh lebih dari 100")]
    fn uji_diskon_tidak_valid_harus_panic() {
        hitung_diskon(50_000, 150);
    }
}`,
      },
    },
    {
      type: "quiz",
      data: {
        id: "m7-l1-q1",
        kind: "find-error",
        title: "Mini-Kuis: Temukan Penyebab Dangling Reference",
        prompt:
          "Kode di bawah ditolak oleh compiler Rust saat mencoba mengembalikan referensi `&str` dari sebuah fungsi. Mengapa kode ini gagal dikompilasi?",
        codeSnippet: `fn buat_salam() -> &str {
    let teks = String::from("Halo dari Rust");
    &teks
}`,
        showLineNumbers: true,
        options: [
          {
            id: "a",
            label:
              "Variabel `teks` dihapus saat fungsi berakhir, sehingga `&teks` menjadi dangling reference; solusinya kembalikan `String` (milik penuh), bukan `&str`",
          },
          {
            id: "b",
            label:
              "Fungsi tidak memiliki parameter input sehingga tidak boleh mengembalikan teks",
          },
          {
            id: "c",
            label: "`String::from` tidak bisa dipinjam memakai tanda `&`",
          },
          {
            id: "d",
            label:
              "Cukup menambahkan `#[test]` di atas fungsi agar compiler mengizinkannya",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Tepat! Variabel `teks` hidup hanya di dalam fungsi `buat_salam()`. Mengembalikan `&teks` berarti mengembalikan referensi ke data yang langsung lenyap. Solusinya adalah mengembalikan `String` langsung agar ownership berpindah ke pemanggil.",
      },
    },
    {
      type: "quiz",
      data: {
        id: "m7-l1-q2",
        kind: "concept-check",
        title: "Mini-Kuis: Peran `#[cfg(test)]` pada Modul Pengujian",
        prompt:
          "Mengapa blok `mod tests` di Rust hampir selalu diberi atribut `#[cfg(test)]` di atasnya?",
        options: [
          {
            id: "a",
            label:
              "Agar kode pengujian hanya dikompilasi saat menjalankan `cargo test`, bukan saat membuat program final (`cargo build`)",
          },
          {
            id: "b",
            label: "Agar semua fungsi di dalamnya otomatis berjalan secara paralel di internet",
          },
          {
            id: "c",
            label:
              "Karena tanpa `#[cfg(test)]`, macro `assert_eq!` tidak bisa membandingkan angka",
          },
          {
            id: "d",
            label: "Untuk mematikan pemeriksaan Lifetime dan Ownership di seluruh proyek",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Benar! `#[cfg(test)]` adalah instruksi kompilasi bersyarat: Cargo hanya menyertakan modul tersebut ketika kamu menjalankan `cargo test`, sehingga binary produksi tetap bersih dan ramping.",
      },
    },
  ],
};
