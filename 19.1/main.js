document
  .getElementById("registerForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirmPassword");

    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const confirmPasswordError = document.getElementById(
      "confirmPasswordError",
    );

    emailError.textContent = "";
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";

    let isValid = true;
    if (emailInput.value.trim() === "") {
      emailError.textContent = "Email không được bỏ trống.";
      isValid = false;
    }

    if (passwordInput.value.trim() === "") {
      passwordError.textContent = "Mật khẩu không được bỏ trống.";
      isValid = false;
    }

    if (confirmPasswordInput.value.trim() === "") {
      confirmPasswordError.textContent = "Vui lòng xác nhận lại mật khẩu.";
      isValid = false;
    } else if (passwordInput.value !== confirmPasswordInput.value) {
      confirmPasswordError.textContent = "Xác nhận mật khẩu không trùng khớp.";
      isValid = false;
    }
    if (!isValid) return;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const isEmailExist = users.some(
      (user) => user.email === emailInput.value.trim(),
    );

    if (isEmailExist) {
      emailError.textContent = "Email này đã được đăng ký!";
      return;
    }
    const newUser = {
      email: emailInput.value.trim(),
      password: passwordInput.value,
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Đăng ký tài khoản thành công!");
    document.getElementById("registerForm").reset();
  });
