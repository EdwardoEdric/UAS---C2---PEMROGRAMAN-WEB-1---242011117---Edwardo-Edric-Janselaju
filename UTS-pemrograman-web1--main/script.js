// ========== FUNGSI UTILITAS ==========

// Fungsi untuk validasi email
function validasiEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Fungsi untuk validasi password
function validasiPassword(password) {
    return password.length >= 6;
}

// ========== FUNGSI PENYIMPANAN DATA ==========

// Ambil semua users dari localStorage
function getAllUsers() {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
}

// Simpan users ke localStorage
function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

// Ambil user yang sedang login
function getCurrentUser() {
    return localStorage.getItem('currentUser') ? JSON.parse(localStorage.getItem('currentUser')) : null;
}

// Simpan user yang sedang login
function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

// Hapus user yang sedang login
function clearCurrentUser() {
    localStorage.removeItem('currentUser');
}

// ========== HALAMAN REGISTER ==========

// Jika berada di halaman register
if (document.getElementById('formRegister')) {
    document.getElementById('formRegister').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nama = document.getElementById('nama').value.trim();
        const email = document.getElementById('email').value.trim();
        const nomor_telepon = document.getElementById('nomor_telepon').value.trim();
        const alamat = document.getElementById('alamat').value.trim();
        const password = document.getElementById('password').value;
        const konfirmasi_password = document.getElementById('konfirmasi_password').value;
        const pesanElement = document.getElementById('pesan');
        
        // Validasi
        if (!nama || !email || !nomor_telepon || !alamat || !password || !konfirmasi_password) {
            pesanElement.textContent = 'Semua field harus diisi!';
            pesanElement.className = 'pesan error';
            return;
        }
        
        if (!validasiEmail(email)) {
            pesanElement.textContent = 'Format email tidak valid!';
            pesanElement.className = 'pesan error';
            return;
        }
        
        if (!validasiPassword(password)) {
            pesanElement.textContent = 'Password minimal 6 karakter!';
            pesanElement.className = 'pesan error';
            return;
        }
        
        if (password !== konfirmasi_password) {
            pesanElement.textContent = 'Password dan konfirmasi password tidak cocok!';
            pesanElement.className = 'pesan error';
            return;
        }
        
        // Cek email sudah terdaftar
        const users = getAllUsers();
        if (users.some(u => u.email === email)) {
            pesanElement.textContent = 'Email sudah terdaftar!';
            pesanElement.className = 'pesan error';
            return;
        }
        
        // Simpan user baru
        const newUser = {
            id: Date.now(),
            nama: nama,
            email: email,
            nomor_telepon: nomor_telepon,
            alamat: alamat,
            password: password,
            terdaftar: new Date().toLocaleDateString('id-ID')
        };
        
        users.push(newUser);
        saveUsers(users);
        
        // Set user sebagai yang sedang login
        setCurrentUser(newUser);
        
        pesanElement.textContent = 'Pendaftaran berhasil! Mengalihkan ke profil...';
        pesanElement.className = 'pesan success';
        
        setTimeout(() => {
            window.location.href = 'profil.html';
        }, 2000);
        
        // Reset form
        document.getElementById('formRegister').reset();
    });
}

// ========== HALAMAN PROFIL ==========

// Fungsi untuk toggle mode edit
function toggleEditMode() {
    const profilInfo = document.querySelector('.profil-info');
    const formEdit = document.getElementById('form-edit');
    
    if (profilInfo && formEdit) {
        profilInfo.style.display = profilInfo.style.display === 'none' ? 'block' : 'none';
        formEdit.style.display = formEdit.style.display === 'none' ? 'block' : 'none';
    }
}

// Fungsi untuk logout
function logout() {
    if (confirm('Apakah Anda yakin ingin logout?')) {
        clearCurrentUser();
        window.location.href = 'profil.html';
    }
}

