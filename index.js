const app = require('./app');

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server Event Kampus berjalan di http://localhost:${PORT}`);
    console.log(`📚 API Documentation:`);
    console.log(`   GET  /api/events     - Mendapatkan semua event`);
    console.log(`   GET  /api/events/:id - Mendapatkan event by ID`);
    console.log(`   POST /api/events     - Membuat event baru`);
    console.log(`   PUT  /api/events/:id - Update event`);
    console.log(`   DELETE /api/events/:id - Hapus event`);
    console.log(`   POST /api/events/:id/register - Daftar event`);
});