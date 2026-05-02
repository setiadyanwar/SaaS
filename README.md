# 🚀 TaskFlow - SaaS Task Management Platform

Full-featured Task Management & Project Collaboration Platform built with **SawitDB** (Indonesian Database) and **Svelte**.

## ✨ Features

### Core Features (Implemented)
- ✅ **User Management** - Multi-tenant authentication with role-based access
- ✅ **Workspaces** - Create multiple workspaces and invite team members
- ✅ **Project Management** - Organize work into projects
- ✅ **Task Management** - Task creation and tracking
- ✅ **Dashboard** - Real-time analytics and activity tracking

### Coming Soon
- 🔄 **Kanban Board** - Drag-and-drop task management
- 🔄 **Advanced Analytics** - Custom reports and data exports
- 🔄 **Integrations** - Webhooks and API access
- 🔄 **Collaboration** - Real-time notifications and file attachments

## 🛠️ Tech Stack

- **Frontend**: Svelte 5 + Vite + Tailwind CSS v4
- **Backend**: Node.js + Express.js
- **Database**: [SawitDB](https://github.com/WowoEngine/SawitDB) - Agricultural Query Language
- **Authentication**: bcrypt + express-session
- **Routing**: svelte-spa-router

## 📋 Prerequisites

- Node.js v22.18.0 atau lebih tinggi
- npm atau yarn

## 📦 Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd SaaS
```

2. **Install dependencies**
```bash
npm install
```

## ▶️ Cara Menjalankan Project

### Development Mode (Recommended)

Untuk menjalankan aplikasi dalam mode development, buka **2 terminal terpisah**:

**Terminal 1 - Backend Server:**
```bash
npm run dev:server
```
✅ Backend akan running di: http://localhost:3000

**Terminal 2 - Frontend Vite Server:**
```bash
npm run dev
```
✅ Frontend akan running di: http://localhost:5173

**🌐 Buka browser:** http://localhost:5173/

### Production Mode

1. **Build frontend:**
```bash
npm run build
```

2. **Start production server:**
```bash
npm start
```

Aplikasi akan berjalan di: http://localhost:3000

## 📝 NPM Scripts

| Command | Deskripsi |
|---------|-----------|
| `npm run dev` | Menjalankan Vite dev server (frontend) di port 5173 |
| `npm run dev:server` | Menjalankan backend server dengan nodemon di port 3000 |
| `npm run build` | Build Svelte app untuk production |
| `npm run preview` | Preview production build |
| `npm start` | Menjalankan production server |

## 📁 Project Structure

```
SaaS/
├── src/                    # Svelte frontend
│   ├── components/        # Komponen reusable (Nav, Toast, dll)
│   ├── pages/            # Halaman aplikasi (Landing, Dashboard, dll)
│   ├── stores/           # State management (auth, data)
│   ├── lib/              # Utilities & API client
│   ├── App.svelte        # Root component
│   ├── main.js           # Entry point
│   └── app.css           # Global styles (Tailwind)
├── routes/                # Backend API routes
│   ├── auth.js           # Authentication endpoints
│   ├── workspaces.js     # Workspace management
│   ├── projects.js       # Project management
│   ├── tasks.js          # Task management
│   ├── analytics.js      # Analytics & dashboard
│   └── users.js          # User management
├── config/
│   └── database.js       # SawitDB configuration
├── middlewares/          # Express middlewares (auth, validation)
├── data/                 # Database file (taskflow.sawit)
├── server.js             # Backend server entry point
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS v4 configuration
└── package.json

```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user baru
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

### Workspaces
- `GET /api/workspaces` - List workspaces
- `POST /api/workspaces` - Create workspace
- `GET /api/workspaces/:id` - Get workspace detail
- `PUT /api/workspaces/:id` - Update workspace
- `DELETE /api/workspaces/:id` - Delete workspace

### Projects
- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project detail
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks
- `GET /api/tasks` - List tasks
- `POST /api/tasks` - Create task
- `GET /api/tasks/:id` - Get task detail
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/status` - Update task status

### Analytics
- `GET /api/analytics/dashboard` - Dashboard statistics

## 🔐 Security Features

- ✅ Bcrypt password hashing
- ✅ Session-based authentication
- ✅ Helmet.js security headers
- ✅ Rate limiting
- ✅ CORS configuration
- ✅ Input validation

## 🗄️ SawitDB - Agricultural Query Language

Project ini menggunakan **SawitDB** dengan sintaks bahasa Indonesia:

**Contoh Query:**

```javascript
// CREATE TABLE
LAHAN users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL
)

// INSERT
TANAM KE users (name, email) BIBIT ('John Doe', 'john@example.com')

// SELECT
PANEN * DARI users DIMANA email = 'john@example.com'

// UPDATE
PUPUK users TETAPKAN name = 'Jane Doe' DIMANA id = 1

// DELETE
GUSUR DARI users DIMANA id = 1
```

**Database File:** `data/taskflow.sawit`

## 🎨 Styling - Tailwind CSS v4

Project menggunakan **Tailwind CSS v4** dengan sintaks baru:

```css
/* app.css */
@import 'tailwindcss';
```

PostCSS Config:
```javascript
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```

## 🔧 Troubleshooting

### Port sudah digunakan
Jika port 3000 atau 5173 sudah digunakan:
- **Backend**: Edit `server.js` → ubah variable `PORT`
- **Frontend**: Edit `vite.config.js` → ubah `server.port`

### Database error
Pastikan folder `data/` ada dan memiliki write permission:
```bash
mkdir data
```

### Vite tidak running
Clear cache dan reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Module not found
Pastikan semua dependencies terinstall:
```bash
npm install
```

## 📚 Resources

- [SawitDB Documentation](https://github.com/WowoEngine/SawitDB)
- [Svelte Documentation](https://svelte.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Vite Documentation](https://vite.dev/)

## 📄 License

MIT

## 👨‍💻 Author

TaskFlow SaaS Platform - Powered by SawitDB & Svelte

// Insert data
TANAM KE users (name, email, role) BIBIT ('John Doe', 'john@example.com', 'admin')

// Select data
PANEN * DARI users DIMANA role = 'admin'

// Update data
PUPUK users DENGAN status='active' DIMANA id=1

// Delete data
GUSUR DARI users DIMANA id=99

// Or use standard SQL syntax
SELECT * FROM users WHERE role = 'admin'
```

## 🚀 Deployment

### Production Checklist
- [ ] Change SESSION_SECRET in .env
- [ ] Change SAWIT_AUTH credentials
- [ ] Set NODE_ENV=production
- [ ] Configure proper CORS origins
- [ ] Setup SSL/HTTPS
- [ ] Configure firewall rules
- [ ] Setup backup strategy for .sawit files

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🙏 Credits

- [SawitDB](https://github.com/WowoEngine/SawitDB) - The first Agricultural-Based Database
- [JokoUI](https://www.jokoui.web.id/) - Beautiful Tailwind CSS components
- Built with ❤️ for the Indonesian Developer Community

## 📞 Support

For issues and questions, please open an issue on GitHub.
