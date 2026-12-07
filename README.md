# Tony Tony Chinese - APK Android

Aplikasi belajar Mandarin HSK 1 (300 kata, kuis, tata bahasa, progres, tutor AI) dibungkus jadi APK dengan Capacitor.
Semua jalan offline (Tailwind dan font sudah dibundel), kecuali Tutor AI yang butuh internet.

## Cara paling mudah: build APK lewat GitHub (tanpa Android Studio)
1. Buat repo baru di github.com (boleh private), lalu unggah SEMUA isi folder ini (termasuk folder `.github`).
   - Lewat web: **Add file -> Upload files**, seret semua file dan folder. Pastikan `.github/workflows/build-apk.yml` ikut terunggah.
2. Buka tab **Actions** -> pilih **Build APK** -> **Run workflow**. (Juga jalan otomatis tiap push.)
3. Tunggu sekitar 5 sampai 10 menit sampai centang hijau. Buka run-nya, lalu di bagian **Artifacts** unduh `tony-tony-chinese-apk`.
4. Unzip, kirim `app-debug.apk` ke HP, buka, izinkan "Install dari sumber tidak dikenal", lalu install.

## Atau build sendiri di komputer
Syarat: Node 20+, JDK 21, Android Studio (SDK).
```
npm install
npm run build
npx cap add android
npx capacitor-assets generate --android
npx cap sync android
npx cap open android      # lalu Build > Build APK(s) di Android Studio
```

## Yang perlu diketahui
- **Tutor AI:** kunci API Gemini tidak ditanam di APK (supaya aman). Saat pertama membuka tab Tutor AI, tempel kunci milikmu (gratis di aistudio.google.com). Kunci disimpan di perangkat. Tombol 🔑 untuk menggantinya.
- **Suara Mandarin:** memakai Text-to-Speech Android. Pasang "Google Text-to-Speech" dan unduh data bahasa Mandarin (Pengaturan -> Bahasa -> Output text-to-speech).
- **APK debug** cukup untuk dipakai sendiri atau dibagikan. Untuk Google Play perlu build release yang ditandatangani (AAB).
- Ubah isi aplikasi di `src/index.html`, lalu `npm run build` (atau push ke GitHub lagi).
- ID aplikasi: `id.tonytony.chinese` (ubah di `capacitor.config.json` bila perlu).
