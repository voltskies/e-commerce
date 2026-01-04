document.addEventListener('DOMContentLoaded', function() {
    
    // --- ELEMENT SELECTORS ---
    const loginForm = document.querySelector('#loginModal form');
    const myLearningSection = document.getElementById('my-learning');
    const authNav = document.getElementById('auth-nav');
    const registerButtons = document.querySelectorAll('.register-btn');

    // --- 1. LOGIKA STATUS LOGIN ---
    function checkLoginStatus() {
        const isLoggedIn = localStorage.getItem('isLoggedIn');

        if (isLoggedIn === 'true') {
            // Jika sudah login: Tampilkan My Learning, Ubah tombol Nav
            myLearningSection.style.display = 'block';
            authNav.innerHTML = `
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle text-info" href="#" role="button" data-bs-toggle="dropdown">
                        <i class="bi bi-person-check-fill"></i> User Aktif
                    </a>
                    <ul class="dropdown-menu dropdown-menu-end">
                        <li><a class="dropdown-item" href="#" id="logout-btn">Log Out</a></li>
                    </ul>
                </li>
            `;
            
            // Tambahkan event listener untuk logout
            document.getElementById('logout-btn').addEventListener('click', function() {
                localStorage.removeItem('isLoggedIn');
                window.location.reload(); // Refresh untuk reset tampilan
            });
        } else {
            // Jika belum login: Sembunyikan My Learning
            myLearningSection.style.display = 'none';
        }
    }

    // --- 2. LOGIKA FORM LOGIN ---
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simulasi login sukses
            localStorage.setItem('isLoggedIn', 'true');
            
            // Tutup modal bootstrap secara manual
            const modalElement = document.getElementById('loginModal');
            const modal = bootstrap.Modal.getInstance(modalElement);
            modal.hide();

            alert("Login Berhasil! Sekarang Anda bisa mengakses pembelajaran.");
            checkLoginStatus();
        });
    }

    // --- 3. PROTEKSI TOMBOL DAFTAR ---
    registerButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const isLoggedIn = localStorage.getItem('isLoggedIn');
            
            if (isLoggedIn !== 'true') {
                e.preventDefault();
                e.stopPropagation(); // Hentikan modal agar tidak muncul
                alert("Silakan Log In terlebih dahulu untuk mendaftar kursus!");
                
                // Opsional: Langsung buka modal login
                const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
                loginModal.show();
            }
        });
    });

    // --- 4. LOGIKA MODAL REGISTER (DARI CODE ASLI) ---
    const registerModal = document.getElementById('registerModal');
    if (registerModal) {
        registerModal.addEventListener('show.bs.modal', function (event) {
            const button = event.relatedTarget;
            if (!button || !button.classList.contains('register-btn')) return;

            const title = button.getAttribute('data-course-title');
            const price = button.getAttribute('data-course-price');
            
            registerModal.querySelector('#course-title-modal').textContent = title;
            registerModal.querySelector('#course-price-modal').textContent = new Intl.NumberFormat('id-ID', {
                style: 'currency', currency: 'IDR', minimumFractionDigits: 0
            }).format(price);
        });
    }

    // Jalankan pengecekan saat page load
    checkLoginStatus();
});