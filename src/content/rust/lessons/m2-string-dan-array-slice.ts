import type { LessonData } from "@/types/course";

export const stringArraySliceLesson: LessonData = {
  slug: "string-dan-array-slice",
  moduleId: "modul-2",
  moduleNumber: 2,
  order: 2,
  title: "String Slice (&str) & Array Slice (&[T])",
  shortTitle: "String & Array Slice",
  subtitle:
    "Ambil potongan teks atau daftar tanpa menyalin memori, pahami bedanya `&str` vs `String`, dan buat fungsi Rust yang jauh lebih fleksibel.",
  estimatedMinutes: 12,
  objectives: [
    "Memahami cara kerja String Slice (`&str`) dan bedanya dengan `String` pemilik data di Heap.",
    "Menggunakan sintaks rentang seperti `&s[0..4]`, `&s[..4]`, serta mewaspadai batas byte UTF-8.",
    "Memakai parameter `&str` yang fleksibel untuk fungsi dan menerapkan Array Slice (`&[i32]`).",
  ],
  sections: [
    {
      type: "concept",
      data: {
        id: "m2-l2-c1",
        badge: "Tanpa Menyalin Memori",
        title: "Apa Itu Slice? Jendela Pintar ke Sebagian Data (`&str` & `&[T]`)",
        summary:
          "Sering kali kita cuma butuh kata pertama dari sebuah kalimat panjang, atau 3 angka di tengah array. Daripada memotong lalu menyalin ulang datanya ke memori baru, Rust memberi kita Slice: referensi ringan yang hanya menunjuk sebagian rentang data asli di memori.",
        analogy: {
          title: "Analogi: Jendela Pembatas Halaman pada Buku",
          body: "Bayangkan sebuah buku tebal (`String` atau array `[i32; 5]`). Alih-alih memfotokopi bab 2 menjadi buku baru (`.clone()`), kamu cukup menaruh dua pembatas halaman (pointer awal + jumlah elemen/panjang). Itulah Slice: jendela baca ke sebagian isi data asli tanpa menyalin satu huruf pun!",
        },
        keyPoints: [
          {
            label: "`&str` vs `String` & Parameter Fungsi yang Fleksibel",
            text: "`String` adalah pemilik teks di Heap yang bisa tumbuh/berubah, sedangkan `&str` adalah pinjaman potongan teks (berisi pointer + panjang byte). Jika fungsi memakai parameter `teks: &str`, fungsi itu otomatis bisa menerima potongan slice (`&s[..4]`), referensi penuh (`&s`), maupun literal `\"Halo\"`!",
          },
          {
            label: "Sintaks Rentang Slice (`[awal..akhir]`)",
            text: "Gunakan `&s[0..4]` untuk mengambil indeks `0` hingga sebelum `4` (4 byte pertama). Jika mulai dari awal cukup `&s[..4]`, sampai akhir cukup `&s[5..]`, dan seluruh isi cukup `&s[..]`.",
          },
          {
            label: "Array Slice (`&[T]`)",
            text: "Konsep yang sama berlaku untuk array atau `Vec`. Potongan `&angka[1..4]` dari `[i32; 5]` bertipe `&[i32]` (hanya pointer + panjang elemen), bukan menyalin isi array.",
          },
        ],
        glossary: [
          {
            term: "Slice",
            meaning:
              "Referensi ke sebagian elemen berurutan milik koleksi (seperti `String` atau array) tanpa memiliki datanya.",
          },
          {
            term: "&str",
            meaning:
              "Tipe String Slice: jendela baca ke teks UTF-8 (juga dipakai untuk string literal seperti `\"Halo\"`).",
          },
          {
            term: "&[T]",
            meaning:
              "Tipe Array Slice untuk daftar elemen bertipe `T`, misalnya `&[i32]` untuk potongan daftar angka `i32`.",
          },
          {
            term: "Fat Pointer",
            meaning:
              "Istilah untuk slice di Stack yang menyimpan dua nilai sekaligus: alamat awal (`ptr`) dan panjang (`len`).",
          },
          {
            term: "Batas Byte UTF-8",
            meaning:
              "Indeks slice pada `&str` dihitung per byte. Karakter ASCII memakai 1 byte, sedangkan emoji seperti `🦀` memakai 4 byte.",
          },
        ],
        callout: {
          tone: "warning",
          title: "Hati-hati dengan Batas Byte UTF-8 saat Memotong `&str`",
          body: "Rentang `&s[0..4]` bekerja mulus pada huruf biasa (ASCII = 1 byte per huruf). Tapi kalau teks memuat karakter multibyte seperti emoji `\"🦀\"` (4 byte), memotong tepat di tengah karakter (misal `&s[0..2]`) akan membuat program `panic` saat dijalankan. Untuk teks bebas pengguna, gunakan `.chars()` atau metode pemisah seperti `.split_whitespace()`.",
        },
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m2-l2-w1",
        title: "Walkthrough A: String Slice (`&str`) — Pointer + Panjang ke Heap Asli",
        subtitle:
          "Lihat bagaimana `kata1` dan `kata2` menunjuk potongan berbeda di `Heap #1` tanpa alokasi baru, lalu dipakai fungsi berparameter `&str`.",
        filename: "src/main.rs",
        code: `fn cetak_label(teks: &str) {
    println!("[{}] ({} byte)", teks, teks.len());
}

fn main() {
    let kalimat = String::from("Halo Rust");
    let kata1: &str = &kalimat[..4];
    let kata2: &str = &kalimat[5..];

    cetak_label(kata1);
    cetak_label(&kalimat);
    cetak_label("Literal");
}`,
        playgroundCode: `fn cetak_label(teks: &str) {
    println!("[{}] ({} byte)", teks, teks.len());
}

fn main() {
    let kalimat = String::from("Halo Rust");
    let kata1: &str = &kalimat[..4];
    let kata2: &str = &kalimat[5..];

    cetak_label(kata1);
    cetak_label(&kalimat);
    cetak_label("Literal");
}`,
        steps: [
          {
            title: "Pemilik Heap: `kalimat` menyimpan teks utuh",
            description:
              "`kalimat` bertipe `String` di Stack yang menunjuk `Heap #1` berisi 9 byte: `\"Halo Rust\"`.",
            highlightLines: [6],
            lineStatus: "normal",
            variables: [
              {
                name: "kalimat",
                typeLabel: "String",
                value: "ptr -> Heap #1[0..9], len: 9",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Halo Rust\"",
                note: "Pemilik tunggal teks di Heap #1",
              },
            ],
          },
          {
            title: "Slice Awal: `kata1` menunjuk 4 byte pertama",
            description:
              "`&kalimat[..4]` (sama dengan `&kalimat[0..4]`) membuat `&str` di Stack yang hanya berisi pointer ke indeks `0` dan panjang `4` (`\"Halo\"`). Tidak ada Heap baru!",
            highlightLines: [7],
            lineStatus: "success",
            variables: [
              {
                name: "kalimat",
                typeLabel: "String",
                value: "ptr -> Heap #1[0..9], len: 9",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Halo Rust\"",
              },
              {
                name: "kata1",
                typeLabel: "&str",
                value: "ptr -> Heap #1[0], len: 4 (\"Halo\")",
                location: "ref",
                status: "borrowed",
                heapId: "Heap #1",
                heapValue: "\"Halo Rust\"",
                note: "Jendela baca ke byte 0..4",
              },
            ],
          },
          {
            title: "Slice Kedua: `kata2` menunjuk byte indeks 5 ke akhir",
            description:
              "`&kalimat[5..]` mengarahkan pointer ke offset byte ke-`5` dengan panjang `4` (`\"Rust\"`). `Heap #1` kini dipinjam dua slice secara aman sekaligus.",
            highlightLines: [8],
            lineStatus: "success",
            variables: [
              {
                name: "kalimat",
                typeLabel: "String",
                value: "ptr -> Heap #1[0..9], len: 9",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Halo Rust\"",
              },
              {
                name: "kata1",
                typeLabel: "&str",
                value: "ptr -> Heap #1[0], len: 4 (\"Halo\")",
                location: "ref",
                status: "borrowed",
                heapId: "Heap #1",
                heapValue: "\"Halo Rust\"",
              },
              {
                name: "kata2",
                typeLabel: "&str",
                value: "ptr -> Heap #1[5], len: 4 (\"Rust\")",
                location: "ref",
                status: "borrowed",
                heapId: "Heap #1",
                heapValue: "\"Halo Rust\"",
                note: "Jendela baca ke byte 5..9 tanpa salinan",
              },
            ],
          },
          {
            title: "Parameter `&str`: Menerima slice, `&String`, dan literal",
            description:
              "Karena `cetak_label` meminta `teks: &str`, fungsi ini langsung bekerja untuk `kata1` (`&str`), `&kalimat` (otomatis dikonversi dari `&String`), maupun `\"Literal\"`.",
            highlightLines: [1, 2, 10, 11, 12],
            lineStatus: "success",
            variables: [
              {
                name: "kalimat",
                typeLabel: "String",
                value: "ptr -> Heap #1[0..9], len: 9",
                location: "heap",
                status: "active",
                heapId: "Heap #1",
                heapValue: "\"Halo Rust\"",
              },
              {
                name: "teks",
                typeLabel: "&str (parameter)",
                value: "ptr + len (berubah tiap panggilan)",
                location: "ref",
                status: "borrowed",
                heapId: "Heap #1",
                heapValue: "\"Halo Rust\"",
                note: "Fleksibel untuk `&str`, `&String`, dan `&\"Literal\"`",
              },
            ],
            consoleOutput: [
              "[Halo] (4 byte)",
              "[Halo Rust] (9 byte)",
              "[Literal] (7 byte)",
            ],
          },
        ],
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m2-l2-w2",
        title: "Walkthrough B: Array Slice (`&[i32]`) Tanpa Menyalin Daftar",
        subtitle:
          "Lihat bagaimana potongan array `&nilai[1..4]` dan array penuh `&nilai` sama-sama bisa masuk ke satu fungsi `jumlahkan(potongan: &[i32])`.",
        filename: "src/main.rs",
        code: `fn jumlahkan(potongan: &[i32]) -> i32 {
    let mut total = 0;
    for &angka in potongan {
        total += angka;
    }
    total
}

fn main() {
    let nilai: [i32; 5] = [10, 20, 30, 40, 50];
    let tengah: &[i32] = &nilai[1..4];

    let hasil_tengah = jumlahkan(tengah);
    let hasil_semua = jumlahkan(&nilai);
    println!("Tengah: {:?} = {}", tengah, hasil_tengah);
    println!("Semua = {}", hasil_semua);
}`,
        playgroundCode: `fn jumlahkan(potongan: &[i32]) -> i32 {
    let mut total = 0;
    for &angka in potongan {
        total += angka;
    }
    total
}

fn main() {
    let nilai: [i32; 5] = [10, 20, 30, 40, 50];
    let tengah: &[i32] = &nilai[1..4];

    let hasil_tengah = jumlahkan(tengah);
    let hasil_semua = jumlahkan(&nilai);
    println!("Tengah: {:?} = {}", tengah, hasil_tengah);
    println!("Semua = {}", hasil_semua);
}`,
        steps: [
          {
            title: "Array Stack: `nilai` menyimpan 5 angka tetap",
            description:
              "Array `[i32; 5]` hidup di Stack dengan ukuran tetap 5 elemen: indeks `0` sampai `4`.",
            highlightLines: [10],
            lineStatus: "normal",
            variables: [
              {
                name: "nilai",
                typeLabel: "[i32; 5]",
                value: "[10, 20, 30, 40, 50]",
                location: "stack",
                status: "active",
                note: "Data asli tersimpan di Stack",
              },
            ],
          },
          {
            title: "Slice Array: `tengah` meminjam indeks 1..4",
            description:
              "`&nilai[1..4]` mengambil indeks `1`, `2`, dan `3` (`[20, 30, 40]`). Variabel `tengah` bertipe `&[i32]` hanya menyimpan pointer ke `nilai[1]` dan panjang `3`.",
            highlightLines: [11],
            lineStatus: "success",
            variables: [
              {
                name: "nilai",
                typeLabel: "[i32; 5]",
                value: "[10, 20, 30, 40, 50]",
                location: "stack",
                status: "active",
              },
              {
                name: "tengah",
                typeLabel: "&[i32]",
                value: "ptr -> nilai[1], len: 3 ([20, 30, 40])",
                location: "ref",
                status: "borrowed",
                note: "Pointer + panjang tanpa menyalin 3 elemen",
              },
            ],
          },
          {
            title: "Hitung Potongan: `jumlahkan(tengah)` menghasilkan `90`",
            description:
              "`jumlahkan` menerima slice `potongan: &[i32]`, menjumlahkan `20 + 30 + 40`, lalu mengembalikan `90` ke `hasil_tengah`.",
            highlightLines: [1, 2, 3, 4, 6, 13],
            lineStatus: "success",
            variables: [
              {
                name: "nilai",
                typeLabel: "[i32; 5]",
                value: "[10, 20, 30, 40, 50]",
                location: "stack",
                status: "active",
              },
              {
                name: "tengah",
                typeLabel: "&[i32]",
                value: "ptr -> nilai[1], len: 3 ([20, 30, 40])",
                location: "ref",
                status: "borrowed",
              },
              {
                name: "hasil_tengah",
                typeLabel: "i32",
                value: "90",
                location: "stack",
                status: "active",
                note: "20 + 30 + 40 = 90",
              },
            ],
          },
          {
            title: "Fleksibel Penuh: `&nilai` juga diterima sebagai `&[i32]`",
            description:
              "Fungsi `jumlahkan` yang sama bisa menerima `&nilai` (`&[i32; 5]`) untuk menghitung total seluruh array (`150`), lalu mencetak kedua hasil.",
            highlightLines: [14, 15, 16],
            lineStatus: "success",
            variables: [
              {
                name: "nilai",
                typeLabel: "[i32; 5]",
                value: "[10, 20, 30, 40, 50]",
                location: "stack",
                status: "active",
              },
              {
                name: "hasil_tengah",
                typeLabel: "i32",
                value: "90",
                location: "stack",
                status: "active",
              },
              {
                name: "hasil_semua",
                typeLabel: "i32",
                value: "150",
                location: "stack",
                status: "active",
                note: "10 + 20 + 30 + 40 + 50 = 150",
              },
            ],
            consoleOutput: ["Tengah: [20, 30, 40] = 90", "Semua = 150"],
          },
        ],
      },
    },
    {
      type: "playground",
      data: {
        id: "m2-l2-p1",
        title: "Eksperimen String Slice (`&str`) & Array Slice (`&[i32]`)",
        description:
          "Uji fungsi `kata_pertama` yang memakai `&str` dan fungsi `rata_rata` yang menerima `&[i32]`. Coba ubah rentang slice seperti `[..3]` atau `[2..]` untuk melihat hasilnya langsung!",
        code: `fn kata_pertama(s: &str) -> &str {
    let bytes = s.as_bytes();
    for (i, &b) in bytes.iter().enumerate() {
        if b == b' ' {
            return &s[..i];
        }
    }
    s
}

fn rata_rata(data: &[i32]) -> i32 {
    let mut total = 0;
    for &angka in data {
        total += angka;
    }
    total / data.len() as i32
}

fn main() {
    let judul = String::from("Belajar Rust Cepat");
    println!("Kata 1 (dari &String): {}", kata_pertama(&judul));
    println!("Kata 1 (dari literal): {}", kata_pertama("Halo Dunia"));

    let nilai = [70, 80, 90, 100];
    println!("Rata-rata 2 tengah: {}", rata_rata(&nilai[1..3]));
    println!("Rata-rata semua: {}", rata_rata(&nilai));
}`,
      },
    },
    {
      type: "quiz",
      data: {
        id: "m2-l2-q1",
        kind: "guess-output",
        title: "Mini-Kuis 1: Tebak Output String & Array Slice",
        prompt: "Apa output yang dicetak program berikut saat dijalankan?",
        codeSnippet: `fn main() {
    let bahasa = String::from("RustLang");
    let bagian = &bahasa[0..4];

    let angka = [5, 10, 15, 20];
    let potong = &angka[1..3];

    println!("{} | {:?}", bagian, potong);
}`,
        showLineNumbers: true,
        options: [
          {
            id: "a",
            label: "`RustL | [10, 15, 20]`",
          },
          {
            id: "b",
            label: "`Rust | [10, 15]`",
          },
          {
            id: "c",
            label: "`ustL | [5, 10, 15]`",
          },
          {
            id: "d",
            label: "Error kompilasi karena `bagian` meminjam `bahasa`",
          },
        ],
        correctOptionId: "b",
        explanation:
          "Benar! Rentang `a..b` bersifat eksklusif di batas akhir: `&bahasa[0..4]` mengambil indeks `0, 1, 2, 3` (`\"Rust\"`), dan `&angka[1..3]` mengambil indeks `1` dan `2` (`[10, 15]`).",
      },
    },
    {
      type: "quiz",
      data: {
        id: "m2-l2-q2",
        kind: "find-error",
        title: "Mini-Kuis 2: Slice Tetap Dihitung sebagai Pinjaman (`&`)",
        prompt:
          "Kenapa compiler menolak kode berikut saat dikompilasi, dan di baris mana konflik pinjamannya?",
        codeSnippet: `fn main() {
    let mut kalimat = String::from("Halo Rust");
    let kata = &kalimat[..4];
    kalimat.clear();
    println!("Kata: {}", kata);
}`,
        showLineNumbers: true,
        options: [
          {
            id: "a",
            label: "Baris 3: sintaks `&kalimat[..4]` harus ditulis `&kalimat[0..=4]`",
          },
          {
            id: "b",
            label: "Baris 4: `kalimat.clear()` butuh `&mut kalimat`, bentrok dengan slice `kata` (`&`) yang masih dipakai di baris 5 (`E0502`)",
          },
          {
            id: "c",
            label: "Baris 5: tipe `&str` tidak bisa dicetak oleh `println!`",
          },
          {
            id: "d",
            label: "Tidak ada error, program mencetak `Kata: ` kosong",
          },
        ],
        correctOptionId: "b",
        explanation:
          "Tepat! Slice `kata` adalah pinjaman baca (`&str`) ke `kalimat`. Saat `kalimat.clear()` meminta pinjaman `&mut` di baris 4 untuk mengosongkan isi `String`, padahal `kata` masih dipakai di baris 5, Borrow Checker mencegah bug pointer menggantung lewat error `E0502`!",
      },
    },
  ],
};
