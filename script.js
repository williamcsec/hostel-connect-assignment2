/**
 * NITK Hostel Connect - JavaScript Interactivity
 */

document.addEventListener('DOMContentLoaded', () => {
    // Nav shadow on scroll
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            nav.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            nav.style.boxShadow = 'none';
            nav.style.background = 'rgba(255, 255, 255, 0.85)';
        }
    });

    // Highlighting active nav link based on scroll section
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active-link');
            if (link.getAttribute('href').includes(current) && current !== null) {
                link.classList.add('active-link');
            }
        });
    });
});

/**
 * Handle Login Form Submission
 */
function handleLogin(e) {
    e.preventDefault();
    const id = document.getElementById('id').value;
    const password = document.getElementById('password').value;

    if (id && password) {
        // Mock success
        alert(`Welcome, ${id}! Redirecting to your dashboard...`);
        window.location.href = 'index.html';
    } else {
        alert('Please enter valid credentials.');
    }
    return false;
}

/**
 * Handle Leave Form Submission
 */
function handleLeaveSubmit(e) {
    e.preventDefault();
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;

    if (new Date(startDate) > new Date(endDate)) {
        alert('Error: "From Date" cannot be after "To Date".');
        return false;
    }

    // Success styling/message
    const form = document.getElementById('leaveForm');
    form.innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <div style="font-size: 5rem; margin-bottom: 20px;">✅</div>
            <h2 style="color: var(--primary); margin-bottom: 15px;">Application Submitted!</h2>
            <p>Your leave request has been sent to the Warden for approval. You will receive an email confirmation shortly.</p>
            <br>
            <a href="index.html" class="btn-primary" style="display: inline-block;">Back to Home</a>
        </div>
    `;
    
    console.log("Leave Application Data Processed Successfully.");
    return false;
}
