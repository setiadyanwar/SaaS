# Floo SaaS - Database Schema (SawitDB)

## Database Information
- **Database Type**: SawitDB (Local NoSQL-like Database)
- **File Location**: `./data/taskflow.sawit`
- **Language**: Bahasa Indonesia SQL-like syntax
- **Admin User**: `admin@taskflow.com` / `admin`

---

## 📋 Table Structures

### 1. **users** (Pengguna)
Menyimpan informasi pengguna sistem.

**Columns**:
```
- id (INTEGER, PRIMARY KEY)
- name (STRING) - Nama lengkap user
- email (STRING, UNIQUE, INDEXED) - Email untuk login
- password (STRING) - Hashed password (bcrypt)
- role (STRING) - Role: 'admin', 'user', 'guest'
- avatar (STRING) - URL avatar/foto profil
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

**Index**: `email` (untuk performa login)

**Sample Data**:
```javascript
{
  id: 1000,
  name: "Administrator",
  email: "admin@taskflow.com",
  password: "$2a$10$...", // hashed "admin"
  role: "admin",
  avatar: "",
  created_at: 1737028800000,
  updated_at: 1737028800000
}
```

---

### 2. **workspaces** (Workspace/Ruang Kerja)
Menyimpan workspace untuk organisasi/tim.

**Columns**:
```
- id (INTEGER, PRIMARY KEY)
- name (STRING) - Nama workspace
- description (TEXT) - Deskripsi workspace
- owner_id (INTEGER) - Foreign key ke users.id
- settings (JSON) - Pengaturan workspace
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

**Sample Data**:
```javascript
{
  id: 1,
  name: "Floo Corporate",
  description: "Main company workspace",
  owner_id: 1000,
  settings: {
    theme: "light",
    notifications: true
  },
  created_at: 1737028800000,
  updated_at: 1737028800000
}
```

---

### 3. **workspace_members** (Anggota Workspace)
Relasi many-to-many antara users dan workspaces.

**Columns**:
```
- id (INTEGER, PRIMARY KEY)
- workspace_id (INTEGER) - Foreign key ke workspaces.id
- user_id (INTEGER) - Foreign key ke users.id
- role (STRING) - Role dalam workspace: 'owner', 'admin', 'member', 'guest'
- joined_at (TIMESTAMP)
```

**Sample Data**:
```javascript
{
  id: 1,
  workspace_id: 1,
  user_id: 1000,
  role: "owner",
  joined_at: 1737028800000
}
```

---

### 4. **projects** (Proyek)
Menyimpan proyek dalam workspace.

**Columns**:
```
- id (INTEGER, PRIMARY KEY)
- workspace_id (INTEGER, INDEXED) - Foreign key ke workspaces.id
- name (STRING) - Nama project
- description (TEXT) - Deskripsi project
- category (STRING) - Kategori: 'Design', 'Engineering', 'Business', dll
- status (STRING) - Status: 'Active', 'On Hold', 'Completed', 'Archived'
- progress (INTEGER) - Progress 0-100%
- start_date (TIMESTAMP)
- end_date (TIMESTAMP)
- created_by (INTEGER) - Foreign key ke users.id
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

**Index**: `workspace_id` (untuk query per workspace)

**Sample Data**:
```javascript
{
  id: 1,
  workspace_id: 1,
  name: "Floo Branding",
  description: "Standardize our brand across all global platforms.",
  category: "Design",
  status: "Active",
  progress: 75,
  start_date: 1735689600000,
  end_date: 1740873600000,
  created_by: 1000,
  created_at: 1737028800000,
  updated_at: 1737028800000
}
```

---

### 5. **tasks** (Tugas/Task)
Menyimpan task dalam project.

**Columns**:
```
- id (INTEGER, PRIMARY KEY)
- project_id (INTEGER, INDEXED) - Foreign key ke projects.id
- title (STRING) - Judul task
- description (TEXT) - Deskripsi detail task
- status (STRING, INDEXED) - Status: 'todo', 'in-progress', 'review', 'completed'
- priority (STRING) - Priority: 'Low', 'Medium', 'High'
- assignee_id (INTEGER) - Foreign key ke users.id (yang ditugaskan)
- reporter_id (INTEGER) - Foreign key ke users.id (yang membuat)
- due_date (TIMESTAMP) - Deadline
- tags (JSON) - Array tags
- attachments (JSON) - Array file attachments
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

**Indexes**: 
- `project_id` (untuk query per project)
- `status` (untuk Kanban board filtering)

