// Simulasi middleware authentication sederhana
const isLogin = (req, res, next) => {
    // Untuk demo, kita anggap user sudah login
    req.user = {
        id: 1,
        name: "Demo User",
        email: "demo@kampus.ac.id",
        isAdmin: true
    };
    
    console.log('🔐 Middleware isLogin: User dianggap sudah login');
    next();
};

// Middleware untuk memeriksa apakah user adalah admin
const isAdmin = (req, res, next) => {
    if (req.user && req.user.isAdmin) {
        console.log('👨‍💼 Middleware isAdmin: User adalah admin');
        next();
    } else {
        res.status(403).json({
            success: false,
            message: '❌ Akses ditolak. Hanya admin yang bisa melakukan aksi ini.'
        });
    }
};

module.exports = {
    isLogin,
    isAdmin
};