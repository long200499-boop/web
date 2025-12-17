// ==========================================================
// KHU VỰC JAVASCRIPT & JQUERY (Sử dụng đầy đủ JS & JQuery)
// ==========================================================

// Dữ liệu Giỏ hàng
let cart = [];
const CART_KEY = '🦖_cart';
const USER_KEY = '🦖_logged_in_user'; // Khóa mới lưu tên người dùng

// DỮ LIỆU SẢN PHẨM MẪU (Sử dụng để hiển thị chi tiết sản phẩm)
const products = [
    { 
        id: 1, 
        name: 'macbook', 
        price: 25000000, 
        desc: 'Macbook Air M2 8GB Ram 256GB SSD - sang trọng, hiệu năng, bền bỉ. Lựa chọn tốt cho sinh viên và văn phòng.',
        image: './macbook.jpg',
        detail_image: './macbook.jpg'
    },
    { 
        id: 2, 
        name: 'applewatch', 
        price: 3500000, 
        desc: 'Apple Watch Series 11 42mm với màn hình Retina, theo dõi sức khỏe và tính năng thông minh đáng tiền.',
        image: './applewatch.jpg',
        detail_image: './applewatch.jpg'
    },
    { 
        id: 3, 
        name: 'airpods', 
        price: 1200000, 
        desc: 'AirPods 4 - Tai nghe không dây với âm thanh chất lượng, chống ồn, thời lượng pin tốt.',
        image: './airpods.jpg',
        detail_image: './airpods.jpg'
    },
    { 
        id: 4, 
        name: 'chuột apple', 
        price: 850000, 
        desc: 'Chuột Bluetooth Apple: nhỏ gọn, ergonomics, kết nối ổn định cho công việc hàng ngày.',
        image: './chuotapple.jpg',
        detail_image: './chuotapple.jpg'
    }
    
];

// Hàm định dạng tiền tệ (Sử dụng JS thuần)
function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

