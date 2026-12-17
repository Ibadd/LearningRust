import type { LessonData } from "@/types/course";

export const enumOptionMatchLesson: LessonData = {
  slug: "enum-option-dan-match",
  moduleId: "modul-3",
  moduleNumber: 3,
  order: 2,
  title: "Enum, Option<T> & Pattern Matching",
  shortTitle: "Enum, Option & Match",
  subtitle:
    "Kenapa Rust tidak punya nilai `null`, bagaimana `Option<T>` menyelamatkanmu dari crash, dan cara kerja `match` serta `if let`.",
  estimatedMinutes: 11,
  objectives: [
    "Membuat `enum` yang tiap variannya dapat membawa data berbeda.",
    "Menggunakan `Option<T>` (`Some` dan `None`) sebagai pengganti `null` yang aman.",
    "Memilih kapan memakai `match` (menyeluruh) dan kapan memakai `if let` (ringkas untuk 1 pola).",
  ],
  sections: [
    {
      type: "concept",
      data: {
        id: "m3-l2-c1",
        badge: "Bebas Null",
        title: "`Enum` Rust & Kenapa Rust Menghapus `null`",
        summary:
          "Di banyak bahasa pemrograman, error paling klasik adalah mencoba memakai data yang ternyata `null` (kosong). Rust menghapus `null` sama sekali dan menggantinya dengan `enum` bawaan bernama `Option<T>` yang hanya punya dua kemungkinan: `Some(nilai)` atau `None`.",
        analogy: {
          title: "Analogi: Kotak Kado Bersegel",
          body: "Nilai `Option<u32>` bukan langsung angka, melainkan kotak bersegel yang mungkin berisi angka (`Some(50)`) atau kosong (`None`). Compiler Rust melarangmu langsung menjumlahkan kotak dengan angka sebelum kamu membuka segelnya dan memutuskan apa yang harus dilakukan jika kotaknya kosong.",
        },
        keyPoints: [
          {
            label: "`Enum` Pembawa Data",
            text: "Setiap varian `enum` di Rust boleh membawa tipe data berbeda, misalnya `Status::Dikirim(String)` untuk menyimpan nomor resi sementara `Status::Menunggu` tidak membawa data apa pun.",
          },
          {
            label: "`Option<T>`",
            text: "Sudah otomatis tersedia di setiap file Rust tanpa perlu import. Selalu jelas di tipe datanya kapan suatu nilai boleh kosong.",
          },
        ],
        glossary: [
          {
            term: "enum",
            meaning:
              "Tipe data yang nilainya harus merupakan salah satu dari beberapa varian yang telah ditentukan.",
          },
          {
            term: "Option<T>",
            meaning:
              "Enum standar Rust dengan varian `Some(T)` (ada nilai) dan `None` (tidak ada nilai).",
          },
          {
            term: "exhaustive",
            meaning:
              "Aturan compiler bahwa blok `match` wajib menangani semua kemungkinan varian tanpa ada yang terlewat.",
          },
        ],
      },
    },
    {
      type: "concept",
      data: {
        id: "m3-l2-c2",
        badge: "Kontrol Alur",
        title: "`match` (Menyeluruh) vs `if let` (Ringkas)",
        summary:
          "Setelah punya `enum` atau `Option<T>`, kita membukanya lewat pattern matching. Rust memberi dua alat utama yang saling melengkapi.",
        keyPoints: [
          {
            label: "`match`",
            text: "Wajib mencakup seluruh varian. Sangat kuat karena jika kelak kamu menambah 1 varian baru di `enum`, compiler otomatis menunjukkan semua titik `match` yang perlu diperbarui.",
          },
          {
            label: "`if let`",
            text: "Versi ringkas saat kamu hanya peduli pada satu pola saja (misalnya hanya bertindak jika `Some(nilai)` dan mengabaikan `None`).",
          },
          {
            label: "Hindari `.unwrap()` sembarangan",
            text: "Memanggil `.unwrap()` pada `None` akan langsung membuat program crash (panic). Untuk nilai cadangan aman, pakai `.unwrap_or(default)` atau `match`.",
          },
        ],
        callout: {
          tone: "warning",
          title: "Pola `_` (wildcard) di `match`",
          body: "Kamu bisa memakai `_ => ...` di baris terakhir `match` untuk menangkap sisa varian lain. Gunakan hanya jika memang sengaja mengabaikan varian baru di masa depan.",
        },
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m3-l2-w1",
        title: "Walkthrough: Membuka Status Pesanan & Diskon Opsional",
        subtitle:
          "Lihat bagaimana `match` membongkar isi varian `enum` dan `if let` mengecek `Option<u32>` tanpa risiko `null`.",
        filename: "src/main.rs",
        code: `enum StatusPesanan {
    Menunggu,
    Dikirim(String),
    Selesai,
}

fn tampilkan_status(status: &StatusPesanan) {
    match status {
        StatusPesanan::Menunggu => println!("Pesanan sedang disiapkan."),
        StatusPesanan::Dikirim(resi) => println!("Dikirim! Resi: {}", resi),
        StatusPesanan::Selesai => println!("Pesanan sudah diterima."),
    }
}

fn main() {
    let status = StatusPesanan::Dikirim(String::from("JNE-8821"));
    tampilkan_status(&status);

    let voucher: Option<u32> = Some(15_000);
    if let Some(potongan) = voucher {
        println!("Voucher aktif: Rp{}", potongan);
    }
}`,
        playgroundCode: `enum StatusPesanan {
    Menunggu,
    Dikirim(String),
    Selesai,
}

fn tampilkan_status(status: &StatusPesanan) {
    match status {
        StatusPesanan::Menunggu => println!("Pesanan sedang disiapkan."),
        StatusPesanan::Dikirim(resi) => println!("Dikirim! Resi: {}", resi),
        StatusPesanan::Selesai => println!("Pesanan sudah diterima."),
    }
}

fn main() {
    let status = StatusPesanan::Dikirim(String::from("JNE-8821"));
    tampilkan_status(&status);

    let voucher: Option<u32> = Some(15_000);
    if let Some(potongan) = voucher {
        println!("Voucher aktif: Rp{}", potongan);
    }
}`,
        steps: [
          {
            title: "Membuat nilai `enum` dengan data",
            description:
              "Variabel `status` memilih varian `Dikirim` yang sekaligus menyimpan `String` nomor resi di Heap.",
            highlightLines: [16],
            lineStatus: "normal",
            variables: [
              {
                name: "status",
                typeLabel: "StatusPesanan",
                value: "Dikirim(h1)",
                location: "heap",
                status: "active",
                heapId: "h1",
                heapValue: "\"JNE-8821\"",
                note: "Varian `enum` membawa data `String`",
              },
            ],
          },
          {
            title: "`match` mencocokkan varian dan membongkar isinya",
            description:
              "Karena `status` cocok dengan `Dikirim(resi)`, variabel `resi` langsung meminjam teks `\"JNE-8821\"` untuk dicetak.",
            highlightLines: [8, 10, 17],
            lineStatus: "success",
            variables: [
              {
                name: "status",
                typeLabel: "StatusPesanan",
                value: "Dikirim(h1)",
                location: "heap",
                status: "borrowed",
                heapId: "h1",
                heapValue: "\"JNE-8821\"",
              },
              {
                name: "resi",
                typeLabel: "&String",
                value: "-> h1",
                location: "ref",
                status: "borrowed",
                note: "Diekstrak otomatis oleh cabang `match`",
              },
            ],
            consoleOutput: ["Dikirim! Resi: JNE-8821"],
          },
          {
            title: "`if let` membuka `Option<u32>` dengan ringkas",
            description:
              "`voucher` berisi `Some(15_000)`, sehingga pola `Some(potongan)` cocok dan blok `if let` dijalankan. Jika `voucher` bernilai `None`, blok dilewati dengan aman.",
            highlightLines: [19, 20, 21],
            lineStatus: "success",
            variables: [
              {
                name: "voucher",
                typeLabel: "Option<u32>",
                value: "Some(15_000)",
                location: "stack",
                status: "active",
              },
              {
                name: "potongan",
                typeLabel: "u32",
                value: "15_000",
                location: "stack",
                status: "active",
                note: "Hanya hidup di dalam blok `if let`",
              },
            ],
            consoleOutput: [
              "Dikirim! Resi: JNE-8821",
              "Voucher aktif: Rp15000",
            ],
          },
        ],
      },
    },
    {
      type: "playground",
      data: {
        id: "m3-l2-p1",
        title: "Eksperimen: Uji Ketelitian Compiler pada `match`",
        description:
          "Tambahkan varian `Dibatalkan(String)` ke dalam `enum StatusPesanan` lalu tekan Run sebelum memperbarui `match`. Lihat pesan compiler Rust yang langsung membimbingmu.",
        code: `enum StatusPesanan {
    Menunggu,
    Dikirim(String),
    Selesai,
}

fn main() {
    let status = StatusPesanan::Dikirim(String::from("ANTAR-01"));
    match status {
        StatusPesanan::Menunggu => println!("Menunggu konfirmasi"),
        StatusPesanan::Dikirim(resi) => println!("Dalam perjalanan: {}", resi),
        StatusPesanan::Selesai => println!("Selesai!"),
    }

    let nilai_bonus: Option<i32> = None;
    let dipakai = nilai_bonus.unwrap_or(0);
    println!("Bonus dipakai: {}", dipakai);
}`,
      },
    },
    {
      type: "quiz",
      data: {
        id: "m3-l2-q1",
        kind: "find-error",
        title: "Mini-Kuis: Jebakan `match` yang Tidak Lengkap",
        prompt: "Kenapa kode berikut ditolak oleh compiler Rust?",
        codeSnippet: `enum Lampu {
    Merah,
    Kuning,
    Hijau,
}

fn aksi(lampu: Lampu) {
    match lampu {
        Lampu::Merah => println!("Berhenti"),
        Lampu::Hijau => println!("Jalan"),
    }
}`,
        showLineNumbers: true,
        options: [
          {
            id: "a",
            label:
              "Varian `Lampu::Kuning` belum ditangani di dalam `match` (non-exhaustive)",
          },
          {
            id: "b",
            label: "Enum `Lampu` harus memiliki angka di setiap variannya",
          },
          {
            id: "c",
            label: "Fungsi `aksi` wajib mengembalikan nilai `String`",
          },
          {
            id: "d",
            label:
              "Baris 9 seharusnya memakai titik koma (`;`) bukan koma (`,`)",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Benar! `match` di Rust bersifat exhaustive: seluruh varian `enum` wajib ditangani (atau ditutup dengan `_ => ...` jika sengaja diabaikan).",
      },
    },
    {
      type: "quiz",
      data: {
        id: "m3-l2-q2",
        kind: "guess-output",
        title: "Mini-Kuis: Tebak Hasil `Option` & `if let`",
        prompt: "Apa output dari program berikut?",
        codeSnippet: `fn main() {
    let diskon: Option<u32> = None;
    let final_diskon = diskon.unwrap_or(5);

    if let Some(d) = diskon {
        println!("Ada diskon: {}", d);
    } else {
        println!("Pakai default: {}", final_diskon);
    }
}`,
        showLineNumbers: true,
        options: [
          {
            id: "a",
            label: "`Pakai default: 5`",
          },
          {
            id: "b",
            label: "`Ada diskon: 5`",
          },
          {
            id: "c",
            label: "Program panic karena `diskon` bernilai `None`",
          },
          {
            id: "d",
            label: "Tidak mencetak apa-apa",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Tepat! `unwrap_or(5)` mengembalikan `5` dengan aman saat `diskon` adalah `None`, dan karena `diskon` tetap `None`, blok `else` yang dijalankan.",
      },
    },
  ],
};
