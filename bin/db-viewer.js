#!/usr/bin/env node

/**
 * SawitDB CLI Tool - Database Viewer
 * Cara pakai: node bin/db-viewer.js [command] [table]
 * 
 * Commands:
 *   tables              - List semua tabel
 *   show <table>        - Tampilkan semua data dari tabel
 *   count <table>       - Hitung jumlah record di tabel
 *   user <email>        - Cari user berdasarkan email
 *   clear <table>       - Hapus semua data dari tabel (HATI-HATI!)
 */

const SawitDB = require('@wowoengine/sawitdb');
const path = require('path');

// Database path
const dbPath = path.join(__dirname, '..', 'data', 'taskflow.sawit');
const db = new SawitDB(dbPath);

// Daftar tabel yang ada
const TABLES = [
    'users',
    'workspaces',
    'workspace_members',
    'projects',
    'tasks',
    'task_comments',
    'activity_logs'
];

// Helper function untuk format output
function formatTable(data) {
    if (!data || data.length === 0) {
        console.log('📭 Tidak ada data');
        return;
    }

    console.log(`\n📊 Total: ${data.length} record(s)\n`);
    console.table(data);
}

// Helper function untuk format timestamp
function formatDate(timestamp) {
    if (!timestamp) return 'N/A';
    return new Date(timestamp).toLocaleString('id-ID');
}

// Command handlers
async function listTables() {
    console.log('\n📋 Daftar Tabel di Database:\n');
    TABLES.forEach((table, index) => {
        console.log(`${index + 1}. ${table}`);
    });
    console.log('');
}

async function showTable(tableName) {
    if (!TABLES.includes(tableName)) {
        console.error(`❌ Tabel '${tableName}' tidak ditemukan!`);
        console.log('💡 Gunakan: node bin/db-viewer.js tables');
        return;
    }

    try {
        console.log(`\n🔍 Mengambil data dari tabel '${tableName}'...\n`);
        const data = await db.query(`PANEN * DARI ${tableName}`);

        // Format timestamps untuk readability
        if (data && data.length > 0) {
            const formatted = data.map(row => {
                const newRow = { ...row };
                if (newRow.created_at) newRow.created_at = formatDate(newRow.created_at);
                if (newRow.updated_at) newRow.updated_at = formatDate(newRow.updated_at);
                if (newRow.joined_at) newRow.joined_at = formatDate(newRow.joined_at);
                if (newRow.due_date) newRow.due_date = formatDate(newRow.due_date);
                if (newRow.start_date) newRow.start_date = formatDate(newRow.start_date);
                if (newRow.end_date) newRow.end_date = formatDate(newRow.end_date);

                // Hide password hash untuk security
                if (newRow.password) newRow.password = '***HIDDEN***';

                return newRow;
            });
            formatTable(formatted);
        } else {
            console.log('📭 Tabel kosong');
        }
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

async function countRecords(tableName) {
    if (!TABLES.includes(tableName)) {
        console.error(`❌ Tabel '${tableName}' tidak ditemukan!`);
        return;
    }

    try {
        const data = await db.query(`PANEN * DARI ${tableName}`);
        console.log(`\n📊 Tabel '${tableName}': ${data ? data.length : 0} record(s)\n`);
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

async function findUser(email) {
    try {
        console.log(`\n🔍 Mencari user dengan email: ${email}\n`);
        const users = await db.query(`PANEN * DARI users DIMANA email = '${email}'`);

        if (users && users.length > 0) {
            const user = users[0];
            console.log('✅ User ditemukan:\n');
            console.log(`ID:         ${user.id}`);
            console.log(`Name:       ${user.name}`);
            console.log(`Email:      ${user.email}`);
            console.log(`Role:       ${user.role}`);
            console.log(`Avatar:     ${user.avatar || 'N/A'}`);
            console.log(`Created:    ${formatDate(user.created_at)}`);
            console.log(`Updated:    ${formatDate(user.updated_at)}`);
            console.log('');
        } else {
            console.log('❌ User tidak ditemukan\n');
        }
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

async function clearTable(tableName) {
    if (!TABLES.includes(tableName)) {
        console.error(`❌ Tabel '${tableName}' tidak ditemukan!`);
        return;
    }

    console.log(`\n⚠️  PERINGATAN: Anda akan menghapus SEMUA data dari tabel '${tableName}'!`);
    console.log('⚠️  Aksi ini TIDAK BISA di-undo!\n');

    // Untuk safety, tidak auto-execute. User harus uncomment di code.
    console.log('💡 Untuk keamanan, fitur ini dinonaktifkan.');
    console.log('💡 Jika benar-benar perlu, edit file bin/db-viewer.js\n');

    // Uncomment baris di bawah untuk enable clear function
    // try {
    //   await db.query(`CABUT DARI ${tableName}`);
    //   console.log(`✅ Semua data dari tabel '${tableName}' berhasil dihapus\n`);
    // } catch (error) {
    //   console.error('❌ Error:', error.message);
    // }
}

async function showAllData() {
    console.log('\n📊 DATABASE OVERVIEW\n');
    console.log('='.repeat(60));

    for (const table of TABLES) {
        try {
            const data = await db.query(`PANEN * DARI ${table}`);
            const count = data ? data.length : 0;
            console.log(`${table.padEnd(25)} : ${count} record(s)`);
        } catch (error) {
            console.log(`${table.padEnd(25)} : Error`);
        }
    }

    console.log('='.repeat(60));
    console.log('');
}

// Main CLI handler
async function main() {
    const args = process.argv.slice(2);
    const command = args[0];
    const param = args[1];

    console.log('\n🗄️  SawitDB Viewer - Floo SaaS\n');

    if (!command) {
        console.log('📖 Cara Pakai:');
        console.log('  node bin/db-viewer.js tables              - List semua tabel');
        console.log('  node bin/db-viewer.js overview            - Ringkasan semua tabel');
        console.log('  node bin/db-viewer.js show <table>        - Tampilkan data tabel');
        console.log('  node bin/db-viewer.js count <table>       - Hitung record');
        console.log('  node bin/db-viewer.js user <email>        - Cari user');
        console.log('');
        console.log('📋 Contoh:');
        console.log('  node bin/db-viewer.js show users');
        console.log('  node bin/db-viewer.js user admin@taskflow.com');
        console.log('  node bin/db-viewer.js overview');
        console.log('');
        return;
    }

    switch (command.toLowerCase()) {
        case 'tables':
            await listTables();
            break;

        case 'overview':
            await showAllData();
            break;

        case 'show':
            if (!param) {
                console.error('❌ Nama tabel diperlukan!');
                console.log('💡 Contoh: node bin/db-viewer.js show users\n');
                return;
            }
            await showTable(param);
            break;

        case 'count':
            if (!param) {
                console.error('❌ Nama tabel diperlukan!');
                return;
            }
            await countRecords(param);
            break;

        case 'user':
            if (!param) {
                console.error('❌ Email diperlukan!');
                console.log('💡 Contoh: node bin/db-viewer.js user admin@taskflow.com\n');
                return;
            }
            await findUser(param);
            break;

        case 'clear':
            if (!param) {
                console.error('❌ Nama tabel diperlukan!');
                return;
            }
            await clearTable(param);
            break;

        default:
            console.error(`❌ Command '${command}' tidak dikenali!`);
            console.log('💡 Gunakan: node bin/db-viewer.js (tanpa parameter) untuk help\n');
    }
}

// Run CLI
main().catch(error => {
    console.error('\n❌ Fatal Error:', error.message);
    process.exit(1);
});
