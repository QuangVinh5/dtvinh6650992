document.addEventListener("DOMContentLoaded", () => {
    const productGrid = document.getElementById('product-grid');
    const productCards = Array.from(document.querySelectorAll('.product-card'));
    const categoryCheckboxes = document.querySelectorAll('.category-filter');
    const priceRadios = document.querySelectorAll('.price-filter');
    const sortSelect = document.getElementById('sort-select');
    const categoryTitle = document.getElementById('category-title');
    const breadcrumbContainer = document.querySelector('.breadcrumb .container');
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const paginationContainer = document.querySelector('.pagination');
    const ITEMS_PER_PAGE = 9;
    let currentPage = 1;
    let filteredCards = [...productCards];
    const categoryNames = {
        'bonsai': 'Cây Bonsai',
        'thuy-sinh': 'Cây Thủy Sinh',
        'sen-da': 'Cây Sen Đá',
        'de-ban': 'Cây Để Bàn',
        'chau-cay': 'Chậu Cây'
    };
    // TỰ ĐỘNG GẮN LINK ?id= VÀ LƯU SẢN PHẨM KHI BẤM VÀO ẢNH HOẶC TÊN
    productCards.forEach(card => {
        const btn = card.querySelector('.btn-add-cart');
        const productId = btn ? btn.getAttribute('data-id') : null;
        if (productId) {
            const links = card.querySelectorAll('a');
            links.forEach(a => {
                a.href = `detail.html?id=${productId}`;
                a.addEventListener('click', () => {
                    localStorage.setItem('selectedProductId', productId);
                });
            });
        }
    });
    // 1. LỌC SẢN PHẨM
    function applyFilters() {
        const selectedCategories = Array.from(categoryCheckboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value);
        const selectedPriceRange = Array.from(priceRadios).find(r => r.checked)?.value || 'all';
        const keyword = searchInput ? searchInput.value.toLowerCase().trim() : '';
        filteredCards = productCards.filter(card => {
            const cardCategories = card.getAttribute('data-category') ? card.getAttribute('data-category').split(' ') : [];
            const cardPrice = parseInt(card.getAttribute('data-price')) || 0;
            const cardName = (card.getAttribute('data-name') || '').toLowerCase();
            const matchCategory = selectedCategories.length === 0 || selectedCategories.some(cat => cardCategories.includes(cat));
            let matchPrice = true;
            if (selectedPriceRange === 'under-200') matchPrice = cardPrice < 200000;
            else if (selectedPriceRange === '200-500') matchPrice = cardPrice >= 200000 && cardPrice <= 500000;
            else if (selectedPriceRange === 'over-500') matchPrice = cardPrice > 500000;
            const matchSearch = keyword === '' || cardName.includes(keyword);
            return matchCategory && matchPrice && matchSearch;
        });
        sortCards();
        updateHeadings(selectedCategories);
        renderPagination();
    }
    // 2. SẮP XẾP SẢN PHẨM
    function sortCards() {
        if (!sortSelect) return;
        const sortValue = sortSelect.value;
        filteredCards.sort((a, b) => {
            const priceA = parseInt(a.getAttribute('data-price')) || 0;
            const priceB = parseInt(b.getAttribute('data-price')) || 0;
            const nameA = (a.getAttribute('data-name') || '').toLowerCase();
            const nameB = (b.getAttribute('data-name') || '').toLowerCase();
            if (sortValue === 'price-asc') return priceA - priceB;
            if (sortValue === 'price-desc') return priceB - priceA;
            if (sortValue === 'name-asc') return nameA.localeCompare(nameB);
            return 0;
        });
        filteredCards.forEach(card => productGrid.appendChild(card));
    }
    // 3. CẬP NHẬT TIÊU ĐỀ VÀ BREADCRUMB
    function updateHeadings(selectedCategories) {
        if (selectedCategories.length === 1 && categoryNames[selectedCategories[0]]) {
            const name = categoryNames[selectedCategories[0]];
            if (categoryTitle) categoryTitle.innerText = name;
            if (breadcrumbContainer) {
                breadcrumbContainer.innerHTML = `<a href="index.html">Trang chủ</a> <span>/</span> <a href="shop.html">Tất cả sản phẩm</a> <span>/</span> <strong>${name}</strong>`;
            }
        } else if (selectedCategories.length > 1) {
            if (categoryTitle) categoryTitle.innerText = 'Kết quả lọc danh mục';
            if (breadcrumbContainer) {
                breadcrumbContainer.innerHTML = `<a href="index.html">Trang chủ</a> <span>/</span> <a href="shop.html">Tất cả sản phẩm</a> <span>/</span> <strong>Lọc nhiều danh mục</strong>`;
            }
        } else {
            if (categoryTitle) categoryTitle.innerText = 'Tất cả sản phẩm';
            if (breadcrumbContainer) {
                breadcrumbContainer.innerHTML = `<a href="index.html">Trang chủ</a> <span>/</span> <strong>Tất cả sản phẩm</strong>`;
            }
        }
    }
    // 4. HIỂN THỊ 9 SẢN PHẨM / TRANG & PHÂN TRANG
    function renderPagination() {
        const totalPages = Math.ceil(filteredCards.length / ITEMS_PER_PAGE) || 1;
        if (currentPage > totalPages) currentPage = totalPages;
        if (currentPage < 1) currentPage = 1;
        productCards.forEach(card => card.style.display = 'none');
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        const pageCards = filteredCards.slice(startIndex, endIndex);
        pageCards.forEach(card => {
            card.style.display = 'block';
        });
        if (!paginationContainer) return;
        paginationContainer.innerHTML = '';
        if (totalPages <= 1) return;
        if (currentPage > 1) {
            const prevBtn = document.createElement('a');
            prevBtn.href = '#';
            prevBtn.innerHTML = '&laquo;';
            prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                currentPage--;
                renderPagination();
            });
            paginationContainer.appendChild(prevBtn);
        }
        for (let i = 1; i <= totalPages; i++) {
            const pageBtn = document.createElement('a');
            pageBtn.href = '#';
            pageBtn.innerText = i;
            if (i === currentPage) {
                pageBtn.classList.add('active');
            }
            pageBtn.addEventListener('click', (e) => {
                e.preventDefault();
                currentPage = i;
                renderPagination();
            });
            paginationContainer.appendChild(pageBtn);
        }
        if (currentPage < totalPages) {
            const nextBtn = document.createElement('a');
            nextBtn.href = '#';
            nextBtn.innerHTML = '&raquo;';
            nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                currentPage++;
                renderPagination();
            });
            paginationContainer.appendChild(nextBtn);
        }
    }
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam) {
        categoryCheckboxes.forEach(cb => {
            cb.checked = (cb.value === categoryParam);
        });
    }
    applyFilters();
    categoryCheckboxes.forEach(cb => cb.addEventListener('change', () => {
        currentPage = 1;
        applyFilters();
    }));
    priceRadios.forEach(radio => radio.addEventListener('change', () => {
        currentPage = 1;
        applyFilters();
    }));
    if (sortSelect) sortSelect.addEventListener('change', () => {
        applyFilters();
    });
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            currentPage = 1;
            applyFilters();
        });
        searchInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') {
                currentPage = 1;
                applyFilters();
            }
        });
    }
});