// ==========================================================
// HỖ TRỢ TÌM KIẾM (loại bỏ dấu & chỉnh chuẩn)
// ==========================================================
function removeDiacritics(str) {
    if (!str) return '';
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

// Escape regex special chars
function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Highlight matched terms inside text (returns HTML)
function highlightText(text, keyword) {
    if (!keyword) return text;
    const kd = removeDiacritics(keyword).trim();
    if (!kd) return text;

    // Build regex to search in diacritics-normalized version,
    // but apply replacements to original text to preserve accents.
    const original = text || '';
    const normalized = removeDiacritics(original);

    // Find all matches positions in normalized
    const reg = new RegExp(escapeRegex(kd), 'gi');
    let match;
    let indices = [];
    while ((match = reg.exec(normalized)) !== null) {
        indices.push({start: match.index, end: match.index + match[0].length});
        // avoid infinite loop on zero-length matches
        if (reg.lastIndex === match.index) reg.lastIndex++;
    }

    if (indices.length === 0) return original;

    // Map indices on original string by progressively scanning characters
    let result = '';
    let origIdx = 0;
    let normIdx = 0;
    let idxPointer = 0;

    for (let i = 0; i < original.length; i++) {
        const ch = original[i];
        const normCh = ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const nextNormIdx = normIdx + (normCh.length || 1);

        // check if current normalized index is within next matched region
        const inMatched = idxPointer < indices.length && normIdx >= indices[idxPointer].start && normIdx < indices[idxPointer].end;

        if (inMatched) {
            // start collecting matched substring from original until normIdx reaches end
            let sub = '';
            while (normIdx < indices[idxPointer].end && i < original.length) {
                sub += original[i];
                const nCh = original[i].normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                normIdx += (nCh.length || 1);
                i++;
            }
            i--; // adjust because for loop will increment
            result += `<span class="search-highlight">${sub}</span>`;
            // move to next matched region if any
            idxPointer++;
        } else {
            result += ch;
            normIdx = nextNormIdx;
        }
    }

    return result;
}

// ==========================================================
// RENDER SẢN PHẨM (JS sẽ render toàn bộ card động)
// ==========================================================
function renderProducts(list, keyword = '') {
    const container = document.getElementById("product-list");
    container.innerHTML = "";

    if (!list || list.length === 0) {
        container.innerHTML = `
            <div class="text-center text-muted py-5 w-100">
                <i class="fas fa-search fa-2x mb-2"></i>
                <p>Không tìm thấy sản phẩm phù hợp.</p>
            </div>`;
        return;
    }

    // mỗi item là 1 cột bootstrap
    list.forEach(p => {
        // highlight terms in name & short desc
        const highlightedName = highlightText(p.name, keyword);
        const shortDesc = p.desc.length > 100 ? p.desc.substring(0, 100) + '...' : p.desc;
        const highlightedDesc = highlightText(shortDesc, keyword);

        const col = document.createElement('div');
        col.className = 'col';

        col.innerHTML = `
            <div class="card product-card h-100">
                <img src="${p.image}" class="card-img-top" alt="${p.name}">
                <div class="card-body">
                    <h5 class="card-title fw-bold">${highlightedName}</h5>
                    <p class="text-muted">${highlightedDesc}</p>
                    <p class="product-price">${formatCurrency(p.price)}</p>
                    <button class="btn btn-outline-secondary btn-sm me-2" onclick="showProductDetail(${p.id})">Chi Tiết</button>
                    <button class="btn btn-brand btn-sm" onclick="addToCart({id: ${p.id}, name: '${p.name}', price: ${p.price}})"><i class="fas fa-cart-plus"></i> Thêm</button>
                </div>
            </div>
        `;
        container.appendChild(col);
    });
}

// ==========================================================
// HÀM TÌM KIẾM SẢN PHẨM (gọi renderProducts với highlighted keyword)
// ==========================================================
function searchProducts() {
    const input = document.getElementById("searchInput");
    const raw = input.value || '';
    const cleaned = removeDiacritics(raw);

    // show/hide clear button
    const clearBtn = document.getElementById('clearSearch');
    if (raw.trim().length > 0) clearBtn.classList.remove('d-none'); else clearBtn.classList.add('d-none');

    if (cleaned === '') {
        renderProducts(products, '');
        return;
    }

    const filtered = products.filter(p => {
        const nName = removeDiacritics(p.name);
        const nDesc = removeDiacritics(p.desc);
        return nName.includes(cleaned) || nDesc.includes(cleaned);
    });

    renderProducts(filtered, raw);
}

// clear search
function clearSearchInput() {
    const input = document.getElementById("searchInput");
    input.value = '';
    document.getElementById('clearSearch').classList.add('d-none');
    renderProducts(products, '');
    input.focus();
}

// ==========================================================
// HÀM HIỂN THỊ CHI TIẾT SẢN PHẨM
// ==========================================================
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);

    if (product) {
        $('#detailModalLabel').text(product.name);
        $('#detailProductName').text(product.name);
        $('#detailProductPrice').text(formatCurrency(product.price));
        $('#detailProductDesc').text(product.desc);
        $('#detailProductImage').attr('src', product.detail_image).attr('alt', product.name);
        $('#detailAddToCartBtn').attr('onclick', `addToCart({id: ${product.id}, name: '${product.name}', price: ${product.price}})`);
        $('#detailModal').modal('show');
    } else {
        alertCustom('Không tìm thấy chi tiết sản phẩm!', 'danger');
    }
}

// ==========================================================
// I. LOGIC FORM ĐĂNG KÝ / ĐĂNG NHẬP (Sử dụng JS/JQuery + Validate)
// ==========================================================

