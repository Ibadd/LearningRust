import type { CheatSheetEntry } from "@/types/course";

export const rustCheatSheetCategories: string[] = [
  "Variabel",
  "Mutability",
  "Tipe Data",
  "Fungsi",
  "Control Flow",
  "Ownership & Borrowing",
  "Slices",
  "Structs & Enums",
  "Error & Collections",
  "Crates & Async",
  "Web (Axum)",
  "Testing, Lifetimes & SQLx",
  "Cargo CLI",
];

export const rustCheatSheet: CheatSheetEntry[] = [
  {
    id: "var-let",
    title: "Variabel Tetap (Immutable)",
    category: "Variabel",
    summary: "Secara default variabel Rust tidak dapat diubah setelah diberi nilai.",
    code: `let nama = "Rust";
let tahun: i32 = 2024;`,
    note: "Jika nilai tidak perlu berubah, cukup gunakan let tanpa mut.",
    tags: ["let", "immutable", "variabel", "dasar"],
    playgroundCode: `fn main() {\n    let nama = "Rust";\n    let tahun: i32 = 2024;\n    println!("{} {}", nama, tahun);\n}`,
  },
  {
    id: "var-shadowing",
    title: "Shadowing (Ubah Nilai atau Tipe)",
    category: "Variabel",
    summary: "Mendeklarasikan ulang nama variabel yang sama dengan let, boleh berganti tipe.",
    code: `let teks = "Belajar";
let teks = teks.len(); // sekarang bertipe usize`,
    note: "Berbeda dengan mut, shadowing membuat ikatan baru sehingga tipe datanya boleh berubah.",
    tags: ["shadowing", "let", "len", "usize", "konversi"],
    playgroundCode: `fn main() {\n    let teks = "Belajar";\n    let teks = teks.len();\n    println!("Panjang: {}", teks);\n}`,
  },
  {
    id: "var-const",
    title: "Konstanta (const)",
    category: "Variabel",
    summary: "Nilai tetap yang diketahui saat kompilasi dan wajib menuliskan tipe data.",
    code: `const BATAS_MAKSIMAL: u32 = 100;`,
    note: "Gunakan huruf kapital dengan garis bawah (SCREAMING_SNAKE_CASE).",
    tags: ["const", "konstanta", "tipe"],
    playgroundCode: `const BATAS_MAKSIMAL: u32 = 100;\nfn main() {\n    println!("Batas: {}", BATAS_MAKSIMAL);\n}`,
  },
  {
    id: "mut-let-mut",
    title: "Variabel Dapat Diubah (let mut)",
    category: "Mutability",
    summary: "Menambahkan mut agar nilai variabel bisa diperbarui selama tipenya tetap sama.",
    code: `let mut skor = 10;
skor += 5; // menjadi 15`,
    note: "Cara tercepat menghindari error E0384 ketika memang ingin memperbarui angka/status.",
    tags: ["mut", "mutable", "E0384", "ubah"],
    playgroundCode: `fn main() {\n    let mut skor = 10;\n    skor += 5;\n    println!("Skor: {}", skor);\n}`,
  },
  {
    id: "mut-when-shadow",
    title: "Kapan Pilih mut vs Shadowing",
    category: "Mutability",
    summary: "Gunakan mut untuk memperbarui nilai di tempat; gunakan shadowing untuk mengubah bentuk/tipe data.",
    code: `let mut hitung = 0; // nilai bertambah terus
hitung += 1;

let input = "42";
let input: i32 = input.parse().unwrap();`,
    note: "Dengan shadowing, variabel hasil konversi tetap immutable (aman) setelah selesai diproses.",
    tags: ["mut", "shadowing", "parse", "tips"],
    playgroundCode: `fn main() {\n    let mut hitung = 0;\n    hitung += 1;\n    let input = "42";\n    let input: i32 = input.parse().unwrap();\n    println!("hitung={}, input={}", hitung, input);\n}`,
  },
  {
    id: "type-numbers",
    title: "Tipe Angka (i32, u32, usize, f64)",
    category: "Tipe Data",
    summary: "Bilangan bulat bertanda, tak bertanda, indeks memori, dan angka desimal.",
    code: `let suhu: i32 = -5;
let stok: u32 = 24;
let indeks: usize = 0;
let rasio: f64 = 3.14;`,
    note: "Boleh pakai garis bawah agar angka besar gampang dibaca: 1_000_000.",
    tags: ["i32", "u32", "usize", "f64", "angka", "integer", "float"],
    playgroundCode: `fn main() {\n    let suhu: i32 = -5;\n    let stok: u32 = 24;\n    let rasio: f64 = 3.14;\n    println!("{} {} {}", suhu, stok, rasio);\n}`,
  },
  {
    id: "type-bool-char",
    title: "Boolean (bool) & Karakter (char)",
    category: "Tipe Data",
    summary: "Logika benar/salah serta satu karakter Unicode berpetik tunggal.",
    code: `let aktif: bool = true;
let lencana: char = 'R';`,
    note: "String memakai petik ganda \"...\", sedangkan char memakai petik tunggal '...'.",
    tags: ["bool", "char", "true", "false", "karakter"],
    playgroundCode: `fn main() {\n    let aktif: bool = true;\n    let lencana: char = 'R';\n    println!("aktif={}, lencana={}", aktif, lencana);\n}`,
  },
  {
    id: "type-str-vs-string",
    title: "Potongan Teks (&str) vs String",
    category: "Tipe Data",
    summary: "&str adalah teks tetap yang ringan; String adalah teks di Heap yang bisa dimodifikasi.",
    code: `let statis: &str = "Halo";
let mut dinamis = String::from("Halo");
dinamis.push_str(", Rust!");`,
    note: "String::from(...) membutuhkan mut jika ingin menambah teks dengan .push_str().",
    tags: ["str", "String", "teks", "heap", "push_str"],
    playgroundCode: `fn main() {\n    let statis: &str = "Halo";\n    let mut dinamis = String::from("Halo");\n    dinamis.push_str(", Rust!");\n    println!("{} | {}", statis, dinamis);\n}`,
  },
  {
    id: "fn-basic",
    title: "Fungsi dengan Parameter & Return",
    category: "Fungsi",
    summary: "Tipe parameter dan panah -> tipe kembalian wajib ditulis. Baris akhir tanpa ; otomatis menjadi return.",
    code: `fn tambah(a: i32, b: i32) -> i32 {
    a + b // tanpa titik koma = nilai balik
}`,
    note: "Jika menambahkan ; di akhir a + b;, compiler mengira fungsi tidak mengembalikan i32.",
    tags: ["fn", "fungsi", "return", "parameter"],
    playgroundCode: `fn tambah(a: i32, b: i32) -> i32 {\n    a + b\n}\nfn main() {\n    println!("Hasil: {}", tambah(7, 5));\n}`,
  },
  {
    id: "fn-println",
    title: "Mencetak Teks & Debug (println!)",
    category: "Fungsi",
    summary: "Gunakan {} untuk tampilan biasa dan {:?} untuk melihat struktur data saat debugging.",
    code: `let angka = [1, 2, 3];
println!("Nilai pertama: {}", angka[0]);
println!("Debug array: {:?}", angka);`,
    note: "Tanda seru (!) menunjukkan println! adalah macro, bukan fungsi biasa.",
    tags: ["println", "macro", "debug", "format"],
    playgroundCode: `fn main() {\n    let angka = [1, 2, 3];\n    println!("Nilai pertama: {}", angka[0]);\n    println!("Debug array: {:?}", angka);\n}`,
  },
  {
    id: "cf-if-expr",
    title: "Percabangan if Sebagai Ekspresi",
    category: "Control Flow",
    summary: "if di Rust bisa langsung menghasilkan nilai ke dalam variabel let (tanpa ternary ? :).",
    code: `let nilai = 85;
let status = if nilai >= 75 { "Lulus" } else { "Ulang" };`,
    note: "Cabang if dan else wajib menghasilkan tipe data yang sama (di sini sama-sama &str).",
    tags: ["if", "else", "ekspresi", "kondisi"],
    playgroundCode: `fn main() {\n    let nilai = 85;\n    let status = if nilai >= 75 { "Lulus" } else { "Ulang" };\n    println!("Status: {}", status);\n}`,
  },
  {
    id: "cf-for-range",
    title: "Perulangan for dengan Range",
    category: "Control Flow",
    summary: "Iterasi angka dengan 1..5 (1 sampai 4) atau 1..=5 (1 sampai 5 inklusif).",
    code: `for nomor in 1..=3 {
    println!("Langkah ke-{}", nomor);
}`,
    note: "Loop for adalah cara paling aman dan bersih karena tidak rentan salah batas indeks.",
    tags: ["for", "loop", "range", "iterasi"],
    playgroundCode: `fn main() {\n    for nomor in 1..=3 {\n        println!("Langkah ke-{}", nomor);\n    }\n}`,
  },
  {
    id: "own-move-clone",
    title: "Move vs Clone pada String",
    category: "Ownership & Borrowing",
    summary: "Menetapkan String ke variabel baru memindah kepemilikan (Move); pakai .clone() jika benar-benar butuh dua salinan.",
    code: `let a = String::from("Rust");
let b = a.clone(); // a masih aktif!
println!("{} & {}", a, b);`,
    note: "Tanpa .clone(), memakai variabel a setelah let b = a; akan memicu error E0382.",
    tags: ["ownership", "move", "clone", "E0382", "String"],
    playgroundCode: `fn main() {\n    let a = String::from("Rust");\n    let b = a.clone();\n    println!("{} & {}", a, b);\n}`,
  },
  {
    id: "own-borrow-ref",
    title: "Meminjam Data dengan & (Borrow)",
    category: "Ownership & Borrowing",
    summary: "Tambahkan & agar fungsi hanya meminjam referensi baca tanpa mengambil ownership.",
    code: `fn panjang(s: &String) -> usize {
    s.len()
}
let kata = String::from("Cargo");
let p = panjang(&kata); // kata tetap valid!`,
    note: "Selalu utamakan & (borrow) sebelum memilih .clone() untuk membaca data.",
    tags: ["borrow", "referensi", "&", "ownership", "fungsi"],
    playgroundCode: `fn panjang(s: &String) -> usize {\n    s.len()\n}\nfn main() {\n    let kata = String::from("Cargo");\n    let p = panjang(&kata);\n    println!("{} punya {} huruf", kata, p);\n}`,
  },
  {
    id: "borrow-mut-ref",
    title: "Referensi Mutable (&mut)",
    category: "Ownership & Borrowing",
    summary: "Pinjam data untuk diubah langsung lewat `&mut` tanpa memindahkan Ownership.",
    code: `fn tambah_seru(teks: &mut String) {
    teks.push('!');
}
let mut salam = String::from("Halo");
tambah_seru(&mut salam); // "Halo!"`,
    note: "Variabel pemilik wajib dideklarasikan dengan `let mut` agar bisa dipinjam secara `&mut`.",
    tags: ["&mut", "mutable", "borrow", "referensi", "ubah"],
    playgroundCode: `fn tambah_seru(teks: &mut String) {\n    teks.push('!');\n}\nfn main() {\n    let mut salam = String::from("Halo");\n    tambah_seru(&mut salam);\n    println!("{}", salam);\n}`,
  },
  {
    id: "borrow-rules-nll",
    title: "Aturan Borrowing & NLL (& vs &mut)",
    category: "Ownership & Borrowing",
    summary: "Boleh banyak pembaca `&T` sekaligus ATAU satu penulis `&mut T`; pinjaman berakhir di pemakaian terakhir (`NLL`).",
    code: `let mut teks = String::from("Rust");
let r1 = &teks;
let r2 = &teks;
println!("{} {}", r1, r2); // NLL selesai di sini

let w = &mut teks; // Aman setelah r1 & r2 selesai
w.push_str("!");`,
    note: "Bentrok `&` dan `&mut` memicu `E0502`; dua `&mut` sekaligus memicu `E0499`.",
    tags: ["borrowing", "NLL", "E0502", "E0499", "data race", "&mut"],
    playgroundCode: `fn main() {\n    let mut teks = String::from("Rust");\n    let r1 = &teks;\n    let r2 = &teks;\n    println!("{} {}", r1, r2);\n    let w = &mut teks;\n    w.push_str("!");\n    println!("{}", w);\n}`,
  },
  {
    id: "slice-string",
    title: "String Slice (&str) & Parameter Fleksibel",
    category: "Slices",
    summary: "Ambil potongan teks tanpa menyalin data, dan gunakan parameter `&str` agar fungsi menerima slice, `&String`, maupun literal.",
    code: `fn cetak(teks: &str) {
    println!("{}", teks);
}
let kalimat = String::from("Halo Rust");
let kata: &str = &kalimat[..4]; // "Halo"
cetak(kata);
cetak(&kalimat);`,
    note: "Indeks slice pada `&str` dihitung per byte UTF-8; jangan memotong di tengah karakter multibyte seperti emoji.",
    tags: ["slice", "&str", "String", "utf-8", "range"],
    playgroundCode: `fn cetak(teks: &str) {\n    println!("{}", teks);\n}\nfn main() {\n    let kalimat = String::from("Halo Rust");\n    let kata: &str = &kalimat[..4];\n    cetak(kata);\n    cetak(&kalimat);\n    cetak("Literal");\n}`,
  },
  {
    id: "slice-array",
    title: "Array Slice (&[T])",
    category: "Slices",
    summary: "Meminjam sebagian rentang elemen array atau `Vec` bertipe `&[i32]` hanya dengan pointer dan panjang.",
    code: `fn total(potongan: &[i32]) -> i32 {
    potongan.iter().sum()
}
let angka = [10, 20, 30, 40, 50];
let tengah: &[i32] = &angka[1..4]; // [20, 30, 40]
println!("Total: {}", total(tengah));`,
    note: "Rentang `1..4` mengambil indeks `1`, `2`, dan `3` tanpa membuat salinan array baru.",
    tags: ["slice", "&[T]", "&[i32]", "array", "range"],
    playgroundCode: `fn total(potongan: &[i32]) -> i32 {\n    potongan.iter().sum()\n}\nfn main() {\n    let angka = [10, 20, 30, 40, 50];\n    let tengah: &[i32] = &angka[1..4];\n    println!("Tengah: {:?} | Total: {}", tengah, total(tengah));\n}`,
  },
  {
    id: "struct-impl",
    title: "Struct & Blok impl",
    category: "Structs & Enums",
    summary:
      "Kelompokkan data terkait lalu tempelkan associated function (`new`) dan method (`&self` / `&mut self`).",
    code: `#[derive(Debug)]
struct User { nama: String, aktif: bool }

impl User {
    fn new(nama: &str) -> Self {
        Self { nama: String::from(nama), aktif: true }
    }
    fn nonaktifkan(&mut self) { self.aktif = false; }
}`,
    note: "Gunakan `Self` di dalam blok `impl` sebagai alias nama `struct`; method pengubah wajib memakai `&mut self` dan instance `let mut`.",
    tags: ["struct", "impl", "method", "self", "derive"],
    playgroundCode: `#[derive(Debug)]\nstruct User {\n    nama: String,\n    aktif: bool,\n}\n\nimpl User {\n    fn new(nama: &str) -> Self {\n        Self { nama: String::from(nama), aktif: true }\n    }\n    fn nonaktifkan(&mut self) {\n        self.aktif = false;\n    }\n}\n\nfn main() {\n    let mut user = User::new("Ayu");\n    user.nonaktifkan();\n    println!("{:?}", user);\n}`,
  },
  {
    id: "enum-option",
    title: "Enum & Option<T> Pengganti Null",
    category: "Structs & Enums",
    summary:
      "Representasikan nilai yang mungkin kosong secara aman dengan `Some(T)` dan `None`.",
    code: `let diskon: Option<u32> = Some(15);
let dipakai = diskon.unwrap_or(0);`,
    note: "Rust tidak punya `null`; pakai `.unwrap_or(default)` atau `match` alih-alih `.unwrap()` agar program tidak panic saat `None`.",
    tags: ["enum", "option", "some", "none", "null"],
    playgroundCode: `fn main() {\n    let diskon: Option<u32> = Some(15);\n    let dipakai = diskon.unwrap_or(0);\n    let kosong: Option<u32> = None;\n    println!("dipakai={}, default={}", dipakai, kosong.unwrap_or(0));\n}`,
  },
  {
    id: "match-if-let",
    title: "match & if let",
    category: "Structs & Enums",
    summary:
      "Pakai `match` untuk menangani semua varian secara menyeluruh, atau `if let` jika hanya peduli satu pola.",
    code: `match diskon {
    Some(d) => println!("Diskon {}%", d),
    None => println!("Tanpa diskon"),
}

if let Some(d) = diskon {
    println!("Hemat {}%", d);
}`,
    note: "`match` wajib exhaustive (mencakup semua varian); pilih `if let` bila kamu hanya ingin menangani satu pola seperti `Some(d)`.",
    tags: ["match", "if let", "pattern matching", "exhaustive"],
    playgroundCode: `fn main() {\n    let diskon: Option<u32> = Some(15);\n    match diskon {\n        Some(d) => println!("Diskon {}%", d),\n        None => println!("Tanpa diskon"),\n    }\n    if let Some(d) = diskon {\n        println!("Hemat {}%", d);\n    }\n}`,
  },
  {
    id: "result-question-mark",
    title: "Result<T, E> & Operator ?",
    category: "Error & Collections",
    summary:
      "Tangani error yang bisa dipulihkan dan teruskan `Err` otomatis keluar fungsi dengan `?`.",
    code: `fn parse_angka(s: &str) -> Result<i32, std::num::ParseIntError> {
    let n: i32 = s.trim().parse()?;
    Ok(n * 2)
}`,
    note: "Operator `?` hanya boleh dipakai di fungsi yang mengembalikan `Result` atau `Option` yang kompatibel.",
    tags: ["result", "ok", "err", "operator ?", "error handling"],
    playgroundCode: `fn parse_angka(s: &str) -> Result<i32, std::num::ParseIntError> {\n    let n: i32 = s.trim().parse()?;\n    Ok(n * 2)\n}\n\nfn main() {\n    println!("Sukses: {:?}", parse_angka(" 21 "));\n    println!("Gagal: {:?}", parse_angka("abc"));\n}`,
  },
  {
    id: "vec-safe-get",
    title: "Vector (Vec<T>) & Akses Aman",
    category: "Error & Collections",
    summary:
      "Daftar dinamis di Heap; gunakan `.get(i)` agar tidak panic saat indeks di luar batas.",
    code: `let mut angka = vec![10, 20, 30];
angka.push(40);
if let Some(elemen) = angka.get(1) {
    println!("Indeks 1: {}", elemen);
}`,
    note: "`.get(i)` mengembalikan `Option<&T>` (`None` bila lewat batas), jauh lebih aman daripada `angka[i]` untuk indeks dinamis.",
    tags: ["vec", "vector", "collection", "get", "push"],
    playgroundCode: `fn main() {\n    let mut angka = vec![10, 20, 30];\n    angka.push(40);\n    if let Some(elemen) = angka.get(1) {\n        println!("Indeks 1: {}", elemen);\n    }\n    println!("Indeks 99: {:?}", angka.get(99));\n}`,
  },
  {
    id: "hashmap-iterator",
    title: "HashMap & Rantai Iterator",
    category: "Error & Collections",
    summary:
      "Simpan pasangan kunci-nilai dengan pola `entry().or_insert()` dan olah koleksi memakai `filter`/`map`/`sum`.",
    code: `use std::collections::HashMap;
let mut hitung = HashMap::new();
*hitung.entry("rust").or_insert(0) += 1;

let total: i32 = [10, 25, 40].iter().filter(|&&x| x >= 20).sum();`,
    note: "Rantai iterator bersifat lazy dan baru berjalan ketika dipicu konsumen akhir seperti `.sum()`, `.count()`, atau `.collect()`.",
    tags: ["hashmap", "entry", "or_insert", "iterator", "filter", "sum"],
    playgroundCode: `use std::collections::HashMap;\n\nfn main() {\n    let mut hitung = HashMap::new();\n    *hitung.entry("rust").or_insert(0) += 1;\n    let total: i32 = [10, 25, 40].iter().filter(|&&x| x >= 20).sum();\n    println!("hitung={:?}, total={}", hitung, total);\n}`,
  },
  {
    id: "crate-cargo-toml",
    title: "Pasang Crate di Cargo.toml",
    category: "Crates & Async",
    summary:
      "Tambahkan library luar beserta feature flag-nya lewat `Cargo.toml` atau perintah `cargo add`.",
    code: `[dependencies]
axum = "0.8"
tokio = { version = "1", features = ["full"] }
serde = { version = "1", features = ["derive"] }`,
    tags: ["cargo", "crate", "dependencies", "features", "toml"],
  },
  {
    id: "serde-struct-json",
    title: "Serde: Struct <-> JSON",
    category: "Crates & Async",
    summary:
      "Tempelkan `Serialize` & `Deserialize` agar Struct bisa langsung diubah ke teks JSON dan dibaca kembali.",
    code: `use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize)]
struct Note { id: u64, isi: String }

let json = serde_json::to_string(&note)?;
let parsed: Note = serde_json::from_str(&json)?;`,
    tags: ["serde", "json", "serialize", "deserialize", "trait", "derive"],
  },
  {
    id: "tokio-async-join",
    title: "#[tokio::main], .await & tokio::join!",
    category: "Crates & Async",
    summary:
      "Nyalakan runtime Tokio untuk menjalankan fungsi `async` dan gabungkan tugas bersamaan dengan `join!`.",
    code: `#[tokio::main]
async fn main() {
    let (a, b) = tokio::join!(tugas_satu(), tugas_dua());
    println!("{:?} {:?}", a, b);
}`,
    tags: ["async", "await", "tokio", "join", "future"],
  },
  {
    id: "axum-router-serve",
    title: "Router & axum::serve (Axum 0.8)",
    category: "Web (Axum)",
    summary:
      "Daftarkan rute HTTP ke `Router` lalu jalankan server lokal di port 3000 memakai `TcpListener`.",
    code: `let app = Router::new()
    .route("/", get(index))
    .route("/api/notes", get(list_notes).post(create_note));

let listener = tokio::net::TcpListener::bind("127.0.0.1:3000").await.unwrap();
axum::serve(listener, app).await.unwrap();`,
    tags: ["axum", "router", "serve", "http", "web"],
  },
  {
    id: "axum-json-extractor",
    title: "Json<T> Extractor & Response",
    category: "Web (Axum)",
    summary:
      "Gunakan `Json(payload)` sebagai parameter untuk membaca body JSON, dan `Json(data)` sebagai balasan.",
    code: `async fn create_note(Json(payload): Json<CreateNote>) -> Json<Note> {
    Json(Note { id: 1, isi: payload.isi })
}`,
    tags: ["axum", "json", "extractor", "response", "post"],
  },
  {
    id: "axum-shared-state",
    title: "State<AppState> dengan Arc<Mutex<...>>",
    category: "Web (Axum)",
    summary:
      "Bagikan data yang bisa diubah aman lintas request paralel lalu lampirkan dengan `.with_state(state)`.",
    code: `type AppState = Arc<Mutex<Vec<Note>>>;

async fn list_notes(State(state): State<AppState>) -> Json<Vec<Note>> {
    let notes = state.lock().unwrap();
    Json(notes.clone())
}`,
    tags: ["axum", "state", "arc", "mutex", "shared state"],
  },
  {
    id: "axum-path-param",
    title: "Path<T> Parameter Rute (/{id})",
    category: "Web (Axum)",
    summary:
      "Tangkap segmen dinamis dari URL di Axum 0.8 memakai sintaks kurung kurawal `/{id}` dan extractor `Path`.",
    code: `// Rute Axum 0.8: .route("/api/notes/{id}", delete(delete_note))
async fn delete_note(Path(id): Path<u64>) -> StatusCode {
    println!("Hapus catatan #{}", id);
    StatusCode::NO_CONTENT
}`,
    tags: ["axum", "path", "params", "delete", "axum 0.8"],
  },
  {
    id: "axum-status-response",
    title: "Status HTTP Kustom (StatusCode, Json(...))",
    category: "Web (Axum)",
    summary:
      "Gabungkan kode status HTTP (`201`, `400`, `404`) dengan body JSON, atau bungkus dalam `Result` untuk validasi.",
    code: `return Err((
    StatusCode::BAD_REQUEST,
    Json(ErrorResponse { error: String::from("Input kosong") }),
));`,
    tags: ["axum", "statuscode", "error", "validasi", "result", "400"],
  },
  {
    id: "test-cfg-mod",
    title: "Modul Unit Test (#[cfg(test)] & #[test])",
    category: "Testing, Lifetimes & SQLx",
    summary:
      "Kelompokkan fungsi uji di modul khusus yang hanya dikompilasi saat menjalankan `cargo test`.",
    code: `#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn cek_penjumlahan() {
        assert_eq!(2 + 2, 4);
    }
}`,
    tags: ["test", "cargo test", "cfg", "unit test"],
  },
  {
    id: "test-assert-panic",
    title: "Assertion & Uji Panic (assert_eq!, assert!, #[should_panic])",
    category: "Testing, Lifetimes & SQLx",
    summary:
      "Periksa kesamaan nilai, kondisi boolean, atau pastikan fungsi berhenti (`panic`) pada input tidak valid.",
    code: `#[test]
fn cek_kondisi() {
    assert_eq!(10 / 2, 5);
    assert!(5 > 3);
}

#[test]
#[should_panic(expected = "tidak valid")]
fn harus_gagal() {
    panic!("Input tidak valid");
}`,
    tags: ["assert", "assert_eq", "should_panic", "test"],
  },
  {
    id: "lifetime-fn-annotation",
    title: "Anotasi Lifetime 'a pada Fungsi",
    category: "Testing, Lifetimes & SQLx",
    summary:
      "Hubungkan umur referensi hasil dengan referensi input saat fungsi menerima lebih dari satu referensi.",
    code: `fn pilih_terpanjang<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}`,
    tags: ["lifetime", "'a", "borrow", "reference", "dangling"],
  },
  {
    id: "lifetime-static",
    title: "Lifetime 'static",
    category: "Testing, Lifetimes & SQLx",
    summary:
      "Menandakan referensi hidup selama seluruh program berjalan, umumnya dipakai untuk teks literal tetap.",
    code: `let pesan: &'static str = "Hidup sampai program selesai";`,
    tags: ["static", "lifetime", "str", "literal"],
  },
  {
    id: "sqlx-sqlite-pool",
    title: "Koneksi SqlitePool (SQLx 0.8 + Auto-Create)",
    category: "Testing, Lifetimes & SQLx",
    summary:
      "Buka pool koneksi SQLite lokal dan buat file `.db` secara otomatis jika belum ada.",
    code: `use std::str::FromStr;
use sqlx::sqlite::{SqliteConnectOptions, SqlitePoolOptions};

let opsi = SqliteConnectOptions::from_str("sqlite://catatan.db")?
    .create_if_missing(true);
let pool = SqlitePoolOptions::new()
    .max_connections(5)
    .connect_with(opsi)
    .await?;`,
    tags: ["sqlx", "sqlite", "pool", "database", "create_if_missing"],
  },
  {
    id: "sqlx-query-bind",
    title: "Query Ubah Data dengan .bind() (Anti SQL Injection)",
    category: "Testing, Lifetimes & SQLx",
    summary:
      "Jalankan `INSERT`, `UPDATE`, atau `DELETE` secara aman memakai placeholder `?` dan `.bind(...)`.",
    code: `let hasil = sqlx::query("INSERT INTO catatan (isi) VALUES (?)")
    .bind("Belajar SQLx 0.8")
    .execute(&pool)
    .await?;
let id_baru = hasil.last_insert_rowid();`,
    tags: ["sqlx", "query", "bind", "insert", "delete", "sql injection"],
  },
  {
    id: "sqlx-query-as-fromrow",
    title: "Query Baca ke Struct (sqlx::query_as + FromRow)",
    category: "Testing, Lifetimes & SQLx",
    summary:
      "Ubah baris hasil `SELECT` langsung menjadi `Vec<Struct>` dengan menempelkan `#[derive(FromRow)]`.",
    code: `#[derive(sqlx::FromRow)]
struct Catatan { id: i64, isi: String }

let rows = sqlx::query_as::<_, Catatan>("SELECT id, isi FROM catatan")
    .fetch_all(&pool)
    .await?;`,
    tags: ["sqlx", "query_as", "fromrow", "select", "sqlite"],
  },
  {
    id: "cli-new-run",
    title: "Membuat & Menjalankan Proyek Cargo",
    category: "Cargo CLI",
    summary: "Inisialisasi folder proyek standar Rust lalu langsung mengompilasi dan menjalankannya.",
    code: `cargo new belajar_rust
cd belajar_rust
cargo run`,
    note: "Untuk kompilasi final yang jauh lebih cepat dieksekusi, tambahkan flag: cargo run --release.",
    tags: ["cargo", "new", "run", "cli", "proyek"],
  },
  {
    id: "cli-check-fmt",
    title: "Cek Cepat, Rapikan Kode & Linter",
    category: "Cargo CLI",
    summary: "Tiga perintah Cargo harian untuk menjaga kode bersih dan cepat dicek saat belajar.",
    code: `cargo check   # cek error kompilasi super cepat
cargo fmt     # rapikan format/spasi otomatis
cargo clippy  # saran gaya kode Rust yang idiomatik`,
    note: "Biasakan menjalankan cargo check sesering mungkin sebelum cargo run.",
    tags: ["cargo", "check", "fmt", "clippy", "cli"],
  },
];
