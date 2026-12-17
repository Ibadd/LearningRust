import type { LessonData } from "@/types/course";

export const collectionsIteratorLesson: LessonData = {
  slug: "vector-hashmap-dan-iterator",
  moduleId: "modul-4",
  moduleNumber: 4,
  order: 2,
  title: "Vec<T>, HashMap & Iterator Dasar",
  shortTitle: "Vec, HashMap & Iterator",
  subtitle:
    "Kelola daftar dinamis dengan `Vec`, simpan pasangan kunci-nilai dengan `HashMap`, dan olah data secara ringkas memakai iterator.",
  estimatedMinutes: 11,
  objectives: [
    "Membuat dan membaca `Vec<T>` dengan aman memakai `.get()` agar bebas index-out-of-bounds.",
    "Menggunakan `HashMap` beserta pola idiomatik `.entry(k).or_insert(default)`.",
    "Merangkai iterator dasar (`.iter()`, `.filter()`, `.map()`, `.sum()` / `.collect()`) untuk mengolah koleksi.",
  ],
  sections: [
    {
      type: "concept",
      data: {
        id: "m4-l2-c1",
        badge: "Koleksi Dinamis",
        title: "`Vec<T>` dan `HashMap<K, V>`: Dua Koleksi Andalan Harian",
        summary:
          "Array di Rust ukurannya tetap sejak compile. Untuk data yang jumlahnya berubah-ubah saat program berjalan, Rust menyediakan koleksi di Heap—dua yang paling sering kamu pakai adalah `Vec<T>` dan `HashMap<K, V>`.",
        analogy: {
          title: "Analogi: Rak Bernomor vs Loker Berlabel",
          body: "`Vec<T>` seperti rak buku yang bisa terus memanjang ke kanan dan diakses lewat nomor urut (`0`, `1`, `2`). `HashMap<K, V>` seperti lemari loker yang diakses lewat label nama (misalnya `\"Alice\" -> 95`).",
        },
        keyPoints: [
          {
            label: "`Vec<T>`",
            text: "Dibuat cepat dengan macro `vec![10, 20, 30]` atau `Vec::new()`. Akses `v.get(5)` mengembalikan `Option<&T>` (aman), sedangkan `v[5]` langsung panic jika indeks kelewat batas.",
          },
          {
            label: "`HashMap<K, V>`",
            text: "Perlu di-import lewat `use std::collections::HashMap;`. Pola `.entry(kunci).or_insert(0)` mengecek apakah kunci sudah ada; kalau belum, langsung isi `0` lalu kembalikan referensi mutable (`&mut`) ke nilainya.",
          },
        ],
        glossary: [
          {
            term: "Vec<T>",
            meaning:
              "Daftar dinamis di Heap yang menyimpan banyak nilai bertipe sama secara berurutan.",
          },
          {
            term: "HashMap<K, V>",
            meaning:
              "Koleksi pasangan kunci-nilai (key-value) untuk pencarian cepat berdasarkan kunci.",
          },
          {
            term: "iterator",
            meaning:
              "Pola pengolahan elemen satu per satu secara lazy (hanya dieksekusi saat dikonsumsi seperti oleh `.sum()` atau `.collect()`).",
          },
        ],
      },
    },
    {
      type: "concept",
      data: {
        id: "m4-l2-c2",
        badge: "Gaya Idiomatik",
        title: "Iterator: Bersih Dibaca, Nol Biaya Tambahan",
        summary:
          "Daripada menulis banyak variabel penampung sementara di dalam loop `for`, kode Rust modern sering merangkai iterator: `.iter()` -> `.filter(...)` -> `.map(...)` -> `.collect()` atau `.sum()`.",
        keyPoints: [
          {
            label: "Lazy (Malas)",
            text: "Menulis `.iter().filter(...)` belum menjalankan apa pun sampai ada konsumen akhir seperti `.sum()`, `.count()`, atau `.collect()`.",
          },
          {
            label: "Zero-Cost Abstraction",
            text: "Compiler Rust mengoptimalkan rantai iterator menjadi kode mesin yang kecepatannya setara loop manual.",
          },
        ],
        callout: {
          tone: "tip",
          title: "Kapan pakai loop `for` vs iterator?",
          body: "Gunakan yang paling jelas terbaca. Untuk saring-ubah-jumlah (filter/map/sum), iterator jauh lebih ringkas; untuk alur bercabang rumit atau memakai operator `?`, loop `for` biasa sering lebih nyaman.",
        },
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m4-l2-w1",
        title: "Walkthrough: Rekap Skor dengan `Vec`, `HashMap` & Iterator",
        subtitle:
          "Lihat bagaimana `Vec`, pola `entry().or_insert()`, dan rantai iterator bekerja bersama.",
        filename: "src/main.rs",
        code: `use std::collections::HashMap;

fn main() {
    let catatan = vec![("Ayu", 40), ("Budi", 85), ("Ayu", 50)];
    let mut total_skor: HashMap<&str, i32> = HashMap::new();

    for (nama, poin) in &catatan {
        *total_skor.entry(*nama).or_insert(0) += *poin;
    }

    let jumlah_lulus: i32 = total_skor
        .values()
        .filter(|&&skor| skor >= 80)
        .sum();

    println!("Total skor peserta lulus: {}", jumlah_lulus);
}`,
        playgroundCode: `use std::collections::HashMap;

fn main() {
    let catatan = vec![("Ayu", 40), ("Budi", 85), ("Ayu", 50)];
    let mut total_skor: HashMap<&str, i32> = HashMap::new();

    for (nama, poin) in &catatan {
        *total_skor.entry(*nama).or_insert(0) += *poin;
    }

    let jumlah_lulus: i32 = total_skor
        .values()
        .filter(|&&skor| skor >= 80)
        .sum();

    println!("Total skor peserta lulus: {}", jumlah_lulus);
}`,
        steps: [
          {
            title: "Menyiapkan `Vec` `catatan` dan `HashMap` kosong",
            description:
              "`catatan` menyimpan 3 pasangan (nama, poin) di Heap, sedangkan `total_skor` siap menampung akumulasi skor per peserta.",
            highlightLines: [4, 5],
            lineStatus: "normal",
            variables: [
              {
                name: "catatan",
                typeLabel: "Vec<(&str, i32)>",
                value: "len=3",
                location: "heap",
                status: "active",
                heapId: "v1",
                heapValue: '[("Ayu", 40), ("Budi", 85), ("Ayu", 50)]',
              },
              {
                name: "total_skor",
                typeLabel: "HashMap<&str, i32>",
                value: "{}",
                location: "heap",
                status: "active",
                heapId: "m1",
                heapValue: "{}",
              },
            ],
          },
          {
            title: "Mengakumulasi skor dengan `entry().or_insert(0)`",
            description:
              "Saat `\"Ayu\"` muncul pertama kali, `or_insert(0)` membuat entri `0` lalu `+= 40`. Saat `\"Ayu\"` muncul lagi, entri lama diambil dan ditambah `50` sehingga totalnya `90`.",
            highlightLines: [7, 8],
            lineStatus: "normal",
            variables: [
              {
                name: "total_skor",
                typeLabel: "HashMap<&str, i32>",
                value: "2 kunci",
                location: "heap",
                status: "mutated",
                heapId: "m1",
                heapValue: '{"Ayu": 90, "Budi": 85}',
                note: "Ayu (`40+50=90`), Budi (`85`)",
              },
            ],
          },
          {
            title: "Menyaring & menjumlahkan memakai iterator",
            description:
              "`.values()` mengambil `90` dan `85`, `.filter()` meloloskan yang `>= 80` (keduanya lolos), lalu `.sum()` menjumlahkannya menjadi `175`.",
            highlightLines: [11, 12, 13, 14, 16],
            lineStatus: "success",
            variables: [
              {
                name: "jumlah_lulus",
                typeLabel: "i32",
                value: "175",
                location: "stack",
                status: "active",
                note: "`90 + 85 = 175`",
              },
            ],
            consoleOutput: ["Total skor peserta lulus: 175"],
          },
        ],
      },
    },
    {
      type: "playground",
      data: {
        id: "m4-l2-p1",
        title: "Eksperimen: Olah Data Belanja dengan `Vec` & Iterator",
        description:
          "Tambahkan item baru ke `vec!`, ubah batas filter harga, atau coba akses indeks di luar batas memakai `.get(10)` untuk melihat perbedaan aman dengan `Option`.",
        code: `use std::collections::HashMap;

fn main() {
    let mut harga = vec![15_000, 42_000, 8_000, 55_000];
    harga.push(25_000);

    // Akses aman dengan .get()
    println!("Item ke-10: {:?}", harga.get(10));

    // Saring harga >= 20_000 lalu jumlahkan
    let total_besar: i32 = harga.iter().filter(|&&h| h >= 20_000).sum();
    println!("Total item >= 20rb: Rp{}", total_besar);

    // Hitung frekuensi kata dengan HashMap
    let mut hitung = HashMap::new();
    for kata in "rust cepat rust aman".split_whitespace() {
        *hitung.entry(kata).or_insert(0) += 1;
    }
    println!("Frekuensi kata: {:?}", hitung);
}`,
      },
    },
    {
      type: "quiz",
      data: {
        id: "m4-l2-q1",
        kind: "concept-check",
        title: "Mini-Kuis: Akses Elemen `Vec` yang Aman",
        prompt:
          "Mengapa `angka.get(99)` lebih disarankan daripada `angka[99]` saat indeks berasal dari input yang belum pasti?",
        options: [
          {
            id: "a",
            label:
              "`angka.get(99)` mengembalikan `Option<&T>` (`None` jika lewat batas), sedangkan `angka[99]` langsung panic",
          },
          {
            id: "b",
            label:
              "`angka.get(99)` otomatis memperpanjang panjang `Vec` menjadi 100 elemen",
          },
          {
            id: "c",
            label: "`angka[99]` tidak bisa dipakai untuk tipe `Vec<i32>`",
          },
          {
            id: "d",
            label: "`angka.get(99)` menghapus elemen setelah dibaca",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Tepat! `.get()` mengembalikan `None` jika indeks di luar jangkauan, sehingga kamu bisa menanganinya tanpa membuat program crash.",
      },
    },
    {
      type: "quiz",
      data: {
        id: "m4-l2-q2",
        kind: "guess-output",
        title: "Mini-Kuis: Tebak Output `HashMap` `entry()`",
        prompt: "Berapa nilai skor akhir untuk kunci `\"Rina\"`?",
        codeSnippet: `use std::collections::HashMap;

fn main() {
    let mut skor = HashMap::new();
    skor.insert("Rina", 10);
    *skor.entry("Rina").or_insert(50) += 5;
    println!("{}", skor["Rina"]);
}`,
        showLineNumbers: true,
        options: [
          {
            id: "a",
            label: "`15`",
          },
          {
            id: "b",
            label: "`55`",
          },
          {
            id: "c",
            label: "`50`",
          },
          {
            id: "d",
            label: "`65`",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Benar! Karena kunci `\"Rina\"` sudah ada (`10`), `or_insert(50)` tidak menimpanya; ia mengembalikan referensi ke `10` lalu ditambah `5` menjadi `15`.",
      },
    },
  ],
};