function updateAuthUI() {
    const username = localStorage.getItem(USER_KEY);
    const authButton = $('#userAuthButton');
    const userNameDisplay = $('#userNameDisplay');

    if (username) {
        userNameDisplay.text('Chào, ' + username);
        authButton.attr('data-bs-toggle', '').attr('data-bs-target', '').removeClass('btn-brand').addClass('btn-outline-danger');
        authButton.off('click').on('click', handleLogout);
        authButton.find('#userNameIcon').removeClass('fa-user-circle').addClass('fa-sign-out-alt');
    } else {
        userNameDisplay.text('Đăng nhập');
        authButton.attr('data-bs-toggle', 'modal').attr('data-bs-target', '#authModal').removeClass('btn-outline-danger').addClass('btn-brand');
        authButton.off('click');
        authButton.find('#userNameIcon').removeClass('fa-sign-out-alt').addClass('fa-user-circle');
    }
}

function handleLogout() {
    localStorage.removeItem(USER_KEY);
    updateAuthUI();
    alertCustom('Bạn đã đăng xuất thành công!', 'warning');
}

$(document).ready(function() {
    // tải giỏ + cập nhật UI
    loadCartFromStorage();
    updateCartUI();
    updateAuthUI();

    // hiển thị tất cả sản phẩm khi load
    renderProducts(products);

    // bind search events
    $('#searchInput').on('keyup', function(e) {
        // Enter = chạy tìm kiếm (keyup also triggers)
        searchProducts();
    });
    $('#searchButton').on('click', searchProducts);
    $('#clearSearch').on('click', clearSearchInput);

    // --------------------------------------------------
    // A. VALIDATE FORM ĐĂNG NHẬP (Sử dụng JQuery)
    // --------------------------------------------------
    $('#loginForm').on('submit', function(e) {
        e.preventDefault();
        let isValid = true;
        const usernameInput = $('#loginUsername');
        const passwordInput = $('#loginPassword');

        if (usernameInput.val().trim().length === 0) {
            usernameInput.addClass('is-invalid');
            isValid = false;
        } else {
            usernameInput.removeClass('is-invalid');
        }

        if (passwordInput.val().length < 6) {
            passwordInput.addClass('is-invalid');
            isValid = false;
        } else {
            passwordInput.removeClass('is-invalid');
        }

        const messageDiv = $('#loginMessage');
        if (isValid) {
            const loggedInUsername = usernameInput.val().trim();
            localStorage.setItem(USER_KEY, loggedInUsername);
            updateAuthUI();

            messageDiv.removeClass('text-danger').addClass('text-success').text('Đăng nhập thành công! Chào mừng ' + loggedInUsername + '!');
            $('#loginForm').trigger('reset');
            setTimeout(() => {
                $('#authModal').modal('hide');
                messageDiv.text('');
            }, 1500);
        } else {
            messageDiv.removeClass('text-success').addClass('text-danger').text('Vui lòng kiểm tra lại thông tin đăng nhập.');
        }
    });

    // --------------------------------------------------
    // B. VALIDATE FORM ĐĂNG KÝ (Sử dụng JS thuần)
    // --------------------------------------------------
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        let isValid = true;
        const form = e.target;
        const messageDiv = document.getElementById('registerMessage');

        const username = form.regUsername.value.trim();
        const email = form.regEmail.value.trim();
        const password = form.regPassword.value;
        const passwordConfirm = form.regPasswordConfirm.value;

        const validateField = (input, condition, errorMessage) => {
            if (condition) {
                input.classList.remove('is-invalid');
            } else {
                input.classList.add('is-invalid');
                input.nextElementSibling.textContent = errorMessage;
                isValid = false;
            }
        };

        validateField(form.regUsername, username.length > 0, 'Tên người dùng không được để trống.');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        validateField(form.regEmail, emailRegex.test(email), 'Vui lòng nhập email hợp lệ.');
        validateField(form.regPassword, password.length >= 6, 'Mật khẩu phải có ít nhất 6 ký tự.');
        validateField(form.regPasswordConfirm, password === passwordConfirm && password.length >= 6, 'Mật khẩu xác nhận không khớp.');

        if (isValid) {
            messageDiv.classList.remove('text-danger');
            messageDiv.classList.add('text-success');
            messageDiv.textContent = 'Đăng ký thành công! Bạn có thể đăng nhập.';
            form.reset();
            setTimeout(() => {
                const loginTab = document.getElementById('login-tab');
                bootstrap.Tab.getInstance(loginTab).show();
            }, 1000);
        } else {
            messageDiv.classList.remove('text-success');
            messageDiv.classList.add('text-danger');
            messageDiv.textContent = 'Vui lòng kiểm tra lại các trường bị lỗi.';
        }
    });

    // Xóa thông báo lỗi khi modal đóng
    $('#authModal').on('hidden.bs.modal', function () {
        $('#loginMessage').text('');
        $('#registerMessage').text('');
        $('#loginForm').trigger('reset');
        $('#registerForm').trigger('reset');
        $('.form-control').removeClass('is-invalid');
    });
    
});

