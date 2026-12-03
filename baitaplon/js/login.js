document.addEventListener("DOMContentLoaded", () => {
    // 1. CHUYỂN TAB ĐĂNG NHẬP / ĐĂNG KÝ
    const authTabBtns = document.querySelectorAll('.auth-tabs .tab-btn');
    const authTabContents = document.querySelectorAll('.auth-container .tab-content');
    if (authTabBtns.length > 0) {
        authTabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const targetTab = this.getAttribute('data-tab');
                authTabBtns.forEach(b => b.classList.remove('active'));
                authTabContents.forEach(c => c.classList.remove('active'));
                this.classList.add('active');
                if (targetTab === 'login') {
                    document.getElementById('loginTab').classList.add('active');
                } else if (targetTab === 'register') {
                    document.getElementById('registerTab').classList.add('active');
                }
            });
        });
    }
    // 2. XỬ LÝ SUBMIT FORM GIẢ LẬP
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Đăng nhập thành công!");
        });
    }
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Đăng ký tài khoản thành công!");
        });
    }
});