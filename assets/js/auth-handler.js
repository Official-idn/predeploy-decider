document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.tab-link');
    const forms = document.querySelectorAll('.auth-form');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Hapus kelas 'active' dari semua tab dan form
            tabs.forEach(item => item.classList.remove('active'));
            forms.forEach(form => form.classList.remove('active'));

            // Tambahkan 'active' ke tab yang diklik dan form yang sesuai
            tab.classList.add('active');
            document.getElementById(tab.dataset.tab).classList.add('active');
        });
    });

    // Placeholder untuk logika submit form
    const loginForm = document.getElementById('login');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Mencegah reload halaman
            console.log('Login attempt:', loginForm.querySelector('#login-email').value);
            // Simulasi login berhasil -> redirect ke dashboard
            alert('Simulasi Login berhasil! Mengalihkan ke dashboard...');
            window.location.href = 'dashboard.html'; // Ganti dengan halaman dashboard Anda
        });
    }

    const registerForm = document.getElementById('register');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            console.log('Register attempt:', registerForm.querySelector('#register-name').value);
            alert('Simulasi Pendaftaran berhasil! Silakan login.');
            // Logika untuk beralih ke tab login secara otomatis
            document.querySelector('.tab-link[data-tab="login"]').click();
        });
    }
});