import type { LessonData } from "@/types/course";

export const resultErrorHandlingLesson: LessonData = {
  slug: "result-dan-operator-tanya",
  moduleId: "modul-4",
  moduleNumber: 4,
  order: 1,
  title: "Result<T, E> & Operator ?",
  shortTitle: "Result & Operator ?",
  subtitle:
    "Tangani kegagalan secara elegan tanpa `try-catch` tersembunyi, lalu ringkas penerusan error dengan operator tanda tanya (`?`).",
  estimatedMinutes: 10,
  objectives: [
    "Membedakan kegagalan fatal (`panic!`) dengan kegagalan yang bisa ditangani (`Result<T, E>`).",
    "Memahami cara kerja operator `?` untuk meneruskan error secara bersih.",
    "Mengetahui kapan boleh memakai `expect`/`unwrap` dan kapan wajib menangani `Err`.",
  ],
  sections: [
    {
      type: "concept",
      data: {
        id: "m4-l1-c1",
        badge: "Penanganan Error",
        title: "Tanpa Exception Tersembunyi: `Result<T, E>`",
        summary:
          "Berbeda dari JavaScript atau Python yang melempar exception tiba-tiba, Rust membuat potensi kegagalan terlihat langsung pada tanda tangan fungsi lewat `enum` `Result<T, E>`. Isinya cuma dua: `Ok(hasil)` jika berhasil, atau `Err(alasan)` jika gagal.",
        analogy: {
          title: "Analogi: Resi Pengiriman Paket",
          body: "Jika alamat tidak ditemukan, kurir yang baik tidak meledakkan truknya (`panic!`), melainkan mengembalikan paket dengan stiker alasan gagal (`Err`). Penerima laporan lalu bisa memutuskan: kirim ulang, pakai alamat cadangan, atau beri tahu pelanggan.",
        },
        keyPoints: [
          {
            label: "`panic!(\"pesan\")`",
            text: "Menghentikan program seketika. Hanya cocok untuk bug logika yang tidak mungkin dipulihkan.",
          },
          {
            label: "`Result<T, E>`",
            text: "Dipakai untuk hal yang wajar gagal di dunia nyata: membaca file, mem-parse input user, atau memanggil jaringan.",
          },
          {
            label: "`.expect(\"pesan jelas\")`",
            text: "Mirip `.unwrap()`, tetapi menyertakan pesan alasan jika panic. Praktis saat belajar atau menulis tes, hindari untuk input user di aplikasi nyata.",
          },
        ],
        glossary: [
          {
            term: "Result<T, E>",
            meaning:
              "Enum standar Rust dengan varian `Ok(T)` untuk sukses dan `Err(E)` untuk kegagalan.",
          },
          {
            term: "panic!",
            meaning:
              "Macro yang langsung menghentikan eksekusi thread saat terjadi error tak terpulihkan.",
          },
          {
            term: "propagasi error",
            meaning:
              "Meneruskan `Err` ke fungsi pemanggil agar pemanggil yang menentukan cara menanganinya.",
          },
        ],
      },
    },
    {
      type: "concept",
      data: {
        id: "m4-l1-c2",
        badge: "Idiom Wajib",
        title: "Operator `?` : Jalan Pintas Meneruskan Error",
        summary:
          "Menulis `match` untuk setiap fungsi yang mengembalikan `Result` cepat membuat kode bertele-tele. Operator `?` di ujung ekspresi melakukan dua hal otomatis: jika `Ok(v)` ia langsung mengambil nilai `v`; jika `Err(e)` ia langsung melakukan `return Err(e)` dari fungsi saat ini.",
        keyPoints: [
          {
            label: "Syarat mutlak operator `?`",
            text: "Hanya boleh dipakai di dalam fungsi yang tipe kembaliannya kompatibel (`Result` atau `Option`).",
          },
          {
            label: "Kode tetap lurus dan mudah dibaca",
            text: "Alur sukses dibaca dari atas ke bawah tanpa blok `if`/`match` bersarang dalam.",
          },
        ],
        callout: {
          tone: "note",
          title: "Boleh pakai `?` di `fn main()`?",
          body: "Boleh, asalkan kamu mengubah tanda tangannya menjadi `fn main() -> Result<(), Box<dyn std::error::Error>>` dan menutupnya dengan `Ok(())`.",
        },
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m4-l1-w1",
        title: "Walkthrough: Alur Validasi Input dengan `Result` & `?`",
        subtitle:
          "Ikuti jalur sukses (`Ok`) dan jalur gagal dini saat operator `?` bertemu `Err`.",
        filename: "src/main.rs",
        code: `fn parse_umur(teks: &str) -> Result<u8, String> {
    let angka: u8 = teks
        .trim()
        .parse()
        .map_err(|_| String::from("Bukan angka bulat 0-255"))?;

    if angka < 13 {
        return Err(String::from("Umur minimal 13 tahun"));
    }

    Ok(angka)
}

fn main() {
    match parse_umur(" 21 ") {
        Ok(u) => println!("Lolos verifikasi: {} tahun", u),
        Err(e) => println!("Gagal: {}", e),
    }

    match parse_umur("abc") {
        Ok(u) => println!("Lolos verifikasi: {} tahun", u),
        Err(e) => println!("Gagal: {}", e),
    }
}`,
        playgroundCode: `fn parse_umur(teks: &str) -> Result<u8, String> {
    let angka: u8 = teks
        .trim()
        .parse()
        .map_err(|_| String::from("Bukan angka bulat 0-255"))?;

    if angka < 13 {
        return Err(String::from("Umur minimal 13 tahun"));
    }

    Ok(angka)
}

fn main() {
    match parse_umur(" 21 ") {
        Ok(u) => println!("Lolos verifikasi: {} tahun", u),
        Err(e) => println!("Gagal: {}", e),
    }

    match parse_umur("abc") {
        Ok(u) => println!("Lolos verifikasi: {} tahun", u),
        Err(e) => println!("Gagal: {}", e),
    }
}`,
        steps: [
          {
            title: "Panggilan pertama: `\" 21 \"` lolos `parse` dan `?`",
            description:
              "`trim()` menghapus spasi, `parse()` berhasil menghasilkan `Ok(21)`, dan operator `?` langsung membuka nilainya menjadi `u8` (`21`).",
            highlightLines: [15, 2, 5],
            lineStatus: "normal",
            variables: [
              {
                name: "teks",
                typeLabel: "&str",
                value: "\" 21 \"",
                location: "ref",
                status: "borrowed",
              },
              {
                name: "angka",
                typeLabel: "u8",
                value: "21",
                location: "stack",
                status: "active",
                note: "Dibuka otomatis oleh operator `?`",
              },
            ],
          },
          {
            title: "Validasi lulus dan mengembalikan `Ok(21)`",
            description:
              "Karena `21 >= 13`, fungsi mengembalikan `Ok(21)`. Di `main`, cabang `Ok(u)` mencetak hasil sukses.",
            highlightLines: [7, 11, 16],
            lineStatus: "success",
            variables: [
              {
                name: "u",
                typeLabel: "u8",
                value: "21",
                location: "stack",
                status: "active",
              },
            ],
            consoleOutput: ["Lolos verifikasi: 21 tahun"],
          },
          {
            title: "Panggilan kedua: `\"abc\"` gagal di `parse()`",
            description:
              "`parse()` mengembalikan `Err`, lalu `map_err` mengubahnya jadi pesan `String` ramah. Operator `?` melihat `Err` dan langsung `return` dini tanpa menyentuh baris 7.",
            highlightLines: [20, 4, 5],
            lineStatus: "error",
            variables: [
              {
                name: "teks",
                typeLabel: "&str",
                value: "\"abc\"",
                location: "ref",
                status: "borrowed",
              },
              {
                name: "return",
                typeLabel: "Result<u8, String>",
                value: 'Err("Bukan angka bulat 0-255")',
                location: "heap",
                status: "error",
                note: "Keluar dini oleh operator `?`",
              },
            ],
          },
          {
            title: "`main` menangkap `Err` dengan aman tanpa crash",
            description:
              "Cabang `Err(e)` mencetak pesan kegagalan dengan rapi; program tetap selesai dengan exit code normal.",
            highlightLines: [22],
            lineStatus: "warning",
            consoleOutput: [
              "Lolos verifikasi: 21 tahun",
              "Gagal: Bukan angka bulat 0-255",
            ],
          },
        ],
      },
    },
    {
      type: "playground",
      data: {
        id: "m4-l1-p1",
        title: "Eksperimen: Uji Berbagai Input pada `Result`",
        description:
          "Coba ganti input di array uji (misalnya `\"10\"`, `\" 25 \"`, `\"-5\"`) dan lihat bagaimana fungsi `parse_umur` menanganinya tanpa pernah `panic`.",
        code: `fn parse_umur(teks: &str) -> Result<u8, String> {
    let angka: u8 = teks
        .trim()
        .parse()
        .map_err(|_| format!("'{}' bukan angka valid (0-255)", teks.trim()))?;

    if angka < 13 {
        return Err(format!("Umur {} masih di bawah batas minimal 13", angka));
    }

    Ok(angka)
}

fn main() {
    for input in [" 24 ", "10", "bukan_angka"] {
        match parse_umur(input) {
            Ok(umur) => println!("[OK] Umur diterima: {}", umur),
            Err(pesan) => println!("[ERR] {}", pesan),
        }
    }
}`,
      },
    },
    {
      type: "quiz",
      data: {
        id: "m4-l1-q1",
        kind: "find-error",
        title: "Mini-Kuis: Di Mana Operator `?` Boleh Dipakai?",
        prompt: "Mengapa baris 3 pada kode berikut gagal dikompilasi?",
        codeSnippet: `fn main() {
    let teks = "42";
    let angka: i32 = teks.parse()?;
    println!("{}", angka);
}`,
        showLineNumbers: true,
        options: [
          {
            id: "a",
            label:
              "Operator `?` tidak bisa dipakai di `fn main()` yang mengembalikan `()` (bukan `Result`/`Option`)",
          },
          {
            id: "b",
            label: "`teks.parse()` hanya bisa mengubah teks menjadi `u8`, bukan `i32`",
          },
          {
            id: "c",
            label: "Variabel `angka` wajib dideklarasikan sebagai `let mut`",
          },
          {
            id: "d",
            label: "Operator `?` harus diletakkan sebelum tanda kurung `parse?()`",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Tepat! Operator `?` meneruskan `Err` keluar dari fungsi, sehingga fungsi pembungkusnya (`main`) wajib punya tipe kembalian `Result` (atau tangani langsung dengan `match` / `unwrap_or`).",
      },
    },
    {
      type: "quiz",
      data: {
        id: "m4-l1-q2",
        kind: "guess-output",
        title: "Mini-Kuis: Tebak Output `Result`",
        prompt: "Apa yang tercetak saat fungsi `bagi` dipanggil seperti di bawah?",
        codeSnippet: `fn bagi(a: i32, b: i32) -> Result<i32, &'static str> {
    if b == 0 {
        return Err("Tidak bisa bagi nol");
    }
    Ok(a / b)
}

fn main() {
    let hasil = bagi(10, 0).unwrap_or(-1);
    println!("Hasil: {}", hasil);
}`,
        showLineNumbers: true,
        options: [
          {
            id: "a",
            label: "`Hasil: -1`",
          },
          {
            id: "b",
            label: "`Hasil: 0`",
          },
          {
            id: "c",
            label: "Program panic dengan pesan `\"Tidak bisa bagi nol\"`",
          },
          {
            id: "d",
            label: "Gagal compile karena tipe error `&'static str`",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Benar! `bagi(10, 0)` mengembalikan `Err(...)`, lalu `unwrap_or(-1)` mengganti hasil gagal itu dengan nilai cadangan `-1` secara aman.",
      },
    },
  ],
};
