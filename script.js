function togglePassword() {
  const passwordInput = document.getElementById("password");
  const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
  passwordInput.setAttribute("type", type);
}

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  const errorMsg = document.getElementById("error-msg");

  if (username === "" || password === "") {
    errorMsg.textContent = "يرجى ملء جميع الحقول.";
    return;
  }

  if (username === "admin" && password === "1234") {
    errorMsg.textContent = "";
  } else {
    errorMsg.textContent = "اسم المستخدم أو كلمة المرور غير صحيحة.";
  }
});
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("error-msg");

  const phoneRegex = /^07[0-9]{8}$/;

  if (!phoneRegex.test(username)) {
    errorMsg.textContent = "الرقم يجب أن يبدأ بـ 07 ويتكوّن من 10 أرقام فقط.";
    return;
  }

  if (password === "") {
    errorMsg.textContent = "يرجى إدخال كلمة المرور.";
    return;
  }

  errorMsg.textContent = "";
});
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("error-msg");

  const phoneRegex = /^07[0-9]{8}$/;
  const arabicRegex = /[\u0600-\u06FF]/; 

  if (!phoneRegex.test(username)) {
    errorMsg.textContent = "الرقم يجب أن يبدأ بـ 07 ويتكوّن من 10 أرقام فقط.";
    return;
  }

  if (arabicRegex.test(password)) {
    errorMsg.textContent = "كلمة المرور يجب أن تحتوي على الحروف الإنجليزية أو أرقام ورموز فقط.";
    return;
  }

  errorMsg.textContent = "";
});

  const usernameInput = document.getElementById('username');

  usernameInput.addEventListener('input', () => {
    usernameInput.setCustomValidity('');
  });

  usernameInput.addEventListener('invalid', (e) => {
    if (usernameInput.validity.valueMissing) {
      usernameInput.setCustomValidity('الرجاء إدخال رقم الهاتف');
    } else if (usernameInput.validity.patternMismatch) {
      usernameInput.setCustomValidity('رقم الهاتف غير صحيح او غير مسجل في الحفظة');
    } else if (usernameInput.validity.tooShort || usernameInput.validity.tooLong) {
      usernameInput.setCustomValidity('يجب ادخال رقم صحيح ');
    } else {
      usernameInput.setCustomValidity('');
    }
  });