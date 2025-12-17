// 1. Lấy dữ liệu
    const isLogin = localStorage.getItem("isLogin");
    const username = localStorage.getItem("username") || "bạn"; 

    // Lấy các phần tử HTML
    const userLink = document.getElementById("user-link");       // Nút chứa icon
    const userGreeting = document.getElementById("user-greeting"); // Dòng chữ xin chào

    // 2. Kiểm tra Logic
    if (isLogin === "true") {
        // --- NẾU ĐÃ ĐĂNG NHẬP ---
        
        // BƯỚC QUAN TRỌNG: Ẩn icon đi
        if (userLink) {
            userLink.style.display = "none";
        }

        // Hiện dòng chữ chào và điền tên vào
        if (userGreeting) {
            userGreeting.classList.remove("hidden"); // Bỏ class ẩn
            userGreeting.innerHTML = `Xin chào, <span class="text-brand font-bold">${username}</span>`;
        }

    } else {
        // --- NẾU CHƯA ĐĂNG NHẬP ---
        // Ẩn menu dropdown (để người dùng không hover vào khoảng trắng mà hiện menu)
        const dropdown = document.querySelector(".user-dropdown-content");
        if(dropdown) dropdown.style.display = "none";
    }

    // Hàm đăng xuất cũ của bạn
    function logout() {
        localStorage.removeItem("isLogin");
        localStorage.removeItem("username");
        alert("Đã đăng xuất!");
        window.location.href = "dangnhap.html";
    }