**Sample Data**:
```javascript
{
  id: 1,
  project_id: 1,
  title: "Design System Migration",
  description: "Migrate from old design system to new Floo design tokens",
  status: "todo",
  priority: "High",
  assignee_id: 1000,
  reporter_id: 1000,
  due_date: 1738233600000,
  tags: ["design", "urgent"],
  attachments: [],
  created_at: 1737028800000,
  updated_at: 1737028800000
}
```

---

### 6. **task_comments** (Komentar Task)
Menyimpan komentar pada task.

**Columns**:
```
- id (INTEGER, PRIMARY KEY)
- task_id (INTEGER) - Foreign key ke tasks.id
- user_id (INTEGER) - Foreign key ke users.id
- comment (TEXT) - Isi komentar
- attachments (JSON) - Array file attachments
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

**Sample Data**:
```javascript
{
  id: 1,
  task_id: 1,
  user_id: 1000,
  comment: "Started working on the color palette migration",
  attachments: [],
  created_at: 1737028800000,
  updated_at: 1737028800000
}
```

---

### 7. **activity_logs** (Log Aktivitas)
Menyimpan log aktivitas untuk audit trail.

**Columns**:
```
- id (INTEGER, PRIMARY KEY)
- user_id (INTEGER) - Foreign key ke users.id
- workspace_id (INTEGER) - Foreign key ke workspaces.id
- action (STRING) - Jenis aksi: 'create', 'update', 'delete', 'login', dll
- entity_type (STRING) - Tipe entitas: 'task', 'project', 'user', dll
- entity_id (INTEGER) - ID entitas yang diakses
- details (JSON) - Detail perubahan
- ip_address (STRING) - IP address user
- user_agent (STRING) - Browser/device info
- created_at (TIMESTAMP)
```

**Sample Data**:
```javascript
{
  id: 1,
  user_id: 1000,
  workspace_id: 1,
  action: "create",
  entity_type: "task",
  entity_id: 1,
  details: {
    title: "Design System Migration",
    status: "todo"
  },
  ip_address: "127.0.0.1",
  user_agent: "Mozilla/5.0...",
  created_at: 1737028800000
}
```

---

## 🔗 Relationships (Entity Relationship)

```
users (1) ──< (N) workspace_members (N) >── (1) workspaces
                                                    │
                                                    │ (1)
                                                    │
                                                    ▼
                                              projects (N)
                                                    │
                                                    │ (1)
                                                    │
                                                    ▼
                                                tasks (N)
                                                    │
                                                    │ (1)
                                                    │
                                                    ▼
                                            task_comments (N)

users (1) ──< (N) activity_logs
```

---

## 🔍 SawitDB Query Examples

### Create Table (LAHAN)
```sql
LAHAN users
```

### Create Index (INDEKS)
```sql
INDEKS users PADA email
```

### Insert Data (TANAM)
```sql
TANAM KE users (id, name, email, password, role, created_at, updated_at)
BIBIT (1000, 'Admin', 'admin@floo.app', 'hashed_pass', 'admin', 1737028800000, 1737028800000)
```

### Select Data (PANEN)
```sql
PANEN * DARI users DIMANA email = 'admin@floo.app'
```

### Update Data (PUPUK)
```sql
PUPUK users ATUR name = 'New Name' DIMANA id = 1000
```

### Delete Data (CABUT)
```sql
CABUT DARI users DIMANA id = 1000
```

---

## 🚀 Initialization Process

1. **Database File Creation**: `./data/taskflow.sawit` dibuat otomatis
2. **Table Creation**: Semua 7 tabel dibuat dengan perintah `LAHAN`
3. **Index Creation**: Index dibuat untuk performa query
4. **Admin Seeding**: User admin default di-seed otomatis
5. **Ready to Use**: Database siap digunakan

---

## 📝 Notes

- **SawitDB** adalah database lokal berbasis file (seperti SQLite)
- Menggunakan **syntax Bahasa Indonesia** untuk query
- **Auto-increment ID** dihandle oleh SawitDB
- **JSON fields** didukung untuk data kompleks (settings, tags, attachments)
- **Timestamps** menggunakan Unix timestamp (milliseconds)
- **Password** di-hash menggunakan bcrypt (10 rounds)

---

## 🔐 Security Features

1. **Password Hashing**: bcrypt dengan 10 rounds
2. **Session Management**: Express-session dengan secret key
3. **Role-Based Access**: owner > admin > member > guest
4. **Activity Logging**: Semua aksi penting dicatat
5. **Input Validation**: Middleware untuk validasi data

---

## 📊 Current Status

✅ Database initialized
✅ Tables created
✅ Indexes created
✅ Admin user seeded
✅ Ready for production use

**Admin Credentials**:
- Email: `admin@taskflow.com`
- Password: `admin`
