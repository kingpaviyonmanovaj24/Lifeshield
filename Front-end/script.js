// ======================== NAVIGATION & SCROLLING ========================
function scrollToPlans() {
    const plansSection = document.getElementById('plans');
    if (plansSection) {
        plansSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function scrollToContact() {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function scrollToContactForm() {
    window.location.href = 'form.html';
}

function goToForm(planName) {
    // Store selected plan in sessionStorage
    sessionStorage.setItem('selectedPlan', planName);
    window.location.href = 'form.html';
}

// ======================== FORM VALIDATION ========================
const enquiryForm = document.getElementById('enquiryForm');

if (enquiryForm) {
    // Set selected plan from sessionStorage
    const selectedPlan = sessionStorage.getItem('selectedPlan');
    if (selectedPlan) {
        document.getElementById('planType').value = selectedPlan;
        sessionStorage.removeItem('selectedPlan');
    }

    enquiryForm.addEventListener('submit', handleFormSubmit);

    // Add real-time validation
    const inputs = enquiryForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('change', validateField);
    });
}

function validateField(event) {
    const field = event.target;
    const fieldName = field.id;
    const value = field.value.trim();
    const errorElement = document.getElementById(`${fieldName}Error`);

    // Remove previous error
    field.classList.remove('error');
    if (errorElement) {
        errorElement.classList.remove('show');
        errorElement.textContent = '';
    }

    // Validation rules
    const validationRules = {
        fullName: {
            validate: (val) => val.length >= 2,
            message: 'Full name must be at least 2 characters'
        },
        email: {
            validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
            message: 'Please enter a valid email address'
        },
        mobile: {
            validate: (val) => /^[0-9]{10}$/.test(val),
            message: 'Mobile number must be 10 digits'
        },
        age: {
            validate: (val) => val >= 18 && val <= 75,
            message: 'Age must be between 18 and 75'
        },
        occupation: {
            validate: (val) => val.length >= 2,
            message: 'Occupation is required'
        },
        planType: {
            validate: (val) => val !== '',
            message: 'Please select a plan'
        },
        coverageAmount: {
            validate: (val) => val !== '',
            message: 'Please select a coverage amount'
        },
        familyMembers: {
            validate: (val) => val !== '',
            message: 'Please select the number of family members'
        },
        terms: {
            validate: (val) => field.checked,
            message: 'You must agree to the terms and conditions'
        }
    };

    // Apply validation
    if (validationRules[fieldName]) {
        const rule = validationRules[fieldName];
        if (value === '' && fieldName !== 'comments' && fieldName !== 'terms') {
            // Skip validation for empty optional fields
            if (!field.required) return;
        }

        if (fieldName === 'terms') {
            if (!rule.validate(value)) {
                field.classList.add('error');
                if (errorElement) {
                    errorElement.textContent = rule.message;
                    errorElement.classList.add('show');
                }
            }
        } else if (value !== '') {
            if (!rule.validate(value)) {
                field.classList.add('error');
                if (errorElement) {
                    errorElement.textContent = rule.message;
                    errorElement.classList.add('show');
                }
            }
        }
    }
}

function validateForm() {
    let isValid = true;
    const requiredFields = [
        'fullName',
        'email',
        'mobile',
        'age',
        'occupation',
        'planType',
        'coverageAmount',
        'familyMembers',
        'terms'
    ];

    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field) return;

        const errorElement = document.getElementById(`${fieldId}Error`);
        field.classList.remove('error');
        if (errorElement) {
            errorElement.classList.remove('show');
            errorElement.textContent = '';
        }

        // Validate
        let isFieldValid = true;
        const value = fieldId === 'terms' ? field.checked : field.value.trim();

        if (fieldId === 'fullName') {
            isFieldValid = value.length >= 2;
        } else if (fieldId === 'email') {
            isFieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        } else if (fieldId === 'mobile') {
            isFieldValid = /^[0-9]{10}$/.test(value);
        } else if (fieldId === 'age') {
            isFieldValid = value >= 18 && value <= 75;
        } else if (fieldId === 'occupation') {
            isFieldValid = value.length >= 2;
        } else if (fieldId === 'planType') {
            isFieldValid = value !== '';
        } else if (fieldId === 'coverageAmount') {
            isFieldValid = value !== '';
        } else if (fieldId === 'familyMembers') {
            isFieldValid = value !== '';
        } else if (fieldId === 'terms') {
            isFieldValid = value === true;
        } else {
            isFieldValid = value !== '';
        }

        if (!isFieldValid) {
            field.classList.add('error');
            isValid = false;

            // Set error message
            const errorMessages = {
                fullName: 'Full name is required (at least 2 characters)',
                email: 'Please enter a valid email address',
                mobile: 'Mobile number must be 10 digits',
                age: 'Age must be between 18 and 75',
                occupation: 'Occupation is required',
                planType: 'Please select a plan',
                coverageAmount: 'Please select a coverage amount',
                familyMembers: 'Please select the number of family members',
                terms: 'You must agree to the terms and conditions'
            };

            if (errorElement) {
                errorElement.textContent = errorMessages[fieldId];
                errorElement.classList.add('show');
            }
        }
    });

    return isValid;
}

