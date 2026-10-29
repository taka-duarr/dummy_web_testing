const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 4000;

// ==========================================
// BROWSER AUTO-REFRESH (LIVE RELOAD VIA SSE)
// ==========================================
let reloadClients = [];

app.get('/live-reload', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache, no-transform',
    'Connection': 'keep-alive',
    'Access-Control-Allow-Origin': '*'
  });
  reloadClients.push(res);
  req.on('close', () => {
    reloadClients = reloadClients.filter(c => c !== res);
  });
});

function notifyLiveReload() {
  reloadClients.forEach(res => {
    try {
      res.write('data: reload\n\n');
    } catch (e) {}
  });
}

// Watch HTML, CSS, JS files for changes and trigger browser auto-refresh
let reloadTimeout = null;
try {
  fs.watch(__dirname, { recursive: true }, (eventType, filename) => {
    if (!filename) return;
    const ext = path.extname(filename).toLowerCase();
    if (['.html', '.css', '.js'].includes(ext) && !filename.includes('node_modules')) {
      if (reloadTimeout) clearTimeout(reloadTimeout);
      reloadTimeout = setTimeout(() => {
        console.log(`⚡ [Auto-Refresh] Berkas diubah: ${filename} -> Me-refresh browser...`);
        notifyLiveReload();
      }, 150);
    }
  });
} catch (err) {
  console.warn('File watcher warning:', err.message);
}

// Serve static blog news files
app.use(express.static(path.join(__dirname)));

// Route fallbacks
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/artikel', (req, res) => {
  res.sendFile(path.join(__dirname, 'artikel.html'));
});

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`📰 [WEB BERITA DUMMY] Portal Beritajatim Testing di Port ${PORT}`);
  console.log(`🌐 Halaman Depan  : http://localhost:${PORT}/`);
  console.log(`📖 Artikel Berita : http://localhost:${PORT}/artikel.html`);
  console.log(`🔗 Terhubung ke Tracker Web 2 di http://localhost:3000`);
  console.log(`⚡ Auto-Refresh   : AKTIF (Browser me-refresh otomatis saat file disimpan)`);
  console.log(`====================================================`);
});
