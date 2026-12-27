# Jom Repair! Bengkel Moto Simulator

Game 3D buka bengkel motosikal. Bermula dengan satu meja bawah pokok, sampai jadi pasaraya moto.

**Main di sini: https://jaziee03.github.io/jom-repair/**

- 15 motor rekaan dan 24 jenis sparepart, setiap satu ada cara baiki sendiri dalam 3D
- Mod Gambar untuk main cepat, atau mod Penuh dengan teka masalah dan tawar harga
- Beli stok, tetapkan harga, upah pekerja, naik taraf lima tahap kedai
- Duit boleh habis: pinjam bank, Pak Long atau Along, atau gulung tikar
- Lepas tahap 5, buka cawangan di tepi pantai, hentian lebuhraya dan tengah bandar
- Projek motor buruk: baiki motor karat, cat semula, jual atau pamer
- Pelanggan VIP, koleksi motor dan lencana
- Radio Malaysia secara langsung lepas beli radio kedai
- Kod simpanan untuk sambung main di telefon lain, dan papan juara
- App Android ambil versi baru sendiri bila ada internet
- Boleh dimainkan tanpa internet selepas dibuka sekali (radio dan papan juara perlu internet)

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
| `js/orang.js` | Orang: muka, rambut, baju dan gerak |
| `js/hias.js` | Kampung, haiwan, kereta lalu dan hiasan kedai |
| `js/kewangan.js` | Pilih mod, pinjaman, habis duit, tahap baru |
| `js/cawangan.js` | Empat tempat: angka, pekerja dan suasana 3D |
| `js/garaj.js` | Projek motor, VIP, koleksi, lencana, notis baru |
| `js/mudah.js` | Mod gambar dan skrin rehat |
| `js/radio.js` | Radio langsung |
| `js/bunyi.js` | Bunyi enjin, alat dan suasana |
| `js/awan.js` | Database: statistik, papan juara, kod simpanan |
| `urus/` | Halaman tuan punya, perlu log masuk |
| `js/game.js` | Pelanggan, ekonomi dan paparan |
| `sw.js` | Sokongan luar talian |

Statistik main disimpan dalam Firestore. Kunci Firebase dalam `js/awan.js` memang awam; data dijaga oleh security rules. Maklumat untuk player ada dalam `privasi.html`.

Nama motor dan kedai dalam game ini rekaan. Lesen bahan luar ada dalam `LESEN.txt`.
