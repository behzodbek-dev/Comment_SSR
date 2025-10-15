const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const userInp = document.getElementById('username');

const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const successMessage = document.getElementById('successMessage');

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
  
    emailError.classList.add('hidden');
    passwordError.classList.add('hidden');
    successMessage.classList.add('hidden');
  
    let valid = true;
  
    if (!validateEmail(emailInput.value.trim())) {
      emailError.classList.remove('hidden');
      valid = false;
    };
  
    if (passwordInput.value.length < 6) {
      passwordError.classList.remove('hidden');
      valid = false;
    };

    if(userInp.value.length < 2){
      valid = false;
    };
  
    if (valid) {
      const data = {
        email: emailInput.value.trim(),
        password: passwordInput.value.trim(),
        username: userInp.value.trim()
      };

      const fetchData = await fetch("http://localhost:4000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-type": "application/json"
        },
        body: JSON.stringify(data)
      });
      const res = await fetchData.json();
      if(res.status != 200) return alert(res.message);
      if(res.status == 200){
        window.localStorage.setItem("token", res.token)
        window.location.reload();
        return window.location.href = "/chat.html"
      };
    };
  });
  