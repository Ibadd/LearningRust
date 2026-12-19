import type { LanguageCourse } from "@/types/course";
import { rustModules } from "./modules";
import { persiapanHaloRustLesson } from "./lessons/m0-persiapan-halo-rust";
import { membacaErrorCompilerLesson } from "./lessons/m0-membaca-error-compiler";
import { variabelTipeDataLesson } from "./lessons/m1-variabel-tipe-data";
import { dasarOwnershipLesson } from "./lessons/m1-dasar-ownership";
import { borrowingMutableLesson } from "./lessons/m2-borrowing-mutable";
import { stringArraySliceLesson } from "./lessons/m2-string-dan-array-slice";
import { structDanMethodLesson } from "./lessons/m3-struct-dan-method";
import { enumOptionMatchLesson } from "./lessons/m3-enum-option-match";
import { resultErrorHandlingLesson } from "./lessons/m4-result-error-handling";
import { collectionsIteratorLesson } from "./lessons/m4-collections-iterator";
import { cratesTraitsSerdeLesson } from "./lessons/m5-crates-traits-serde";
import { asyncAwaitTokioLesson } from "./lessons/m5-async-await-tokio";
import { webCatatanAxumLesson } from "./lessons/m6-web-catatan-axum";
import { arenaTantanganWebLesson } from "./lessons/m6-arena-tantangan-web";
import { testingDanLifetimeLesson } from "./lessons/m7-testing-dan-lifetime";
import { sqliteDenganSqlxLesson } from "./lessons/m7-sqlite-dengan-sqlx";
import { rustCheatSheet, rustCheatSheetCategories } from "./cheatsheet";

export const rustCourse: LanguageCourse = {
  lang: "rust",
  name: "Rust",
  tagline:
    "Belajar fondasi Rust lewat visualisasi alur memori, kuis instan, dan praktik ringan tanpa hafalan syntax.",
  accentLabel: "Edisi Stabil • Modul 0–7 Aktif",
  editionLabel: "Rust 2021 / 2024",
  modules: rustModules,
  lessons: [
    persiapanHaloRustLesson,
    membacaErrorCompilerLesson,
    variabelTipeDataLesson,
    dasarOwnershipLesson,
    borrowingMutableLesson,
    stringArraySliceLesson,
    structDanMethodLesson,
    enumOptionMatchLesson,
    resultErrorHandlingLesson,
    collectionsIteratorLesson,
    cratesTraitsSerdeLesson,
    asyncAwaitTokioLesson,
    webCatatanAxumLesson,
    arenaTantanganWebLesson,
    testingDanLifetimeLesson,
    sqliteDenganSqlxLesson,
  ],
  cheatSheetCategories: rustCheatSheetCategories,
  cheatSheet: rustCheatSheet,
};
