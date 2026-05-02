const SawitDB = require('@wowoengine/sawitdb');
const path = require('path');
const bcrypt = require('bcryptjs');

// Database file path
const dbPath = path.join(__dirname, '..', 'data', 'taskflow.sawit');

// Create SawitDB instance (local database)
const db = new SawitDB(dbPath);

// Database initialization
async function initializeDatabase() {
  try {
    console.log('📡 Initializing SawitDB local database');
    console.log(`📂 Database file: ${dbPath}`);

    // Database is ready to use (no connection needed for local)
    console.log('✅ Database ready');

    // Create tables
    await createTables();

    // Seed admin user
    await seedAdminUser();

    return db;
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    throw error;
  }
}

// Create all required tables
async function createTables() {
  const tables = [
    // Users table
    {
      name: 'users',
      query: `LAHAN users`
    },
    // Workspaces table
    {
      name: 'workspaces',
      query: `LAHAN workspaces`
    },
    // Workspace members table
    {
      name: 'workspace_members',
      query: `LAHAN workspace_members`
    },
    // Projects table
    {
      name: 'projects',
      query: `LAHAN projects`
    },
    // Tasks table
    {
      name: 'tasks',
      query: `LAHAN tasks`
    },
    // Task comments table
    {
      name: 'task_comments',
      query: `LAHAN task_comments`
    },
    // Activity log table
    {
      name: 'activity_logs',
      query: `LAHAN activity_logs`
    }
  ];

  for (const table of tables) {
    try {
      await db.query(table.query);
      console.log(`✅ Table '${table.name}' created`);

      // Create indexes for better performance
      if (table.name === 'users') {
        try {
          await db.query(`INDEKS users PADA email`);
        } catch (e) {
          // Index might already exist
        }
      } else if (table.name === 'tasks') {
        try {
          await db.query(`INDEKS tasks PADA project_id`);
          await db.query(`INDEKS tasks PADA status`);
        } catch (e) {
          // Indexes might already exist
        }
      } else if (table.name === 'projects') {
        try {
          await db.query(`INDEKS projects PADA workspace_id`);
        } catch (e) {
          // Index might already exist
        }
      }
    } catch (error) {
      if (error.message && error.message.includes('already exists')) {
        console.log(`ℹ️  Table '${table.name}' already exists`);
      } else {
        console.error(`❌ Error creating table '${table.name}':`, error.message);
      }
    }
  }
}

// Seed admin user
async function seedAdminUser() {
  try {
    const adminEmail = 'admin@taskflow.com';
    const adminPassword = 'admin';

    const users = await db.query(`PANEN * DARI users DIMANA email = '${adminEmail}'`);

    if (!users || users.length === 0) {
      console.log('🌱 Seeding admin user...');
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      const userId = 1000;

      await db.query(`TANAM KE users (id, name, email, password, role, avatar, created_at, updated_at) 
        BIBIT (${userId}, 'Administrator', '${adminEmail}', '${hashedPassword}', 'admin', '', ${Date.now()}, ${Date.now()})`);
      console.log('✅ Admin user created (admin@taskflow.com / admin)');
    } else {
      console.log('ℹ️ Admin user already exists');
    }
  } catch (error) {
    console.error('❌ Error seeding admin user:', error);
  }
}

// Get database client
function getClient() {
  return db;
}

// Close database connection
async function closeDatabase() {
  try {
    // SawitDB local doesn't need explicit close, but we can flush if needed
    console.log('🔌 Database operations completed');
  } catch (error) {
    console.error('❌ Error closing database:', error);
  }
}

module.exports = {
  initializeDatabase,
  getClient,
  closeDatabase
};
