import React, { useState } from "react";

function EventList() {
  // State untuk autentikasi
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(true); // true: login, false: register
  const [user, setUser] = useState(null);
  
  // State untuk form login/register
  const [authForm, setAuthForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [events, setEvents] = useState([
    {
      id: 1,
      name: "Ulang Tahun ILMU KOMPUTER",
      date: "2025-11-12",
      time: "14:00",
      location: "Pendopo",
      category: "Academik",
      description: "Perayaan ulang tahun program studi Ilmu Komputer",
      isRegistered: false
    },
    {
      id: 2,
      name: "Lomba Website",
      date: "2025-11-18",
      time: "09:00",
      location: "Lab Komputer",
      category: "Kompetisi",
      description: "Kompetisi pembuatan website untuk mahasiswa",
      isRegistered: true
    },
    {
      id: 3,
      name: "Acara Pelantikan BEM",
      date: "2025-11-25",
      time: "10:00",
      location: "Gelanggan Mahasiswa",
      category: "Organisasi",
      description: "Upacara pelantikan pengurus BEM periode baru",
      isRegistered: false
    },
    {
      id: 4,
      name: "Acara Ulang Tahun kampus",
      date: "2025-09-10",
      time: "08:00",
      location: "Auditorium",
      category: "Institusi",
      description: "Perayaan hari jadi universitas",
      isRegistered: false
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [sortBy, setSortBy] = useState("date");
  const [showAddForm, setShowAddForm] = useState(false);
  
  // State untuk form tambah acara
  const [newEvent, setNewEvent] = useState({
    name: "",
    date: "",
    time: "10:00",
    location: "",
    category: "Academik",
    description: ""
  });

  // Handle input untuk form auth
  const handleAuthInputChange = (e) => {
    const { name, value } = e.target;
    setAuthForm(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // Handle login
  const handleLogin = (e) => {
    e.preventDefault();
    
    if (!authForm.email || !authForm.password) {
      alert("Harap isi email dan password!");
      return;
    }

    // Simulasi login berhasil
    const userData = {
      username: authForm.email.split('@')[0] || "User",
      email: authForm.email
    };
    
    setUser(userData);
    setIsLoggedIn(true);
    setAuthForm({
      username: "",
      email: "",
      password: "",
      confirmPassword: ""
    });
    alert("Login berhasil!");
  };

  // Handle register
  const handleRegister = (e) => {
    e.preventDefault();
    
    if (!authForm.username || !authForm.email || !authForm.password) {
      alert("Harap isi semua field!");
      return;
    }

    if (authForm.password !== authForm.confirmPassword) {
      alert("Password dan konfirmasi password tidak cocok!");
      return;
    }

    // Simulasi register berhasil
    const userData = {
      username: authForm.username,
      email: authForm.email
    };
    
    setUser(userData);
    setIsLoggedIn(true);
    setAuthForm({
      username: "",
      email: "",
      password: "",
      confirmPassword: ""
    });
    alert("Registrasi berhasil!");
  };

  // Handle logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    alert("Logout berhasil!");
  };

  // Filter events berdasarkan pencarian dan kategori
  const filteredEvents = events
    .filter(event => 
      event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(event => 
      selectedCategory === "Semua" || event.category === selectedCategory
    )
    .sort((a, b) => {
      if (sortBy === "date") {
        return new Date(a.date) - new Date(b.date);
      } else if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });

  // Toggle status pendaftaran
  const toggleRegistration = (id) => {
    setEvents(events.map(event => 
      event.id === id ? { ...event, isRegistered: !event.isRegistered } : event
    ));
  };

  // Hapus event
  const deleteEvent = (id) => {
    setEvents(events.filter(event => event.id !== id));
  };

  // Handle input form tambah acara
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEvent(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // Tambah acara baru
  const addNewEvent = (e) => {
    e.preventDefault();
    
    if (!newEvent.name || !newEvent.date || !newEvent.location) {
      alert("Harap isi semua field yang wajib diisi!");
      return;
    }

    const event = {
      id: events.length > 0 ? Math.max(...events.map(e => e.id)) + 1 : 1,
      name: newEvent.name,
      date: newEvent.date,
      time: newEvent.time,
      location: newEvent.location,
      category: newEvent.category,
      description: newEvent.description,
      isRegistered: false
    };

    setEvents([...events, event]);
    
    // Reset form
    setNewEvent({
      name: "",
      date: "",
      time: "10:00",
      location: "",
      category: "Academik",
      description: ""
    });
    
    setShowAddForm(false);
    alert("Acara berhasil ditambahkan!");
  };

  // Format tanggal untuk display
  const formatDate = (dateString) => {
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  // Dapatkan kategori unik untuk filter
  const categories = ["Semua", ...new Set(events.map(event => event.category))];

  // Jika belum login, tampilkan form login/register
  if (!isLoggedIn) {
    return (
      <div style={{ 
        padding: "20px", 
        maxWidth: "400px", 
        margin: "50px auto",
        border: "3px solid #F4C2C2",
        borderRadius: "10px",
        backgroundColor: "white"
      }}>
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <h1 style={{ color: "#FF6B6B", marginBottom: "10px" }}>🎉 Event Kampus</h1>
          <p style={{ color: "#666" }}>Silakan login atau register untuk mengakses acara</p>
        </div>

        {/* Toggle antara Login dan Register */}
        <div style={{ 
          display: "flex", 
          marginBottom: "20px",
          border: "2px solid #F4C2C2",
          borderRadius: "8px",
          overflow: "hidden"
        }}>
          <button
            onClick={() => setShowLogin(true)}
            style={{
              flex: 1,
              padding: "12px",
              backgroundColor: showLogin ? "#FF6B6B" : "white",
              color: showLogin ? "white" : "#FF6B6B",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "16px"
            }}
          >
            Login
          </button>
          <button
            onClick={() => setShowLogin(false)}
            style={{
              flex: 1,
              padding: "12px",
              backgroundColor: !showLogin ? "#FF6B6B" : "white",
              color: !showLogin ? "white" : "#FF6B6B",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "16px"
            }}
          >
            Register
          </button>
        </div>

        {/* Form Login */}
        {showLogin ? (
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold", color: "#333" }}>
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={authForm.email}
                onChange={handleAuthInputChange}
                placeholder="Masukkan email"
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  border: "2px solid #F4C2C2",
                  borderRadius: "6px",
                  fontSize: "16px"
                }}
                required
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold", color: "#333" }}>
                Password *
              </label>
              <input
                type="password"
                name="password"
                value={authForm.password}
                onChange={handleAuthInputChange}
                placeholder="Masukkan password"
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  border: "2px solid #F4C2C2",
                  borderRadius: "6px",
                  fontSize: "16px"
                }}
                required
              />
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "12px",
                backgroundColor: "#FF6B6B",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "16px"
              }}
            >
              Login
            </button>
          </form>
        ) : (
          /* Form Register */
          <form onSubmit={handleRegister}>
            <div style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold", color: "#333" }}>
                Username *
              </label>
              <input
                type="text"
                name="username"
                value={authForm.username}
                onChange={handleAuthInputChange}
                placeholder="Masukkan username"
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  border: "2px solid #F4C2C2",
                  borderRadius: "6px",
                  fontSize: "16px"
                }}
                required
              />
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold", color: "#333" }}>
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={authForm.email}
                onChange={handleAuthInputChange}
                placeholder="Masukkan email"
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  border: "2px solid #F4C2C2",
                  borderRadius: "6px",
                  fontSize: "16px"
                }}
                required
              />
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold", color: "#333" }}>
                Password *
              </label>
              <input
                type="password"
                name="password"
                value={authForm.password}
                onChange={handleAuthInputChange}
                placeholder="Masukkan password"
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  border: "2px solid #F4C2C2",
                  borderRadius: "6px",
                  fontSize: "16px"
                }}
                required
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold", color: "#333" }}>
                Konfirmasi Password *
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={authForm.confirmPassword}
                onChange={handleAuthInputChange}
                placeholder="Konfirmasi password"
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  border: "2px solid #F4C2C2",
                  borderRadius: "6px",
                  fontSize: "16px"
                }}
                required
              />
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "12px",
                backgroundColor: "#FF6B6B",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "16px"
              }}
            >
              Register
            </button>
          </form>
        )}
      </div>
    );
  }

  // Jika sudah login, tampilkan halaman utama
  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      {/* Header dengan User Info dan Logout */}
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: "20px",
        flexWrap: "wrap",
        gap: "15px",
        padding: "15px",
        backgroundColor: "#FFF5F5",
        borderRadius: "8px",
        border: "2px solid #F4C2C2"
      }}>
        <div>
          <h1 style={{ 
            margin: 0, 
            color: "#FF6B6B",
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}>
             Event Kampus
          </h1>
          <p style={{ margin: "5px 0 0 0", color: "#666" }}>
            Selamat datang, <strong>{user?.username}</strong>! ({user?.email})
          </p>
        </div>
        
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <button
            onClick={handleLogout}
            style={{
              padding: "8px 16px",
              backgroundColor: "#6c757d",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Header dengan Tombol Tambah Acara */}
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: "20px",
        flexWrap: "wrap",
        gap: "15px"
      }}>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          style={{
            padding: "10px 20px",
            backgroundColor: "#FF6B6B",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "16px"
          }}
        >
          {showAddForm ? "✕ Tutup Form" : "➕ Tambah Acara Baru"}
        </button>

        <div style={{ 
          display: "flex", 
          gap: "15px",
          flexWrap: "wrap"
        }}>
          <div style={{
            padding: "10px 15px",
            backgroundColor: "#F4C2C2",
            borderRadius: "6px",
            fontWeight: "bold"
          }}>
            Total Acara: {filteredEvents.length}
          </div>
          <div style={{
            padding: "10px 15px",
            backgroundColor: "#C2F4C2",
            borderRadius: "6px",
            fontWeight: "bold"
          }}>
            Terdaftar: {events.filter(event => event.isRegistered).length}
          </div>
        </div>
      </div>

      {/* Form Tambah Acara Baru */}
      {showAddForm && (
        <div style={{
          border: "3px solid #FF6B6B",
          borderRadius: "8px",
          padding: "20px",
          marginBottom: "20px",
          backgroundColor: "#FFF5F5"
        }}>
          <h3 style={{ marginTop: 0, color: "#FF6B6B" }}>Tambah Acara Baru</h3>
          <form onSubmit={addNewEvent}>
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "1fr 1fr",
              gap: "15px",
              marginBottom: "15px"
            }}>
              <div>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
                  Nama Acara *
                </label>
                <input
                  type="text"
                  name="name"
                  value={newEvent.name}
                  onChange={handleInputChange}
                  placeholder="Masukkan nama acara"
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    border: "2px solid #F4C2C2",
                    borderRadius: "6px"
                  }}
                  required
                />
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
                  Kategori *
                </label>
                <select
                  name="category"
                  value={newEvent.category}
                  onChange={handleInputChange}
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    border: "2px solid #F4C2C2",
                    borderRadius: "6px",
                    backgroundColor: "white"
                  }}
                >
                  <option value="Academik">Academik</option>
                  <option value="Kompetisi">Kompetisi</option>
                  <option value="Organisasi">Organisasi</option>
                  <option value="Institusi">Institusi</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
                  Tanggal *
                </label>
                <input
                  type="date"
                  name="date"
                  value={newEvent.date}
                  onChange={handleInputChange}
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    border: "2px solid #F4C2C2",
                    borderRadius: "6px"
                  }}
                  required
                />
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
                  Waktu *
                </label>
                <input
                  type="time"
                  name="time"
                  value={newEvent.time}
                  onChange={handleInputChange}
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    border: "2px solid #F4C2C2",
                    borderRadius: "6px"
                  }}
                  required
                />
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
                  Lokasi *
                </label>
                <input
                  type="text"
                  name="location"
                  value={newEvent.location}
                  onChange={handleInputChange}
                  placeholder="Masukkan lokasi acara"
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    border: "2px solid #F4C2C2",
                    borderRadius: "6px"
                  }}
                  required
                />
              </div>
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
                Deskripsi Acara
              </label>
              <textarea
                name="description"
                value={newEvent.description}
                onChange={handleInputChange}
                placeholder="Masukkan deskripsi acara"
                rows="3"
                style={{
                  width: "100%",
                  padding: "8px 12px",
                  border: "2px solid #F4C2C2",
                  borderRadius: "6px",
                  resize: "vertical"
                }}
              />
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                type="submit"
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#FF6B6B",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                Simpan Acara
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#6c757d",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Fitur Pencarian dan Filter */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Cari acara..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "8px 12px",
            border: "2px solid #F4C2C2",
            borderRadius: "6px",
            flex: "1",
            minWidth: "200px"
          }}
        />
        
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            padding: "8px 12px",
            border: "2px solid #F4C2C2",
            borderRadius: "6px",
            backgroundColor: "white"
          }}
        >
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{
            padding: "8px 12px",
            border: "2px solid #F4C2C2",
            borderRadius: "6px",
            backgroundColor: "white"
          }}
        >
          <option value="date">Urutkan berdasarkan Tanggal</option>
          <option value="name">Urutkan berdasarkan Nama</option>
        </select>
      </div>

      {/* Daftar Event */}
      {filteredEvents.length === 0 ? (
        <div style={{ 
          textAlign: "center", 
          padding: "40px", 
          color: "#666",
          border: "2px dashed #F4C2C2",
          borderRadius: "8px"
        }}>
          {events.length === 0 ? "Belum ada acara. Tambah acara pertama!" : "Tidak ada acara yang sesuai dengan pencarian"}
        </div>
      ) : (
        filteredEvents.map((event) => (
          <div
            key={event.id}
            style={{
              border: "4px solid #F4C2C2",
              borderRadius: "8px",
              padding: "15px",
              marginBottom: "15px",
              backgroundColor: event.isRegistered ? "#F0F8FF" : "white",
              position: "relative"
            }}
          >
            {/* Badge Kategori */}
            <span
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                backgroundColor: "#F4C2C2",
                padding: "4px 8px",
                borderRadius: "12px",
                fontSize: "12px",
                fontWeight: "bold"
              }}
            >
              {event.category}
            </span>

            <h3 style={{ 
              margin: "0 0 10px 0", 
              color: "#333",
              paddingRight: "80px"
            }}>
              {event.name}
            </h3>
            
            <p style={{ margin: "5px 0", color: "#666" }}>
              <strong>📅 Tanggal:</strong> {formatDate(event.date)} | ⏰ {event.time}
            </p>
            
            <p style={{ margin: "5px 0", color: "#666" }}>
              <strong>📍 Lokasi:</strong> {event.location}
            </p>
            
            {event.description && (
              <p style={{ margin: "10px 0", color: "#555", fontStyle: "italic" }}>
                {event.description}
              </p>
            )}

            {/* Tombol Aksi */}
            <div style={{ 
              display: "flex", 
              gap: "10px", 
              marginTop: "15px",
              flexWrap: "wrap"
            }}>
              <button
                onClick={() => toggleRegistration(event.id)}
                style={{
                  padding: "8px 16px",
                  backgroundColor: event.isRegistered ? "#FF6B6B" : "#4CAF50",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                {event.isRegistered ? "Batalkan Pendaftaran" : "Daftar Acara"}
              </button>

              <button
                onClick={() => deleteEvent(event.id)}
                style={{
                  padding: "8px 16px",
                  backgroundColor: "#FF4444",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                Hapus Acara
              </button>

              {event.isRegistered && (
                <span
                  style={{
                    padding: "8px 16px",
                    backgroundColor: "#4CAF50",
                    color: "white",
                    borderRadius: "6px",
                    fontWeight: "bold",
                    fontSize: "14px"
                  }}
                >
                  ✓ Terdaftar
                </span>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default EventList;