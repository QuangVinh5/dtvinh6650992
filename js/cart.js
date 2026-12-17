document.addEventListener("DOMContentLoaded", () => {
    // 1. CÁC HÀM XỬ LÝ LƯU TRỮ VÀ ĐỊNH DẠNG
    window.getCart = function() {
        return JSON.parse(localStorage.getItem('myPlantCart')) || [];
    };
    window.saveCart = function(cartArray) {
        localStorage.setItem('myPlantCart', JSON.stringify(cartArray));
    };
    window.formatVND = function(number) {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(number);
    };
    // 2. CẬP NHẬT SỐ LƯỢNG TRÊN ICON GIỎ HÀNG Ở HEADER
    window.updateCartIcon = function() {
        let cart = getCart();
        let totalItems = 0;
        cart.forEach(item => { totalItems += item.quantity; });
        const countEl = document.getElementById('cart-count');
        if (countEl) countEl.innerText = totalItems;
    };
    updateCartIcon();
    // TỰ ĐỘNG TÔ XANH ĐÚNG MỤC MENU ĐANG MỞ
    const navItems = document.querySelectorAll('.main-nav ul li');
    if (navItems.length > 0) {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const categoryParam = new URLSearchParams(window.location.search).get('category');

        const activeHref = (currentPage === 'shop.html' && categoryParam)
            ? `shop.html?category=${categoryParam}`
            : currentPage;

        navItems.forEach(li => {
            li.classList.remove('active');
            const link = li.querySelector('a');
            if (link && link.getAttribute('href') === activeHref) {
                li.classList.add('active');
            }
        });
    }
    // 3. XỬ LÝ SỰ KIỆN NÚT "THÊM VÀO GIỎ HÀNG"
    const addCartBtns = document.querySelectorAll('.btn-add-cart, .btn-add-main');
    addCartBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            let id = this.getAttribute('data-id');
            let name = this.getAttribute('data-name');
            let price = parseInt(this.getAttribute('data-price'));
            let img = this.getAttribute('data-img'); 
            let qtyInput = document.querySelector('.detail-info .qty-input');
            let quantity = qtyInput ? parseInt(qtyInput.value) : 1;
            let cart = getCart();
            let existingItem = cart.find(item => item.id === id);  
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                cart.push({ id, name, price, img, quantity });
            }
            saveCart(cart);
            updateCartIcon();
            alert(`Đã thêm ${quantity} "${name}" vào giỏ hàng!`);
        });
    });
    // 4. HIỂN THỊ DỮ LIỆU & BẢNG GIỎ HÀNG (TRANG CART.HTML)
    const cartTbody = document.querySelector('.cart-table tbody');
    if (cartTbody) {
        function renderCartPage() {
            let cart = getCart();
            cartTbody.innerHTML = '';
            if (cart.length === 0) {
                cartTbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding:30px;">Giỏ hàng của bạn đang trống.</td></tr>';
                if (document.getElementById('sub-total')) document.getElementById('sub-total').innerText = '0đ';
                if (document.getElementById('final-total')) document.getElementById('final-total').innerText = '0đ';
                return;
            }
            let totalPrice = 0;
            cart.forEach((item, index) => {
                let itemTotal = item.price * item.quantity;
                totalPrice += itemTotal;
                let tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>
                        <div class="cart-product-info">
                            <button class="cart-remove" data-index="${index}">×</button>
                            <img src="${item.img}" alt="${item.name}">
                            <a href="#" style="font-weight: bold; font-size: 15px;">${item.name}</a>
                        </div>
                    </td>
                    <td>${formatVND(item.price)}</td>
                    <td>
                        <div class="qty-box" style="width: 100px;">
                            <button class="qty-btn qty-minus-cart" data-index="${index}">-</button>
                            <input type="text" class="qty-input" style="width: 40px;" value="${item.quantity}" readonly>
                            <button class="qty-btn qty-plus-cart" data-index="${index}">+</button>
                        </div>
                    </td>
                    <td style="font-weight: bold; color: var(--primary-color);">${formatVND(itemTotal)}</td>
                `;
                cartTbody.appendChild(tr);
            });
            let shippingFee = 30000;
            if (document.getElementById('sub-total')) document.getElementById('sub-total').innerText = formatVND(totalPrice);
            if (document.getElementById('final-total')) document.getElementById('final-total').innerText = formatVND(totalPrice + shippingFee);
            bindCartEvents();
        }
        function bindCartEvents() {
            let cart = getCart();
            // Nút xóa sản phẩm
            document.querySelectorAll('.cart-remove').forEach(btn => {
                btn.addEventListener('click', function() {
                    let index = this.getAttribute('data-index');
                    cart.splice(index, 1);
                    saveCart(cart);
                    updateCartIcon();
                    renderCartPage();
                });
            });
            // Nút giảm số lượng trong giỏ
            document.querySelectorAll('.qty-minus-cart').forEach(btn => {
                btn.addEventListener('click', function() {
                    let index = this.getAttribute('data-index');
                    if (cart[index].quantity > 1) {
                        cart[index].quantity--;
                        saveCart(cart);
                        updateCartIcon();
                        renderCartPage();
                    }
                });
            });
            // Nút tăng số lượng trong giỏ
            document.querySelectorAll('.qty-plus-cart').forEach(btn => {
                btn.addEventListener('click', function() {
                    let index = this.getAttribute('data-index');
                    cart[index].quantity++;
                    saveCart(cart);
                    updateCartIcon();
                    renderCartPage();
                });
            });
        }
        renderCartPage();
        // Nút ĐẶT HÀNG NGAY chuyển hướng sang login.html
        const checkoutBtn = document.getElementById('checkout-btn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', function() {
                let cart = getCart();
                if (cart.length === 0) {
                    alert("Giỏ hàng của bạn đang trống! Vui lòng thêm sản phẩm trước khi đặt hàng.");
                    return;
                }
                window.location.href = 'login.html';
            });
        }
    }
});