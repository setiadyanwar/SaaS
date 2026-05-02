# 🗄️ Database Viewer - Cara Pakai

Tool CLI untuk melihat dan mengelola data di SawitDB.

## 📋 Quick Start

### 1. Lihat Ringkasan Database
```bash
npm run db:overview
```

Output:
```
📊 DATABASE OVERVIEW

============================================================
users                     : 1 record(s)
workspaces                : 0 record(s)
workspace_members         : 0 record(s)
projects                  : 0 record(s)
tasks                     : 0 record(s)
task_comments             : 0 record(s)
activity_logs             : 0 record(s)
============================================================
```

### 2. Lihat Semua Tabel
```bash
npm run db:view tables
```

### 3. Lihat Data dari Tabel Tertentu
```bash
npm run db:view show users
npm run db:view show projects
npm run db:view show tasks
```

Output akan ditampilkan dalam format tabel yang rapi dengan:
- ✅ Password di-hide untuk keamanan
- ✅ Timestamps diformat ke waktu lokal Indonesia
- ✅ Total jumlah record

### 4. Hitung Jumlah Record
```bash
npm run db:view count users
npm run db:view count tasks
```

### 5. Cari User Berdasarkan Email
```bash
npm run db:view user admin@taskflow.com
npm run db:view user john@example.com
```

Output:
```
✅ User ditemukan:

ID:         1000
Name:       Administrator
Email:      admin@taskflow.com
Role:       admin
Avatar:     N/A
Created:    16/01/2026 19:00:00
Updated:    16/01/2026 19:00:00
```

## 🎯 Semua Command

| Command | Deskripsi | Contoh |
|---------|-----------|--------|
| `tables` | List semua tabel | `npm run db:view tables` |
| `overview` | Ringkasan semua tabel | `npm run db:overview` |
| `show <table>` | Tampilkan data tabel | `npm run db:view show users` |
| `count <table>` | Hitung record | `npm run db:view count tasks` |
| `user <email>` | Cari user | `npm run db:view user admin@taskflow.com` |

## 📊 Daftar Tabel

1. **users** - Data pengguna
2. **workspaces** - Workspace/ruang kerja
3. **workspace_members** - Anggota workspace
4. **projects** - Proyek
5. **tasks** - Task/tugas
6. **task_comments** - Komentar task
7. **activity_logs** - Log aktivitas

## 💡 Tips

### Melihat Semua User
```bash
npm run db:view show users
```

### Melihat Semua Task dengan Status
```bash
npm run db:view show tasks
```

### Cek Apakah Admin User Sudah Ada
```bash
npm run db:view user admin@taskflow.com
```

### Melihat Activity Log
```bash
npm run db:view show activity_logs
```

## 🔒 Keamanan

- ✅ Password otomatis di-hide (ditampilkan sebagai `***HIDDEN***`)
- ✅ Command `clear` dinonaktifkan untuk mencegah penghapusan data tidak sengaja
- ✅ Timestamps diformat untuk readability

## 🚀 Advanced Usage

Jika ingin menggunakan command langsung tanpa npm:

```bash
node bin/db-viewer.js overview
node bin/db-viewer.js show users
node bin/db-viewer.js user admin@taskflow.com
```

## 📝 Contoh Output

### Show Users
```
🔍 Mengambil data dari tabel 'users'...

📊 Total: 1 record(s)

┌─────────┬──────┬─────────────────┬─────────────────────┬───────────────┬────────┬────────┬──────────────────────┬──────────────────────┐
│ (index) │  id  │      name       │        email        │   password    │  role  │ avatar │     created_at       │     updated_at       │
├─────────┼──────┼─────────────────┼─────────────────────┼───────────────┼────────┼────────┼──────────────────────┼──────────────────────┤
│    0    │ 1000 │ 'Administrator' │ 'admin@taskflow.com'│ '***HIDDEN***'│'admin' │   ''   │ '16/01/2026 19:00:00'│ '16/01/2026 19:00:00'│
└─────────┴──────┴─────────────────┴─────────────────────┴───────────────┴────────┴────────┴──────────────────────┴──────────────────────┘
```

### Overview
```
📊 DATABASE OVERVIEW

============================================================
users                     : 1 record(s)
workspaces                : 3 record(s)
workspace_members         : 5 record(s)
projects                  : 8 record(s)
tasks                     : 24 record(s)
task_comments             : 12 record(s)
activity_logs             : 156 record(s)
============================================================
```

## ❓ Troubleshooting

### Error: Cannot find module '@wowoengine/sawitdb'
```bash
npm install
```

### Error: Database file not found
Pastikan server sudah pernah dijalankan minimal 1x untuk inisialisasi database:
```bash
npm run dev:server
```

### Tabel kosong
Ini normal jika baru pertama kali setup. Hanya tabel `users` yang otomatis terisi dengan admin user.

## 🔗 Related Files

- **Database Config**: `config/database.js`
- **Database File**: `data/taskflow.sawit`
- **Schema Documentation**: `DATABASE_SCHEMA.md`
- **CLI Tool**: `bin/db-viewer.js`