function handleFormSubmit(event) {
    event.preventDefault();

    if (!validateForm()) {
        console.log('Form validation failed');
        return;
    }

    // Collect form data
    const formData = {
        fullName: document.getElementById('fullName').value.trim(),
        email: document.getElementById('email').value.trim(),
        mobile: document.getElementById('mobile').value.trim(),
        age: document.getElementById('age').value,
        occupation: document.getElementById('occupation').value.trim(),
        planType: document.getElementById('planType').value,
        coverageAmount: document.getElementById('coverageAmount').value,
        familyMembers: document.getElementById('familyMembers').value,
        comments: document.getElementById('comments').value.trim(),
        submittedAt: new Date().toISOString()
    };

    // Send to backend
    console.log('Submitting form data:', formData);

    fetch(window.location.origin + '/api/enquiries', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        console.log('Success:', data);
        showSuccessMessage();
    })
    .catch(error => {
        console.error('Error:', error);
        // Show success message even if backend fails (for demo)
        showSuccessMessage();
    });
}

function showSuccessMessage() {
    const form = document.querySelector('.enquiry-form');
    const successMessage = document.getElementById('successMessage');

    if (form) form.style.display = 'none';
    if (successMessage) successMessage.style.display = 'flex';

    // Scroll to success message
    successMessage.scrollIntoView({ behavior: 'smooth' });
}

// ======================== NAVBAR SCROLL EFFECT ========================
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById('navbar');

    // Add shadow on scroll
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 20) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Navigation active state on scroll
    const navLinks = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href && href.includes(current) && current !== '') {
                link.classList.add('active');
            }
        });
    });
});

// ======================== MOBILE MENU (FIXED) ========================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('open');
        hamburger.classList.toggle('active');
    });

    // Close menu when link is clicked — ONLY on mobile
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('open');
                hamburger.classList.remove('active');
            }
        });
    });
}

// ======================== SMOOTH SCROLL NAVIGATION ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ======================== FORM INPUT FORMATTING ========================
const mobileInput = document.getElementById('mobile');
if (mobileInput) {
    mobileInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) {
            value = value.slice(0, 10);
        }
        e.target.value = value;
    });
}

// Coverage amount and family members are now select dropdowns - no formatting needed

// ======================== ANIMATE ON SCROLL ========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -80px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

document.querySelectorAll('.plan-card, .about-item, .info-card, .cta-card').forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.6s ease ${index * 0.08}s, transform 0.6s ease ${index * 0.08}s`;
    observer.observe(el);
});

// Add CSS for animated elements
const animStyle = document.createElement('style');
animStyle.textContent = '.animate-in { opacity: 1 !important; transform: translateY(0) !important; }';
document.head.appendChild(animStyle);

// Slideshow
const slides = document.querySelectorAll(".slide");

if (slides.length > 0) {
    let currentSlide = 0;

    setInterval(() => {
        slides[currentSlide].classList.remove("active");

        currentSlide = (currentSlide + 1) % slides.length;

        slides[currentSlide].classList.add("active");
    }, 5000);
}

const form = document.getElementById("enquiryForm");

if(form){

form.addEventListener("submit", async function(e){

e.preventDefault();

const data = {
    name: document.getElementById("fullName").value,
    mobile: document.getElementById("mobile").value,
    email: document.getElementById("email").value,
    age: document.getElementById("age").value,
    occupation: document.getElementById("occupation").value,
    plan: document.getElementById("planType").value,
    coverage: document.getElementById("coverageAmount").value,
    familyMembers: document.getElementById("familyMembers").value,
    message: document.getElementById("comments").value
};

try{

await fetch("https://script.google.com/macros/s/AKfycbzBUxhlZVfHWo0s6ij4ae5_thxbd7jCH_OQnDkfkt-oxCqpLfzK5hTbhtm_E4aeJyOE/exec",{
method:"POST",
mode:"no-cors",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(data)
});

document.getElementById("enquiryForm").style.display="none";
document.getElementById("successMessage").style.display="flex";

}catch(error){

alert("Submission failed.");

}

});

}