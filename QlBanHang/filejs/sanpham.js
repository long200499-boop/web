 // --- 0. AUTH DATA ---
//Khai báo dữ liệu người dùng
        const registeredUsers = [];
        let currentUser = null;

        // --- dữ liệu sản phẩm ---
        const products = [
            // --- Âm Thanh ---
            { id: 1, name: "buds6", category: "Âm Thanh", price: 5990000,image:"../img/buds6.png", desc: "Tai nghe chống ồn không dây"},
            {id:2, name:"capsule",category:"Âm Thanh" ,price:5990000 ,image:"../img/capsule.png", desc:"Tai nghe chống ồn không dây"},
            {id:3, name:"se4anc",category:"Âm Thanh" ,price:5990000 ,image:"../img/se4anc.png", desc:"Tai nghe chống ồn không dây"},
            {id:4, name:"sonywf",category:"Âm Thanh" ,price:5990000 ,image:"../img/sonywf.png", desc:"Tai nghe chống ồn không dây"},
            {id:5, name:"sonywh",category:"Âm Thanh" ,price:5990000 ,image:"../img/sonywh.png", desc:"Tai nghe chống ồn không dây"},
           
            { id: 1, name: "Citizen ", category: "Đồng Hồ", price: 6450000, image:"../img/CITIZEN.PNG", desc: "Đồng Hồ Nam Citizen Tsuyosa Black NJ0150-81E" },
            {id: 2, name: "Hublot", category:"Đồng Hồ", price:6450000, image:"../img/HUBLOT.png", desc:"Đồng Hồ Nam Hublot Classic Fusion 42mm Black Dial Pave "},
            {id: 3, name: "Omega", category:"Đồng Hồ", price:6450000, image:"../img/OMEGA.PNG", desc:"Đồng Hồ Nam Omega Seamaster Aqua Terra "},
            {id: 4, name: "Revuethommen", category:"Đồng Hồ", price:6450000, image:"../img/Revuethommen.PNG", desc:"Đồng Hồ Nam REVUE THOMMEN DIVER "},
            {id: 5, name: "Tissot", category:"Đồng Hồ", price:"6450000", image:"../img/Tissot.PNG", desc:"Đồng Hồ Nam Tissot T-Navigator "},
            {id: 6, name: "Zenith", category:"Đồng Hồ", price:"6450000", image:"../img/Zenith.png", desc:"Đồng Hồ Nam Zenith Captain "},


            // --- Nhiếp Ảnh ---
            { id: 1, name: "canon", category: "Nhiếp Ảnh", price: 44900000,image:"../img/canon.avif", desc: "Máy ảnh Canon EOS R50 (Kit RF-S18-45mm F4.5-6.3 IS STM Đen)"},
            { id: 2, name: "fujifilm", category: "Nhiếp Ảnh", price: 44900000,image:"../img/fujifilm.avif", desc: "Máy ảnh Fujifilm X-H2 (Body)"},
            { id: 3, name: "nikon", category: "Nhiếp Ảnh", price: 44900000,image:"../img/nikon.avif", desc: "Máy ảnh Nikon Zf Body"},
            { id: 4, name: "nikonz6", category: "Nhiếp Ảnh", price: 44900000,image:"../img/nikonz6.avif", desc: "Máy ảnh Nikon Z6 II Body"},
            { id: 5, name: "sony", category: "Nhiếp Ảnh", price: 44900000,image:"../img/sony.avif", desc: "Máy ảnh Sony Alpha ILCE-6700 / A6700 Body"},

            // --- Thời Trang ---
            { id: 1, name: "giaynam", category: "Thời Trang ", price: 1480000,image:"../img/ga287.jpeg", desc: "Giày nam mới mùa thu"},
            { id: 2, name: "jean", category: "Thời Trang ", price: 890000,image:"../img/jean.jpeg", desc: "Quần Jean Nam Mùa Thu 2025"},
            { id: 3, name: "aokhoa", category: "Thời Trang ", price: 1490000,image:"../img/pa16.jpeg", desc: "Áo khoác da nubuck nam thu đông, ve áo, phong cách biker"},
            { id: 4, name: "somi", category: "Thời Trang ", price: 750000,image:"../img/somi.jpeg", desc: "Áo Sơ Mi Dài Tay Công Sở Nhật Bản Nam"},

        ];

