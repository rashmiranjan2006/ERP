//login js
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Elements for Form Switching
    const signInToggle = document.getElementById('signInToggle');
    const signUpToggle = document.getElementById('signUpToggle');
    const toggleContainer = document.getElementById('toggleContainer');
    const signInForm = document.getElementById('signInForm');
    const signUpForm = document.getElementById('signUpForm');
    const switchToSignUp = document.getElementById('switchToSignUp');
    const switchToSignIn = document.getElementById('switchToSignIn');

    // Logic to show Sign Up
    function showSignUp() {
        toggleContainer.classList.add('signup-active');
        signInToggle.classList.remove('active');
        signUpToggle.classList.add('active');
        signInForm.classList.remove('active-form');
        setTimeout(() => {
            signUpForm.classList.add('active-form');
        }, 150);
    }

    // Logic to show Sign In
    function showSignIn() {
        toggleContainer.classList.remove('signup-active');
        signUpToggle.classList.remove('active');
        signInToggle.classList.add('active');
        signUpForm.classList.remove('active-form');
        setTimeout(() => {
            signInForm.classList.add('active-form');
        }, 150);
    }

    // Event Listeners for switching
    signUpToggle.addEventListener('click', showSignUp);
    signInToggle.addEventListener('click', showSignIn);
    switchToSignUp.onclick = (e) => { e.preventDefault(); showSignUp(); };
    switchToSignIn.onclick = (e) => { e.preventDefault(); showSignIn(); };


    // 2. Role Selection Logic
    document.querySelectorAll('.role-group').forEach(group => {
        const options = group.querySelectorAll('.role-option');
        options.forEach(option => {
            option.addEventListener('click', () => {
                options.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');
            });
        });
    });


    // 3. Password Visibility Logic
    const passwordToggles = document.querySelectorAll('.password-toggle');
    
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            // Find the specific input field inside the same wrapper
            const passwordInput = this.parentElement.querySelector('input');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                // Change icon to 'eye off'
                this.textContent = 'visibility_off_outlined';
            } else {
                passwordInput.type = 'password';
                // Change icon back to 'eye on'
                this.textContent = 'visibility_outlined';
            }
        });
    });
});