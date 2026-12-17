document.addEventListener("DOMContentLoaded", () => {
    // KHO DỮ LIỆU ĐẦY ĐỦ 27 SẢN PHẨM TRÍCH XUẤT TỪ SHOP.HTML
    const productsData = {
        "SP01": { 
            name: "Cây Hoa Giấy Dáng Bonsai", 
            price: 250000, 
            img: "images/bonsai/bong-giay-bonsai.jpg", 
            category: "Cây Bonsai", 
            catSlug: "bonsai",
            desc: "Cây Hoa Giấy Dáng Bonsai có hoa nở rực rỡ, dáng cây được cắt tỉa tạo hình nghệ thuật mộc mạc, mang lại may mắn, sức sống dồi dào cho không gian sân vườn hoặc ban công." 
        },
        "SP02": { 
            name: "Cây Nhất Chi Mai", 
            price: 850000, 
            img: "images/bonsai/cay-nhat-chi-mai-1.jpg", 
            category: "Cây Bonsai", 
            catSlug: "bonsai",
            desc: "Cây Nhất Chi Mai biểu tượng cho sự kiên cường, thanh cao. Cây có khả năng đơm hoa trắng tuyết thanh khiết, rất được ưa chuộng trong trang trí thưởng trà." 
        },
        "SP03": { 
            name: "Cây Hạnh Phúc Bonsai", 
            price: 320000, 
            img: "images/bonsai/hanh-phuc-bonsai.jpg", 
            category: "Cây Bonsai", 
            catSlug: "bonsai",
            desc: "Cây Hạnh Phúc Bonsai có tán lá xanh mướt xếp tầng xòe rộng, mang ý nghĩa đong đầy bình an, gắn kết và mang niềm vui trọn vẹn đến gia đình." 
        },
        "SP04": { 
            name: "Cây Kim Ngân Củ Bonsai", 
            price: 8000000, 
            img: "images/bonsai/kim-ngan-cu-bonsai.jpg", 
            category: "Cây Bonsai", 
            catSlug: "bonsai",
            desc: "Gốc cây Kim Ngân cổ thụ dáng củ độc đáo, là dòng bonsai cao cấp mang biểu tượng đỉnh cao của vương giả, thu hút tiền tài và sự thịnh vượng." 
        },
        "SP05": { 
            name: "Cây Ngũ Gia Bì Bonsai", 
            price: 250000, 
            img: "images/bonsai/ngu-gia-bi-bonsai.jpg", 
            category: "Cây Bonsai", 
            catSlug: "bonsai",
            desc: "Cây Ngũ Gia Bì Bonsai có tính năng đuổi muỗi tự nhiên, lọc sạch bụi bẩn không khí và giúp củng cố sự ổn định về đường tài chính." 
        },
        "SP06": { 
            name: "Cây Tung Bồng Lai Bonsai", 
            price: 2000000, 
            img: "images/bonsai/tung-bong-lai-bonsai.jpg", 
            category: "Cây Bonsai", 
            catSlug: "bonsai",
            desc: "Cây Tùng Bồng Lai mang nét đẹp uy nghiêm cổ kính, thể hiện khí chất chí lớn, giúp mang đến sức khỏe, sự trường thọ và may mắn." 
        },
        "SP07": { 
            name: "Cây Trầu Bà Tỷ Phú", 
            price: 180000, 
            img: "images/thuysinh/cay-trau-ba-ty-phu-thuy-sinh.jpg", 
            category: "Cây Thủy Sinh", 
            catSlug: "thuy-sinh",
            desc: "Cây Trầu Bà Tỷ Phú trồng thủy sinh cực kỳ dễ sống, bộ rễ trắng muốt khoe sắc trong bình thủy tinh tinh tế, tượng trưng cho tiền tài dồi dào." 
        },
        "SP08": { 
            name: "Cây Vạn Lộc Son", 
            price: 280000, 
            img: "images/thuysinh/cay-van-loc-son-thuy-sinh-aglaonema-red-star.jpg", 
            category: "Cây Thủy Sinh", 
            catSlug: "thuy-sinh",
            desc: "Sở hữu sắc lá đỏ hồng rực rỡ, Cây Vạn Lộc Son thủy sinh đem lại điềm lành, sự vạn sự như ý và tài lộc rực rỡ cho người sở hữu." 
        },
        "SP09": { 
            name: "Cây Đuôi Công Tím", 
            price: 300000, 
            img: "images/thuysinh/duoi-cong-tim-thuy-sinh.jpg", 
            category: "Cây Thủy Sinh", 
            catSlug: "thuy-sinh",
            desc: "Cây Đuôi Công Tím thu hút bởi hoa văn sắc sảo trên mặt lá cùng gam màu tím sang trọng, tạo điểm nhấn thu hút cho không gian làm việc." 
        },
        "SP10": { 
            name: "Cây Hồng Môn", 
            price: 150000, 
            img: "images/thuysinh/hong-mon-thuy-sinh.jpg", 
            category: "Cây Thủy Sinh", 
            catSlug: "thuy-sinh",
            desc: "Hoa Hồng Môn đỏ thắm dạng mút trái tim nổi bật kết hợp trồng thủy sinh mát mắt, biểu trưng cho tình yêu chân thành và năng lượng nhiệt huyết." 
        },
        "SP11": { 
            name: "Cây Thịnh Vượng", 
            price: 180000, 
            img: "images/thuysinh/thinh-vuong.jpg", 
            category: "Cây Thủy Sinh", 
            catSlug: "thuy-sinh",
            desc: "Dáng cây thẳng đứng kết hợp sắc lá hồng đốm xanh tươi tắn, Cây Thịnh Vượng thúc đẩy vận may sự nghiệp thăng tiến trôi chảy." 
        },
        "SP12": { 
            name: "Cây Sen Đá Hồng Đen", 
            price: 60000, 
            img: "images/senda/sen-da-hong-den.jpg", 
            category: "Cây Sen Đá", 
            catSlug: "sen-da",
            desc: "Cây Sen Đá Hồng Đen có các cánh lá xếp xoay tròn thanh nhã với sắc viền mọng cuốn hút, biểu tượng cho tình bạn bền chặt." 
        },
        "SP13": { 
            name: "Cây Sen Đá Hồng Xanh", 
            price: 65000, 
            img: "images/senda/sen-da-hong-xanh.jpg", 
            category: "Cây Sen Đá", 
            catSlug: "sen-da",
            desc: "Sen Đá Hồng Xanh xinh xắn, dẻo dai và sống khỏe, là lựa chọn lý tưởng trang trí bàn học hoặc quà tặng kỉ niệm nhẹ nhàng." 
        },
        "SP14": { 
            name: "Sen Đá Mix Chậu lu Đất Nung Nhỏ", 
            price: 220000, 
            img: "images/senda/sen-da-mix-chau-lu-dat-nung-nho.jpg", 
            category: "Cây Sen Đá", 
            catSlug: "sen-da",
            desc: "Sự kết hợp đa dạng các dòng sen đá mini trong chậu lu đất nung mộc mạc, đem tới khung cảnh thiên nhiên thu nhỏ ngay trên bàn làm việc." 
        },
        "SP15": { 
            name: "Sen Đá Mix Chậu lu Đất Nung", 
            price: 340000, 
            img: "images/senda/sen-da-mix-chau-lu-dat-nung.jpg", 
            category: "Cây Sen Đá", 
            catSlug: "sen-da",
            desc: "Tiểu cảnh sen đá trồng phối hợp tinh tế trong lu đất nung cỡ vừa, thích hợp làm điểm nhấn trang trí quán cà phê hay phòng khách." 
        },
        "SP16": { 
            name: "Sen Đá Ruby", 
            price: 50000, 
            img: "images/senda/sen-da-rubi.jpg", 
            category: "Cây Sen Đá", 
            catSlug: "sen-da",
            desc: "Những cánh lá sen đá Ruby đỏ rực căng mọng như viên ngọc quý, có khả năng chịu nắng hạn cực tốt và rất dễ chăm sóc." 
        },
        "SP17": { 
            name: "Sen Đá Thái", 
            price: 55000, 
            img: "images/senda/sen-da-thai.jpg", 
            category: "Cây Sen Đá", 
            catSlug: "sen-da",
            desc: "Dáng đài hoa xếp chỉn chu tựa hoa sen Phật giáo, sắc xanh ngọc phủ lớp phấn nhẹ tạo cảm giác thư thái dễ chịu." 
        },
        "SP18": { 
            name: "Cây Phú Quý", 
            price: 350000, 
            img: "images/deban/cay-phu-quy-chau-su-tho-cam.jpg", 
            category: "Cây Để Bàn", 
            catSlug: "de-ban",
            desc: "Cây Phú Quý trồng chậu sứ vần thổ cẩm hoa văn tinh xảo. Rễ cây lọc độc tố cực kì mạnh mẽ, mang hàm ý may mắn giàu sang." 
        },
        "SP19": { 
            name: "Cây Hạnh Phúc", 
            price: 330000, 
            img: "images/deban/hanh-phuc.jpg", 
            category: "Cây Để Bàn", 
            catSlug: "de-ban",
            desc: "Dáng cây để bàn vừa vặn, lá xanh mướt óng ả giúp giải tỏa căng thẳng mắt, mang năng lượng bình an tích cực." 
        },
        "SP20": { 
            name: "Cây Lưỡi Hổ Vương Miện", 
            price: 120000, 
            img: "images/deban/luoi-ho-nga-voi-mowgarden.jpg", 
            category: "Cây Để Bàn", 
            catSlug: "de-ban",
            desc: "Cây Lưỡi Hổ dáng ngà voi xòe tròn như vương miện nhỏ nhắn, chuyên xua đuổi tà khí và nhả khí O2 thanh lọc ban đêm." 
        },
        "SP21": { 
            name: "Cây Trạng Nguyên", 
            price: 320000, 
            img: "images/deban/trang-nguyen.png", 
            category: "Cây Để Bàn", 
            catSlug: "de-ban",
            desc: "Những chiếc lá bắc màu đỏ thắm tượng trưng cho sự đỗ đạt, đơm hoa thành công trong đường công danh sự nghiệp và thi cử." 
        },
        "SP22": { 
            name: "Cây Cỏ Lan Chi", 
            price: 140000, 
            img: "images/deban/co-lan-chi-de-ban-mowgaden-768x768.jpg", 
            category: "Cây Để Bàn", 
            catSlug: "de-ban",
            desc: "Lá cây mềm mại dáng rủ viền trắng tao nhã. Cỏ Lan Chi nổi tiếng là cỗ máy lọc sạch khí Formaldehyde hàng đầu trong nhà." 
        },
        "SP23": { 
            name: "Chậu Đá Mài", 
            price: 360000, 
            img: "images/chaucay/chau-da-mai.jpg", 
            category: "Chậu Cây", 
            catSlug: "chau-cay",
            desc: "Chậu đá mài cao cấp xi măng phối đá granite mài nhẵn, thiết kế tối giản hiện đại tôn lên nét sang trọng tối đa cho cây trồng." 
        },
        "SP24": { 
            name: "Chậu Đất Nung Wax Xám Họa Tiết Hoa", 
            price: 180000, 
            img: "images/chaucay/chau-dat-nung-son-wax.jpg", 
            category: "Chậu Cây", 
            catSlug: "chau-cay",
            desc: "Chậu đất nung sơn lớp wax xám chống thấm mốc, khắc hoa văn nhẹ mộc mạc giúp rễ cây hô hấp thoáng khí vô cùng hiệu quả." 
        },
        "SP25": { 
            name: "Chậu Gốm Sứ Viền Hoa Cúc Có Dĩa Màu Trắng", 
            price: 60000, 
            img: "images/chaucay/chau-gom-su-hoa-cuc.jpg", 
            category: "Chậu Cây", 
            catSlug: "chau-cay",
            desc: "Chậu gốm sứ trắng hoa cúc dập nổi kèm đĩa lót đáy hứng nước thừa sạch sẽ, phù hợp đặt trên bàn làm việc gỗ." 
        },
        "SP26": { 
            name: "Chậu Gốm Sứ Họa Tiết Đan Mây Màu Đen", 
            price: 160000, 
            img: "images/chaucay/chau-gom-su-hoa-tiet-dan-may.jpg", 
            category: "Chậu Cây", 
            catSlug: "chau-cay",
            desc: "Chậu gốm sứ đúc dải hoa văn đan mây độc lạ màu đen nhám, mang phong cách kiến trúc mộc mạc thanh lịch." 
        },
        "SP27": { 
            name: "Chậu Gốm Sứ Hình Trụ Họa Tiết", 
            price: 170000, 
            img: "images/chaucay/chau-su-hinh-tru-hoa-tiet-geo.jpg", 
            category: "Chậu Cây", 
            catSlug: "chau-cay",
            desc: "Chậu sứ dáng hình trụ cân đối in họa tiết hình học xám trắng tráng men bóng, chịu lực tốt và tính thẩm mỹ cao." 
        }
    };
    // ĐỌC THAM SỐ ?id= SPXX TỪ ĐƯỜNG DẪN URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id') || "SP01";
    const product = productsData[productId] || productsData["SP01"];
    // ĐỔ DỮ LIỆU TỰ ĐỘNG VÀO CÁC PHẦN TỬ TRÊN TRANG DETAIL
    if (product) {
        const titleEl = document.getElementById('detail-title');
        const priceEl = document.getElementById('detail-price');
        const imgEl = document.getElementById('detail-img');
        const categoryEl = document.getElementById('detail-category');
        const descEl = document.getElementById('detail-desc');
        const breadcrumbContainer = document.getElementById('breadcrumb-container');
        const addBtn = document.querySelector('.btn-add-main');
        // Gán thông tin hiển thị
        if (titleEl) titleEl.innerText = product.name;
        if (priceEl) priceEl.innerText = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price);
        if (imgEl) { 
            imgEl.src = product.img; 
            imgEl.alt = product.name; 
        }
        if (categoryEl) categoryEl.innerText = product.category;
        if (descEl) descEl.innerText = product.desc;
        // Cập nhật thẻ Breadcrumb dạng: Trang chủ / Tất cả sản phẩm / Danh mục / Tên SP
        if (breadcrumbContainer) {
            breadcrumbContainer.innerHTML = `
                <a href="index.html">Trang chủ</a> <span>/</span> 
                <a href="shop.html">Tất cả sản phẩm</a> <span>/</span> 
                <a href="shop.html?category=${product.catSlug}">${product.category}</a> <span>/</span> 
                <strong>${product.name}</strong>
            `;
        }
        // Cập nhật thông tin data attributes cho nút THÊM VÀO GIỎ HÀNG
        if (addBtn) {
            addBtn.setAttribute('data-id', productId);
            addBtn.setAttribute('data-name', product.name);
            addBtn.setAttribute('data-price', product.price);
            addBtn.setAttribute('data-img', product.img);
        }
        // Tô xanh mục menu danh mục tương ứng với sản phẩm
        const navItems = document.querySelectorAll('.main-nav ul li');
        const activeHref = `shop.html?category=${product.catSlug}`;
        navItems.forEach(li => {
            li.classList.remove('active');
            const link = li.querySelector('a');
            if (link && link.getAttribute('href') === activeHref) {
                li.classList.add('active');
            }
        });
    }
    // XỬ LÝ NÚT TĂNG GIẢM SỐ LƯỢNG
    const detailMinus = document.querySelector('.detail-info .qty-minus');
    const detailPlus = document.querySelector('.detail-info .qty-plus');
    const qtyInput = document.querySelector('.detail-info .qty-input');
    if (detailMinus && detailPlus && qtyInput) {
        detailMinus.addEventListener('click', () => {
            if (parseInt(qtyInput.value) > 1) {
                qtyInput.value = parseInt(qtyInput.value) - 1;
            }
        });
        detailPlus.addEventListener('click', () => {
            qtyInput.value = parseInt(qtyInput.value) + 1;
        });
    }
});