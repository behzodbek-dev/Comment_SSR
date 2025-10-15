const form = document.getElementById('registerForm');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

const usernameError = document.getElementById('usernameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const successMessage = document.getElementById('successMessage');

function validateEmail(email) {
  // Simple email regex
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
  
    // Reset errors and success message
    usernameError.classList.add('hidden');
    emailError.classList.add('hidden');
    passwordError.classList.add('hidden');
    successMessage.classList.add('hidden');
  
    let valid = true;
  
    if (usernameInput.value.trim().length < 3) {
      usernameError.classList.remove('hidden');
      valid = false;
    }
  
    if (!validateEmail(emailInput.value.trim())) {
      emailError.classList.remove('hidden');
      valid = false;
    }
  
    if (passwordInput.value.length < 6) {
      passwordError.classList.remove('hidden');
      valid = false;
    }
  
    if (valid) {
      // Prepare data to send
      const data = {
        username: usernameInput.value.trim(),
        email: emailInput.value.trim(),
        password: passwordInput.value,
      };
      
      const fetchData = await fetch("http://localhost:4000/api/auth/register", {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(data)
      });
      const res = await fetchData.json();
      console.log(res)
      if(res.status != 200) return alert(res.message);
      if(res.status == 200){
        window.localStorage.setItem("token", res.token);
        window.location.reload();
        window.location.href = "/chat.html";
      };
  };
})

const loginBtn = document.getElementById('loginBtn');
loginBtn.addEventListener('click', async () => {
  const res = await fetch("http://localhost:4000/login.html");
  if (res.status === 200) {
    window.location.href = "/login.html";
  } else {
    return alert(res.message);
  };
});