// Phân nhóm sản phẩm theo danh mục        
        const categories = {};
        products.forEach(p => {
            if (!categories[p.category]) categories[p.category] = [];
            categories[p.category].push(p);
        });

        // --- 2. giao diện người dùng ---
        const mainContent = document.getElementById('main-content');
        const navCategories = document.getElementById('nav-categories');
        const footerCategories = document.getElementById('footer-categories');
        const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

        // Categoriesthanh điều hướng và danh mục
        Object.keys(categories).forEach(categoryName => {
            const categoryProducts = categories[categoryName];
            
            // 2.1 thanh điều hướng
            const navItem = `
                <a href="#category-${categoryName.replace(/\s+/g, '-')}" class="block px-4 py-2 text-sm text-gray-700 hover:bg-brand hover:text-white transition">
                    ${categoryName}
                </a>`;
            navCategories.innerHTML += navItem;
            
            // Item
            footerCategories.innerHTML += `<li><a href="#category-${categoryName.replace(/\s+/g, '-')}" class="hover:text-brand">${categoryName}</a></li>`;

            // 2.2 HTML thẻ cho băng chuyền
            const cardsHtml = categoryProducts.map(p => `
                <div class="product-card min-w-[280px] md:min-w-[320px] bg-white rounded-xl shadow-card overflow-hidden border border-gray-100 flex-shrink-0 cursor-pointer group/card select-none">
                    <div class="relative h-64 overflow-hidden">
                        <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-110 pointer-events-none">
                        <button onclick="addToCart(${p.id})" class="absolute bottom-4 right-4 bg-white text-gray-900 w-10 h-10 rounded-full shadow-lg flex items-center justify-center hover:bg-brand hover:text-white transition transform translate-y-14 group-hover/card:translate-y-0 duration-300">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <div class="p-5">
                        <div class="flex justify-between items-start mb-2">
                            <h3 class="text-lg font-bold text-gray-800 line-clamp-1">${p.name}</h3>
                        </div>
                        <p class="text-xs text-gray-500 mb-3 line-clamp-2 min-h-[2.5em]">${p.desc}</p>
                        <div class="flex justify-between items-center">
                            <span class="text-brand font-bold text-lg">${formatCurrency(p.price)}</span>
                        </div>
                    </div>
                </div>
            `).join('');

            // 2.3 HTML phần với logic nút "Xem tất cả"
            const sectionHtml = `
                <section id="category-${categoryName.replace(/\s+/g, '-')}" class="container mx-auto px-6 scroll-mt-24">
                    <div class="flex justify-between items-end mb-8">
                        <div>
                            <span class="text-brand text-sm font-bold uppercase tracking-widest">Bộ Sưu Tập</span>
                            <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mt-2">${categoryName}</h2>
                        </div>
                        <div class="flex space-x-2 hidden md:flex">
                            <button onclick="scrollCategory('${categoryName}', -1)" class="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-brand hover:text-brand transition"><i class="fas fa-arrow-left"></i></button>
                            <button onclick="scrollCategory('${categoryName}', 1)" class="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-brand hover:text-brand transition"><i class="fas fa-arrow-right"></i></button>
                        </div>
                    </div>
                    
                    <!-- Scroll Container: Drag Enabled -->
                    <div id="scroll-${categoryName.replace(/\s+/g, '-')}" class="drag-scroll-container flex gap-6 overflow-x-auto pb-8 hide-scroll scroll-pl-6">
                        ${cardsHtml}
                        
                        <!-- "See More" Card - Opens Modal -->
                        <div onclick="openCategoryModal('${categoryName}')" class="min-w-[200px] flex flex-col items-center justify-center bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 text-gray-400 hover:text-brand hover:border-brand hover:bg-white cursor-pointer transition flex-shrink-0 select-none group/more">
                            <div class="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-3 group-hover/more:scale-110 transition duration-300">
                                <i class="fas fa-arrow-right text-xl"></i>
                            </div>
                            <span class="font-bold text-lg">Xem tất cả</span>
                            <span class="text-sm mt-1">${categoryProducts.length} sản phẩm</span>
                        </div>
                    </div>
                </section>
            `;
            mainContent.innerHTML += sectionHtml;
        });

        // --- 3. LOGIC CỦA CỬA SỔ MODAL "XEM TẤT CẢ" ---
        function openCategoryModal(categoryName) {
            const modal = document.getElementById('category-modal');
            const title = document.getElementById('modal-category-title');
            const content = document.getElementById('modal-category-content');
            title.textContent = categoryName;
            const categoryProducts = products.filter(p => p.category === categoryName);
            content.innerHTML = categoryProducts.map(p => `
                <div class="bg-white rounded-xl shadow-sm hover:shadow-xl transition duration-300 border border-gray-100 overflow-hidden group">
                    <div class="relative h-48 overflow-hidden">
                        <img src="${p.image}" class="w-full h-full object-cover transition duration-500 group-hover:scale-110">
                        <button onclick="addToCart(${p.id}); event.stopPropagation();" class="absolute bottom-3 right-3 bg-brand text-white w-8 h-8 rounded-full shadow-lg flex items-center justify-center hover:bg-brand-dark transition transform translate-y-10 group-hover:translate-y-0">
                            <i class="fas fa-plus text-xs"></i>
                        </button>
                    </div>
                    <div class="p-4">
                        <h4 class="font-bold text-gray-800 line-clamp-1 mb-1">${p.name}</h4>
                        <p class="text-brand font-bold text-sm mb-2">${formatCurrency(p.price)}</p>
                        <p class="text-xs text-gray-500 line-clamp-2">${p.desc}</p>
                    </div>
                </div>
            `).join('');
            modal.classList.remove('hidden');
            setTimeout(() => modal.classList.remove('opacity-0'), 10);
            document.body.style.overflow = 'hidden';
        }

        function closeCategoryModal() {
            const modal = document.getElementById('category-modal');
            modal.classList.add('opacity-0');
            setTimeout(() => modal.classList.add('hidden'), 300);
            document.body.style.overflow = 'auto';
        }

