const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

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
  console.log(`====================================================`);
});
