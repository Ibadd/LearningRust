import type { LessonData } from "@/types/course";

export const asyncAwaitTokioLesson: LessonData = {
  slug: "async-await-dasar-tokio",
  moduleId: "modul-5",
  moduleNumber: 5,
  order: 2,
  title: "Async/Await Dasar dengan Tokio",
  shortTitle: "Async/Await & Tokio",
  subtitle:
    "Pahami cara program Rust menangani banyak pekerjaan menunggu (seperti jaringan atau timer) secara bersamaan tanpa bengong, memakai `async fn`, `.await`, dan Tokio.",
  estimatedMinutes: 9,
  objectives: [
    "Memahami perbedaan eksekusi berurutan (synchronous) dengan tidak saling menunggu (asynchronous).",
    "Menggunakan kata kunci `async fn` dan `.await` untuk menulis fungsi asinkron sederhana.",
    "Menjalankan program async memakai `#[tokio::main]` dan menggabungkan dua tugas sekaligus lewat `tokio::join!`.",
  ],
  sections: [
    {
      type: "concept",
      data: {
        id: "m5-l2-c1",
        badge: "Pola Asinkron",
        title: "Async/Await: Jangan Bengong Saat Menunggu",
        summary:
          "Aplikasi web atau jaringan sering menghabiskan waktu untuk menunggu: menunggu balasan database, menunggu baca file, atau menunggu permintaan pengguna lain. Dengan `async`/`await`, Rust bisa menyisihkan tugas yang sedang menunggu dan mengerjakan tugas lain di jeda waktu tersebut.",
        analogy: {
          title: "Analogi: Kasir Kafe yang Cekatan",
          body: "Bayangkan kasir kafe yang juga menyeduh kopi. Gaya biasa (sync): setelah menekan tombol mesin espresso, kasir berdiri bengong 2 menit menatap cangkir sementara antrean panjang menunggu. Gaya async: saat mesin mulai menyeduh (`.await`), kasir langsung melayani pesanan pelanggan berikutnya, lalu kembali mengambil kopi begitu bunyi mesin selesai.",
        },
        keyPoints: [
          {
            label: "`async fn`",
            text: "Menandai fungsi sebagai tugas asinkron. Memanggilnya belum langsung menjalankan isinya, melainkan mengembalikan \"janji pekerjaan\" (`Future`).",
          },
          {
            label: "`.await`",
            text: "Menjalankan `Future` tersebut dan memberi izin kepada sistem untuk mengerjakan tugas lain selama ia menunggu hasil.",
          },
          {
            label: "Cukup pahami alurnya",
            text: "Di tahap ini kamu tidak perlu memikirkan teori Lifetimes atau cara kerja internal mesin `Future`; fokus saja pada pasangan `async fn` + `.await`.",
          },
        ],
        glossary: [
          {
            term: "asynchronous (async)",
            meaning:
              "Cara menjalankan program agar waktu tunggu satu tugas bisa dipakai mengerjakan tugas lain.",
          },
          {
            term: "Future",
            meaning:
              "Nilai yang mewakili pekerjaan yang hasilnya baru tersedia di masa depan setelah di-`.await`.",
          },
          {
            term: ".await",
            meaning:
              "Operator di akhir ekspresi async untuk menunggu hasilnya tanpa memblokir tugas lain.",
          },
        ],
      },
    },
    {
      type: "concept",
      data: {
        id: "m5-l2-c2",
        badge: "Mesin Penggerak",
        title: "Tokio: Pengatur Jadwal Tugas Async",
        summary:
          "Bahasa Rust sengaja tidak menanamkan satu mesin pengatur jadwal (runtime) bawaan agar tetap fleksibel. Untuk aplikasi web dan jaringan, standar industri yang paling populer adalah crate bernama Tokio.",
        keyPoints: [
          {
            label: "`#[tokio::main]`",
            text: "Atribut di atas `async fn main()` yang otomatis menyalakan mesin Tokio sebelum kodemu berjalan.",
          },
          {
            label: "`tokio::time::sleep`",
            text: "Versi async dari tidur/jeda waktu. Berbeda dengan `std::thread::sleep` yang membekukan seluruh thread, versi Tokio tetap memberi kesempatan tugas lain berjalan.",
          },
          {
            label: "`tokio::join!(a, b)`",
            text: "Menjalankan dua atau lebih tugas async secara bersamaan (konkuren) dan menunggu sampai semuanya selesai.",
          },
        ],
        callout: {
          tone: "note",
          title: "Kenapa perlu Tokio sebelum belajar Axum?",
          body: "Framework web Axum (yang akan kita pakai di Modul 6) dibangun tepat di atas Tokio. Jadi memahami `#[tokio::main]` dan `.await` di bab ini langsung membuka pintu untuk membangun server web Rust.",
        },
      },
    },
    {
      type: "walkthrough",
      data: {
        id: "m5-l2-w1",
        title: "Walkthrough: Dua Tugas Berjalan Bersamaan dengan `tokio::join!`",
        subtitle:
          "Perhatikan bagaimana dua pekerjaan yang masing-masing butuh 1 detik selesai dalam ~1 detik total, bukan 2 detik.",
        filename: "src/main.rs",
        code: `use std::time::Duration;
use tokio::time::sleep;

async fn seduh_kopi() -> &'static str {
    println!("Mulai menyeduh kopi...");
    sleep(Duration::from_secs(1)).await;
    "Kopi siap!"
}

async fn panggang_roti() -> &'static str {
    println!("Mulai memanggang roti...");
    sleep(Duration::from_secs(1)).await;
    "Roti siap!"
}

#[tokio::main]
async fn main() {
    let (kopi, roti) = tokio::join!(seduh_kopi(), panggang_roti());
    println!("Pesanan lengkap: {} & {}", kopi, roti);
}`,
        steps: [
          {
            title: "Menyalakan runtime Tokio",
            description:
              "Atribut `#[tokio::main]` menyiapkan penjadwal tugas sehingga `fn main()` boleh ditandai sebagai `async`.",
            highlightLines: [16, 17],
            lineStatus: "normal",
            variables: [
              {
                name: "runtime",
                typeLabel: "Tokio",
                value: "aktif",
                location: "stack",
                status: "active",
                note: "Penjadwal tugas siap menerima `Future`",
              },
            ],
          },
          {
            title: "Memulai kedua tugas secara bersamaan",
            description:
              "`tokio::join!` menjalankan `seduh_kopi()` dan `panggang_roti()` serentak. Begitu `seduh_kopi()` mencapai `sleep(...).await`, Tokio langsung menjalankan `panggang_roti()` tanpa menunggu kopi selesai.",
            highlightLines: [18, 4, 5, 10, 11],
            lineStatus: "normal",
            variables: [
              {
                name: "seduh_kopi",
                typeLabel: "Future",
                value: "menunggu 1 dtk",
                location: "stack",
                status: "borrowed",
                note: "Berhenti sejenak di `.await`",
              },
              {
                name: "panggang_roti",
                typeLabel: "Future",
                value: "menunggu 1 dtk",
                location: "stack",
                status: "borrowed",
                note: "Berjalan paralel saat kopi diseduh",
              },
            ],
            consoleOutput: [
              "Mulai menyeduh kopi...",
              "Mulai memanggang roti...",
            ],
          },
          {
            title: "Kedua hasil kembali dalam ~1 detik",
            description:
              "Setelah 1 detik berlalu bersamaan, keduanya selesai hampir serentak. Tuple `(kopi, roti)` menerima kedua hasil dan mencetaknya.",
            highlightLines: [7, 13, 18, 19],
            lineStatus: "success",
            variables: [
              {
                name: "kopi",
                typeLabel: "&str",
                value: '"Kopi siap!"',
                location: "ref",
                status: "active",
              },
              {
                name: "roti",
                typeLabel: "&str",
                value: '"Roti siap!"',
                location: "ref",
                status: "active",
              },
            ],
            consoleOutput: [
              "Mulai menyeduh kopi...",
              "Mulai memanggang roti...",
              "Pesanan lengkap: Kopi siap! & Roti siap!",
            ],
          },
        ],
      },
    },
    {
      type: "quiz",
      data: {
        id: "m5-l2-q1",
        kind: "concept-check",
        title: "Mini-Kuis: Apa yang Terjadi Tanpa `.await`?",
        prompt:
          "Jika kamu memanggil fungsi `async fn ambil_data()` di dalam fungsi async lain tanpa menulis `.await` di belakangnya, apa yang terjadi?",
        options: [
          {
            id: "a",
            label:
              "Fungsi belum benar-benar dijalankan; ia hanya membuat objek `Future` yang menganggur",
          },
          {
            id: "b",
            label:
              "Fungsi langsung berjalan di background otomatis seperti di JavaScript",
          },
          {
            id: "c",
            label: "Program langsung crash saat dijalankan",
          },
          {
            id: "d",
            label: "Rust otomatis mengubahnya menjadi fungsi biasa (sync)",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Benar! `Future` di Rust bersifat malas (lazy): ia tidak melakukan apa-apa sampai kamu memanggil `.await` (atau mengirimkannya ke runtime seperti Tokio).",
      },
    },
    {
      type: "quiz",
      data: {
        id: "m5-l2-q2",
        kind: "guess-output",
        title: "Mini-Kuis: Perkiraan Waktu `tokio::join!`",
        prompt:
          "Tugas A butuh jeda 2 detik dan Tugas B butuh jeda 2 detik (keduanya memakai `tokio::time::sleep`). Jika dijalankan dengan `tokio::join!(tugas_a(), tugas_b())`, kira-kira berapa lama total waktu tunggunya?",
        options: [
          {
            id: "a",
            label: "Sekitar 2 detik (karena keduanya menunggu secara bersamaan)",
          },
          {
            id: "b",
            label: "Sekitar 4 detik (harus menunggu A selesai baru mulai B)",
          },
          {
            id: "c",
            label: "0 detik (`sleep` dilewati saat memakai `join!`)",
          },
          {
            id: "d",
            label: "Gagal compile karena `sleep` hanya boleh dipanggil sekali",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Tepat! `tokio::join!` menjalankan kedua `Future` secara konkuren, sehingga jeda 2 detik keduanya berjalan beriringan dan selesai dalam ~2 detik.",
      },
    },
  ],
};
