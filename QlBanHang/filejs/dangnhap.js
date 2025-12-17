function showRegister() {
  document.getElementById("login-form").classList.remove("active");
  document.getElementById("register-form").classList.add("active");
}

function showLogin() {
  document.getElementById("register-form").classList.remove("active");
  document.getElementById("login-form").classList.add("active");
}

function login(e) {
  e.preventDefault();

  const email = document.getElementById("login-email").value;

  localStorage.setItem("isLogin", "true");
  localStorage.setItem("userEmail", email);

  window.location.href = "trangchu.html";
}

function register(e) {
  e.preventDefault();

  const name = document.getElementById("reg-name").value;

  localStorage.setItem("isLogin", "true");
  localStorage.setItem("userName", name);

  window.location.href = "trangchu.html";
}
