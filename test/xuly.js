// ===== ĐĂNG KÝ =====
function register() {
    let user = document.getElementById("regUser").value.trim();
    let pass = document.getElementById("regPass").value.trim();
    let msg = document.getElementById("regMessage");

    if (user === "" || pass === "") {
        msg.innerHTML = "<span class='text-danger'>Không được để trống!</span>";
        return;
    }

    // Lấy danh sách tài khoản (nếu có)
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Kiểm tra username tồn tại
    let exists = users.find(u => u.username === user);
    if (exists) {
        msg.innerHTML = "<span class='text-danger'>Tài khoản đã tồn tại!</span>";
        return;
    }

    // Thêm tài khoản mới
    users.push({ username: user, password: pass });
    localStorage.setItem("users", JSON.stringify(users));

    msg.innerHTML = "<span class='text-success'>Đăng ký thành công!</span>";
}

// ===== ĐĂNG NHẬP =====
function login() {
    let user = document.getElementById("loginUser").value.trim();
    let pass = document.getElementById("loginPass").value.trim();
    let msg = document.getElementById("loginMessage");

    if (user === "" || pass === "") {
        msg.innerHTML = "Không được để trống!";
        return;
    }

    // Lấy danh sách tài khoản
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Tìm tài khoản
    let valid = users.find(u => u.username === user && u.password === pass);

    if (valid) {
        msg.classList.remove("text-danger");
        msg.classList.add("text-success");
        msg.innerHTML = "Đăng nhập thành công!";

        // Chuyển trang sau 1s
        setTimeout(() => {
            window.location.href = "index.html"; // đổi sang trang bạn muốn
        }, 1000);

    } else {
        msg.classList.add("text-danger");
        msg.innerHTML = "Sai tài khoản hoặc mật khẩu!";
    }
}