// Jika berada di halaman profil
if (document.getElementById('profil-content')) {
    const currentUser = getCurrentUser();
    const belumLoginDiv = document.getElementById('belum-login');
    const profilContent = document.getElementById('profil-content');
    const profilData = document.getElementById('profil-data');
    
    if (currentUser) {
        belumLoginDiv.style.display = 'none';
        profilContent.style.display = 'block';
        
        // Tampilkan data profil
        profilData.innerHTML = `
            <div class="profil-item">
                <label>Nama Lengkap:</label>
                <p>${currentUser.nama}</p>
            </div>
            <div class="profil-item">
                <label>Email:</label>
                <p>${currentUser.email}</p>
            </div>
            <div class="profil-item">
                <label>Nomor Telepon:</label>
                <p>${currentUser.nomor_telepon}</p>
            </div>
            <div class="profil-item">
                <label>Alamat:</label>
                <p>${currentUser.alamat}</p>
            </div>
            <div class="profil-item">
                <label>Terdaftar Sejak:</label>
                <p>${currentUser.terdaftar}</p>
            </div>
        `;
        
        // Isi form edit dengan data current user
        document.getElementById('edit-nama').value = currentUser.nama;
        document.getElementById('edit-email').value = currentUser.email;
        document.getElementById('edit-nomor_telepon').value = currentUser.nomor_telepon;
        document.getElementById('edit-alamat').value = currentUser.alamat;
        
        // Handle submit form edit
        document.getElementById('formEditProfil').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nama = document.getElementById('edit-nama').value.trim();
            const email = document.getElementById('edit-email').value.trim();
            const nomor_telepon = document.getElementById('edit-nomor_telepon').value.trim();
            const alamat = document.getElementById('edit-alamat').value.trim();
            const password = document.getElementById('edit-password').value;
            const konfirmasi_password = document.getElementById('edit-konfirmasi_password').value;
            const pesanElement = document.getElementById('pesan-edit');
            
            // Validasi
            if (!nama || !email || !nomor_telepon || !alamat) {
                pesanElement.textContent = 'Semua field (kecuali password) harus diisi!';
                pesanElement.className = 'pesan error';
                return;
            }
            
            if (!validasiEmail(email)) {
                pesanElement.textContent = 'Format email tidak valid!';
                pesanElement.className = 'pesan error';
                return;
            }
            
            // Validasi password jika ada yang diisi
            if (password || konfirmasi_password) {
                if (password !== konfirmasi_password) {
                    pesanElement.textContent = 'Password dan konfirmasi password tidak cocok!';
                    pesanElement.className = 'pesan error';
                    return;
                }
                
                if (!validasiPassword(password)) {
                    pesanElement.textContent = 'Password minimal 6 karakter!';
                    pesanElement.className = 'pesan error';
                    return;
                }
            }
            
            // Cek email sudah digunakan user lain
            const users = getAllUsers();
            const userExists = users.some(u => u.email === email && u.id !== currentUser.id);
            if (userExists) {
                pesanElement.textContent = 'Email sudah digunakan user lain!';
                pesanElement.className = 'pesan error';
                return;
            }
            
            // Update user
            const userIndex = users.findIndex(u => u.id === currentUser.id);
            if (userIndex !== -1) {
                users[userIndex].nama = nama;
                users[userIndex].email = email;
                users[userIndex].nomor_telepon = nomor_telepon;
                users[userIndex].alamat = alamat;
                
                if (password) {
                    users[userIndex].password = password;
                }
                
                saveUsers(users);
                
                // Update current user
                setCurrentUser(users[userIndex]);
                
                pesanElement.textContent = 'Profil berhasil diperbarui!';
                pesanElement.className = 'pesan success';
                
                setTimeout(() => {
                    toggleEditMode();
                    // Reload halaman untuk menampilkan data terbaru
                    window.location.reload();
                }, 1500);
            }
        });
        
    } else {
        belumLoginDiv.style.display = 'block';
        profilContent.style.display = 'none';
    }
}