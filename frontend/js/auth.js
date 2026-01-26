// Auth JS file
// Handles login/signup logic and dashboard redirection

document.addEventListener('DOMContentLoaded', () => {
	// Registration (Sign Up)


	const signUpForm = document.getElementById('signUpForm');
	if (signUpForm) {
		signUpForm.querySelector('.submit-btn').addEventListener('click', async (e) => {
			e.preventDefault();
			const name = document.getElementById('signup-name').value;
			const email = document.getElementById('signup-email').value;
			const password = document.getElementById('signup-password').value;
			// Get selected role
			const role = signUpForm.querySelector('.role-group .role-option.active .role-title').textContent.trim().toLowerCase();
			let endpoint = '';
			if (role === 'student') endpoint = '/register/student';
			else if (role === 'teacher') endpoint = '/register/teacher';
			else if (role === 'admin') { alert('Admin registration not allowed.'); return; }
			const res = await fetch(`http://localhost:5000${endpoint}`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, email, password })
			});
			const data = await res.json();
			alert(data.message);
			// Optionally, redirect to login or dashboard
		});
	}

	// Login (Sign In)


	const signInForm = document.getElementById('signInForm');
	if (signInForm) {
		signInForm.querySelector('.submit-btn').addEventListener('click', async (e) => {
			e.preventDefault();
			const email = document.getElementById('login-email').value;
			const password = document.getElementById('login-password').value;
			// Get selected role
			const role = signInForm.querySelector('.role-group .role-option.active .role-title').textContent.trim().toLowerCase();
			try {
				const res = await fetch('http://localhost:5000/login', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ email, password, role })
				});
				const data = await res.json();
				if (res.ok && data.role) {
					if (data.role === 'student') window.location.href = 'dashboards/student_dashboard.html';
					else if (data.role === 'teacher') window.location.href = 'dashboards/teacher_dashboard.html';
					else if (data.role === 'admin') window.location.href = 'dashboards/admin_dashboard.html';
				} else {
					alert(data.message || 'Login failed!');
				}
			} catch (err) {
				alert('Network error during login.');
			}
		});
	}
});