// ==========================================================
// II. LOGIC GIỎ HÀNG (Trang giỏ hàng)
// ==========================================================

function saveCartToStorage() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function loadCartFromStorage() {
    const storedCart = localStorage.getItem(CART_KEY);
    if (storedCart) {
        cart = JSON.parse(storedCart);
    }
}

function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    saveCartToStorage();
    alertCustom(`Đã thêm <strong>${product.name}</strong> vào giỏ hàng!`, 'success');
}

function updateCartUI() {
    const container = $('#cart-items-container');
    const totalElement = $('#cart-total');
    const countElement = $('#cart-count');
    const emptyMessage = $('#empty-cart-message');
    const checkoutBtn = $('#checkout-btn');

    container.empty();
    let total = 0;
    let totalCount = 0;

    if (cart.length === 0) {
        emptyMessage.show();
        checkoutBtn.prop('disabled', true);
    } else {
        emptyMessage.hide();
        checkoutBtn.prop('disabled', false);

        cart.forEach(item => {
            const subtotal = item.price * item.quantity;
            total += subtotal;
            totalCount += item.quantity;

            const itemHtml = `
                <div class="list-group-item d-flex align-items-center py-3">
                    <img src="https://placehold.co/60x60/f0f0f0/333333?text=PROD" alt="${item.name}" class="rounded me-3" style="width: 60px;">
                    <div class="flex-grow-1">
                        <h6 class="mb-0 fw-bold">${item.name}</h6>
                        <small class="text-muted">${formatCurrency(item.price)} x ${item.quantity}</small>
                    </div>
                    <div class="text-end me-4">
                        <span class="fw-bold">${formatCurrency(subtotal)}</span>
                    </div>
                    <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            container.append(itemHtml);
        });
    }

    totalElement.text(formatCurrency(total));
    countElement.text(totalCount);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
    saveCartToStorage();
    alertCustom('Đã xóa sản phẩm khỏi giỏ hàng.', 'warning');
}

$('#checkout-btn').on('click', function() {
    if (cart.length > 0) {
        alertCustom('Tiến hành thanh toán... (Đây là chức năng mô phỏng)', 'info');
        cart = [];
        updateCartUI();
        saveCartToStorage();
        $('#cartModal').modal('hide');
    }
});

// ==========================================================
// III. HÀM THÔNG BÁO TÙY CHỈNH (Thay thế alert/confirm)
// ==========================================================
function alertCustom(message, type = 'primary') {
    const containerId = 'customAlertContainer';
    let container = document.getElementById(containerId);

    if (!container) {
        container = document.createElement('div');
        container.id = containerId;
        container.style.position = 'fixed';
        container.style.top = '10px';
        container.style.right = '10px';
        container.style.zIndex = '1050';
        container.style.maxWidth = '300px';
        document.body.appendChild(container);
    }

    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show rounded-3 shadow-lg`;
    alertDiv.innerHTML = `${message} <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>`;

    container.appendChild(alertDiv);

    setTimeout(() => {
        if (typeof jQuery !== 'undefined') {
            $(alertDiv).alert('close');
        } else {
            alertDiv.remove();
        }
    }, 3000);
}
