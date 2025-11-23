// 👀 Database Watch Script
// Watches for model changes and automatically updates database
// Run: node scripts/watch-database.js

const chokidar = require('chokidar');
const { exec } = require('child_process');
const path = require('path');

console.log('👀 Watching database models for changes...');
console.log('');

const modelsPath = path.join(__dirname, '../models');
const watcher = chokidar.watch(`${modelsPath}/**/*.js`, {
  ignored: /node_modules/,
  persistent: true,
});

watcher.on('change', (filePath) => {
  console.log(`📝 Model changed: ${path.basename(filePath)}`);
  console.log('🔄 Updating database...');
  
  exec('node scripts/update-database.js', (error, stdout, stderr) => {
    if (error) {
      console.error('❌ Update failed:', error.message);
      return;
    }
    console.log(stdout);
    console.log('✅ Database updated!');
    console.log('');
  });
});

watcher.on('ready', () => {
  console.log('✅ Watching for changes...');
  console.log(`   Models directory: ${modelsPath}`);
  console.log('');
  console.log('💡 Edit any model file to trigger automatic update');
  console.log('   Press Ctrl+C to stop watching');
  console.log('');
});

watcher.on('error', (error) => {
  console.error('❌ Watcher error:', error);
});

