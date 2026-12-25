# Jom Repair! Bengkel Moto Simulator

Game 3D buka bengkel motosikal. Bermula dengan satu meja bawah pokok, sampai jadi pasaraya moto.

**Main di sini: https://jaziee03.github.io/jom-repair/**

- 15 motor dan 24 jenis sparepart, setiap satu ada cara baiki sendiri dalam 3D
- Mod Gambar untuk main cepat, atau mod Penuh dengan teka masalah dan tawar harga
- Beli stok, tetapkan harga, upah pekerja, naik taraf lima tahap kedai
- Radio Malaysia secara langsung dalam bengkel
- Boleh dimainkan tanpa internet selepas dibuka sekali (radio perlu internet)

## Install

- **Android:** muat turun [jom-repair.apk](jom-repair.apk), atau buka link dalam Chrome dan tekan **Install app**.
- **iPhone dan iPad:** buka link dalam Safari, tekan Kongsi, kemudian **Add to Home Screen**.

## Untuk pembangun

Dibina dengan Three.js r149, tanpa langkah build. Jalankan `python3 -m http.server` dalam folder ini dan buka `http://localhost:8000`.

| Fail | Isi |
|---|---|
| `js/data.js` | Motor, barang, harga, tahap kedai, pekerja |
| `js/parts.js`, `js/bike.js` | Model 3D barang dan motor |
| `js/world.js` | Kedai, alat dan persekitaran |
| `js/baiki.js` | Cara baiki setiap barang |
| `js/mudah.js` | Mod gambar dan skrin rehat |
| `js/radio.js` | Radio langsung |
| `js/bunyi.js` | Bunyi enjin, alat dan suasana |
| `js/game.js` | Pelanggan, ekonomi dan paparan |
| `sw.js` | Sokongan luar talian |

Nama motor dan kedai dalam game ini rekaan. Lesen bahan luar ada dalam `LESEN.txt`.