// --- 4. LOGIC KÉO CUỘN ---
        const sliders = document.querySelectorAll('.drag-scroll-container');
        sliders.forEach(slider => {
            let isDown = false, startX, scrollLeft;
            slider.addEventListener('mousedown', (e) => {
                isDown = true;
                slider.classList.add('active');
                startX = e.pageX - slider.offsetLeft;
                scrollLeft = slider.scrollLeft;
            });
            slider.addEventListener('mouseleave', () => { isDown = false; slider.classList.remove('active'); });
            slider.addEventListener('mouseup', () => { isDown = false; slider.classList.remove('active'); });
            slider.addEventListener('mousemove', (e) => {
                if (!isDown) return;
                e.preventDefault();
                const x = e.pageX - slider.offsetLeft;
                const walk = (x - startX) * 2;
                slider.scrollLeft = scrollLeft - walk;
            });
        });

        // --- 5. LOGIC CUỘN NÚT ---
        function scrollCategory(catName, direction) {
            const id = 'scroll-' + catName.replace(/\s+/g, '-');
            const container = document.getElementById(id);
            container.scrollBy({ left: direction * 350, behavior: 'smooth' });
        }

        // --- 6. MODAL & LOGIC XÁC THỰC (ĐÃ CẬP NHẬT) ---
        function toggleAuthModal() {
            const overlay = document.getElementById('auth-overlay');
            const modal = document.getElementById('auth-modal');
            const isHidden = overlay.classList.contains('hidden');

            if (isHidden) {
                overlay.classList.remove('hidden');
                setTimeout(() => {
                    overlay.classList.remove('opacity-0');
                    modal.classList.remove('scale-95');
                    modal.classList.add('scale-100');
                }, 10);
            } else {
                overlay.classList.add('opacity-0');
                modal.classList.remove('scale-100');
                modal.classList.add('scale-95');
                setTimeout(() => overlay.classList.add('hidden'), 300);
            }
        }

        function switchAuthTab(tab) {
            const btnLogin = document.getElementById('tab-login');
            const btnRegister = document.getElementById('tab-register');
            const formLogin = document.getElementById('form-login');
            const formRegister = document.getElementById('form-register');

            if (tab === 'login') {
                btnLogin.className = "flex-1 py-4 font-bold text-brand border-b-2 border-brand hover:bg-gray-50 transition";
                btnRegister.className = "flex-1 py-4 font-bold text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition";
                formLogin.classList.remove('hidden');
                formRegister.classList.add('hidden');
            } else {
                btnLogin.className = "flex-1 py-4 font-bold text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition";
                btnRegister.className = "flex-1 py-4 font-bold text-brand border-b-2 border-brand hover:bg-gray-50 transition";
                formLogin.classList.add('hidden');
                formRegister.classList.remove('hidden');
            }
        }

        function handleAuth(e, type) {
            e.preventDefault();
            
            if (type === 'register') {
                const name = document.getElementById('reg-name').value;
                const email = document.getElementById('reg-email').value;
                const password = document.getElementById('reg-password').value;

                // Kiểm tra email trùng
                if (registeredUsers.find(u => u.email === email)) {
                    showToast("Email này đã được đăng ký!", 'error');
                    return;
                }

                // Lưu user
                registeredUsers.push({ name, email, password });
                showToast("Đăng ký thành công! Vui lòng đăng nhập.");
                
                // Chuyển sang tab đăng nhập và điền sẵn email
                switchAuthTab('login');
                document.getElementById('login-email').value = email;
                
            } else if (type === 'login') {
                const email = document.getElementById('login-email').value;
                const password = document.getElementById('login-password').value;

                const user = registeredUsers.find(u => u.email === email && u.password === password);

                if (user) {
                    currentUser = user;
                    showToast(`Xin chào, ${user.name}!`);
                    toggleAuthModal();
                    updateUserIcon(true);
                } else {
                    showToast("Email hoặc mật khẩu không đúng!", 'error');
                }
            }
        }

        function updateUserIcon(isLoggedIn) {
            const btn = document.getElementById('user-btn');
            if (isLoggedIn && currentUser) {
                // Hiển thị chữ cái đầu tên
                btn.innerHTML = `<span class="font-bold text-brand bg-brand/10 w-8 h-8 flex items-center justify-center rounded-full border border-brand/20">${currentUser.name.charAt(0).toUpperCase()}</span>`;
                btn.title = currentUser.name;
            } else {
                btn.innerHTML = `<i class="far fa-user text-xl"></i>`;
                btn.title = "Tài khoản";
            }
        }


        // --- 7. giỏ hàng ---
        let cart = [];

        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;
            const existingItem = cart.find(item => item.id === productId);
            if (existingItem) existingItem.quantity += 1;
            else cart.push({ ...product, quantity: 1 });
            updateCartUI();
            showToast(`Đã thêm <b>${product.name}</b>`);
            toggleCart(true); 
        }

        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCartUI();
        }

        function updateQuantity(productId, change) {
            const item = cart.find(i => i.id === productId);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) removeFromCart(productId);
                else updateCartUI();
            }
        }

        function updateCartUI() {
            const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
            const badge = document.getElementById('cart-count');
            badge.textContent = totalCount;
            
            if (totalCount > 0) {
                badge.classList.remove('scale-0');
                badge.classList.add('scale-100');
            } else {
                badge.classList.add('scale-0');
                badge.classList.remove('scale-100');
            }

            const cartItemsContainer = document.getElementById('cart-items');
            const cartTotalEl = document.getElementById('cart-total');
            
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = `
                    <div class="text-center text-gray-400 mt-10">
                        <i class="fas fa-shopping-cart text-4xl mb-4 opacity-30"></i>
                        <p>Giỏ hàng đang trống</p>
                    </div>`;
                cartTotalEl.textContent = '0₫';
                return;
            }

            let html = '';
            let total = 0;
            cart.forEach(item => {
                total += item.price * item.quantity;
                html += `
                    <div class="flex gap-4 mb-4 select-none">
                        <img src="${item.image}" class="w-16 h-16 object-cover rounded" alt="${item.name}">
                        <div class="flex-1">
                            <h4 class="font-bold text-sm line-clamp-1">${item.name}</h4>
                            <p class="text-brand text-xs font-bold mb-1">${formatCurrency(item.price)}</p>
                            <div class="flex items-center gap-2">
                                <button onclick="updateQuantity(${item.id}, -1)" class="w-5 h-5 bg-gray-200 rounded text-xs">-</button>
                                <span class="text-xs font-bold">${item.quantity}</span>
                                <button onclick="updateQuantity(${item.id}, 1)" class="w-5 h-5 bg-gray-200 rounded text-xs">+</button>
                            </div>
                        </div>
                    </div>`;
            });
            cartItemsContainer.innerHTML = html;
            cartTotalEl.textContent = formatCurrency(total);
        }

        function toggleCart(forceOpen = null) {
            const sidebar = document.getElementById('cart-sidebar');
            const overlay = document.getElementById('cart-overlay');
            const isOpen = !sidebar.classList.contains('translate-x-full');
            const shouldOpen = forceOpen !== null ? forceOpen : !isOpen;

            if (shouldOpen) {
                sidebar.classList.remove('translate-x-full');
                overlay.classList.remove('hidden');
                setTimeout(() => overlay.classList.remove('opacity-0'), 10);
            } else {
                sidebar.classList.add('translate-x-full');
                overlay.classList.add('opacity-0');
                setTimeout(() => overlay.classList.add('hidden'), 300);
            }
        }

        let toastTimeout;
        function showToast(message, type = 'success') {
            const toast = document.getElementById('toast');
            const msgEl = document.getElementById('toast-message');
            const iconEl = document.getElementById('toast-icon');

            msgEl.innerHTML = message;
            
            // Đổi màu icon dựa trên loại thông báo
            if (type === 'error') {
                iconEl.className = 'fas fa-exclamation-circle text-red-400';
            } else {
                iconEl.className = 'fas fa-check-circle text-green-400';
            }

            toast.classList.remove('translate-y-20', 'opacity-0');
            if (toastTimeout) clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                toast.classList.add('translate-y-20', 'opacity-0');
            }, 3000);
        }

        function checkout() {
            if (!currentUser) {
                showToast("Vui lòng đăng nhập để thanh toán!", 'error');
                toggleAuthModal();
                return;
            }
            if(cart.length === 0) return;
            showToast("Thanh toán thành công (Demo)!");
            cart = [];
            updateCartUI();
            toggleCart(false);
        }