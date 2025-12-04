document.addEventListener('DOMContentLoaded', () => {
	const showLogin = document.getElementById('showLogin');
	const showRegister = document.getElementById('showRegister');
	const loginForm = document.getElementById('loginForm');
	const registerForm = document.getElementById('registerForm');
	const formTitle = document.getElementById('formTitle');
	const loginMsg = document.getElementById('loginMsg');
	const regMsg = document.getElementById('regMsg');

	function setMode(mode){
		if(mode === 'login'){
			showLogin.classList.add('active');
			showRegister.classList.remove('active');
			loginForm.classList.add('active');
			registerForm.classList.remove('active');
			formTitle.textContent = 'Login';
			loginMsg.textContent = '';
			regMsg.textContent = '';
		} else {
			showRegister.classList.add('active');
			showLogin.classList.remove('active');
			registerForm.classList.add('active');
			loginForm.classList.remove('active');
			formTitle.textContent = 'Create account';
			loginMsg.textContent = '';
			regMsg.textContent = '';
		}
		// focus the first input of the active form for better UX
		const activeForm = mode === 'login' ? loginForm : registerForm;
		const firstInput = activeForm.querySelector('input');
		if(firstInput){
			firstInput.focus();
			if(typeof firstInput.select === 'function') firstInput.select();
		}
	}

	showLogin.addEventListener('click', () => setMode('login'));
	showRegister.addEventListener('click', () => setMode('register'));

	loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginMsg.style.color = '#ffd6d6';

    const email = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPass').value;

    if (!email || !pass) {
        loginMsg.textContent = "Please fill in all fields.";
        return;
    }

    try {
        const res = await fetch("http://localhost:3000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password: pass })
        });

        const data = await res.json();

        if (!res.ok) {
            loginMsg.style.color = "#ffd6d6";
            loginMsg.textContent = data.message;
            return;
        }

        loginMsg.style.color = "#c8ffd6";
        loginMsg.textContent = "Login Successful!";

        setTimeout(() => {
            window.location.href = "dashboard.html"; // redirect
        }, 1200);

    } catch (err) {
        loginMsg.textContent = "Server error!";
    }
});


	registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    regMsg.style.color = '#ffd6d6';

    const name = document.getElementById('regName').value.trim();
    const username = document.getElementById('regUsername').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const pass = document.getElementById('regPass').value;
    const phone = document.getElementById('regPhone').value.trim();

    // validation yahan rahe gi...

    try {
        const res = await fetch("http://localhost:3000/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, username, email, password: pass, phone })
        });

        const data = await res.json();

        if (!res.ok) {
            regMsg.style.color = "#ffd6d6";
            regMsg.textContent = data.message;
            return;
        }

        regMsg.style.color = "#c8ffd6";
        regMsg.textContent = data.message;

        setTimeout(() => setMode("login"), 1500);

    } catch (error) {
        regMsg.textContent = "Server error!";
    }
});


	// ensure initial focus on page load
	setMode('login');
});