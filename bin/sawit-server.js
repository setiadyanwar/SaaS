#!/usr/bin/env node

/**
 * SawitDB Server Launcher
 * This script starts the SawitDB database server
 */

require('dotenv').config();
const { spawn } = require('child_process');
const path = require('path');

const PORT = process.env.SAWIT_PORT || 7878;
const HOST = process.env.SAWIT_HOST || '0.0.0.0';
const DATA_DIR = process.env.SAWIT_DATA_DIR || './data';

console.log('╔════════════════════════════════════════════════╗');
console.log('║       🌾 SawitDB Server Launcher              ║');
console.log('╠════════════════════════════════════════════════╣');
console.log(`║  Host: ${HOST.padEnd(39)} ║`);
console.log(`║  Port: ${String(PORT).padEnd(39)} ║`);
console.log(`║  Data Directory: ${DATA_DIR.padEnd(29)} ║`);
console.log('╚════════════════════════════════════════════════╝');
console.log('');

// Note: This is a placeholder launcher
// In production, you would install @wowoengine/sawitdb globally
// and use the sawit-server command directly

console.log('📝 Instructions to start SawitDB Server:');
console.log('');
console.log('1. Install SawitDB globally (if not installed):');
console.log('   npm install -g @wowoengine/sawitdb');
console.log('');
console.log('2. Start the server with:');
console.log(`   npx sawit-server --port ${PORT} --host ${HOST} --data ${DATA_DIR}`);
console.log('');
console.log('Or use the SawitDB CLI from node_modules:');
console.log(`   node node_modules/@wowoengine/sawitdb/bin/sawit-server.js --port ${PORT} --host ${HOST}`);
console.log('');

// Try to start the server if installed
try {
    const serverPath = path.join(__dirname, '..', 'node_modules', '@wowoengine', 'sawitdb', 'bin', 'sawit-server.js');
    const fs = require('fs');
    
    if (fs.existsSync(serverPath)) {
        console.log('✅ Found SawitDB installation, starting server...');
        console.log('');
        
        const server = spawn('node', [
            serverPath,
            '--port', PORT,
            '--host', HOST
        ], {
            stdio: 'inherit',
            shell: true
        });
        
        server.on('error', (err) => {
            console.error('❌ Failed to start SawitDB server:', err);
            process.exit(1);
        });
        
        server.on('close', (code) => {
            console.log(`SawitDB server exited with code ${code}`);
            process.exit(code);
        });
        
        // Handle graceful shutdown
        process.on('SIGTERM', () => {
            console.log('Shutting down SawitDB server...');
            server.kill('SIGTERM');
        });
        
        process.on('SIGINT', () => {
            console.log('Shutting down SawitDB server...');
            server.kill('SIGINT');
        });
    } else {
        console.log('⚠️  SawitDB not found in node_modules');
        console.log('   Please install it first: npm install');
    }
} catch (error) {
    console.error('❌ Error:', error.message);
}
