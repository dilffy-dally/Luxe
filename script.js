/* Define the movement */
@keyframes fadeUp {
    0% {
        opacity: 0;
        transform: translateY(30px); /* Starts 30px lower */
    }
    100% {
        opacity: 1;
        transform: translateY(0);    /* Ends at its natural position */
    }
}

/* Apply it to your text classes */
.fade-up {
    animation: fadeUp 1.2s ease-out forwards; 
    /* 1.2s is the duration; 'forwards' keeps it visible after it finishes */
}

// 1. Header Scroll Effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.main-header');
    if (window.scrollY > 50) {
        header.style.background = "rgba(255, 255, 255, 0.95)";
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
    } else {
        header.style.background = "transparent";
        header.style.boxShadow = "none";
    }
});

// 2. Button Actions (Smooth Scroll)
document.querySelector('.cta-button')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('.about-section').scrollIntoView({ behavior: 'smooth' });
});

// 3. Contact Form Submission
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const button = contactForm.querySelector('button');
        button.innerText = "SENDING...";
        
        // Simulating an API call
        setTimeout(() => {
            alert("Thank you! Our concierge will contact you shortly.");
            button.innerText = "SEND MESSAGE";
            contactForm.reset();
        }, 1500);
    });
}

// 1. Select the button using its class
const viewBtn = document.querySelector('.cta-button');

// 2. Add the click event
viewBtn.addEventListener('click', function(event) {
    // Stops the default '#' behavior
    event.preventDefault(); 
    
    console.log("Redirecting to Content...");
    
    // 3. Redirect to the content page
    window.location.href = "content.html"; 
});

document.addEventListener('DOMContentLoaded', () => {
    const viewBtn = document.querySelector('.cta-button');
    viewBtn.addEventListener('click', () => {
        window.location.href = "content.html";
    });
});