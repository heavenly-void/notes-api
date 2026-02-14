# NOTES API

API sederhana untuk membuat, membaca, mengupdate dan menghapus catatan (notes). mini project ini dibuat untuk belajar ulang**Node.js** dan **Express** 

## FITUR

- Tambah catatan baru
- Lihat semua catatan
- Lihat catatan berdasarkan ID
- Update catatan
- Hapus catatan

## TEKNOLOGI 

- Node.js
- Express
- nodemon
- dotenv
- uuid

## Struktur Folder

```
notes-api/
├─ index.js          # File utama server
├─ routes/
│   └─ notes.js      # Route untuk notes
├─ controller/
│   └─ notes.controller.js      # Controller untuk notes
├─ utils/
│   └─ fs.js      # Utils FileSystem untuk notes
├─ data/
│   └─ notes.json    # Simpan data sementara
└─ package.json
```

## Contoh Endpoint
- GET /notes – Ambil semua catatan
- GET /notes/:id – Ambil catatan berdasarkan ID
- POST /notes – Tambah catatan baru
``` json
{
  "title": "Belajar Express",
  "content": "Membuat API sederhana"
}
```
- PUT /notes/:id – Update catatan
``` json
{
  "title": "Belajar Express JS",
  "content": "Update API notes"
}
```
- DELETE /notes/:id – Hapus catatan
