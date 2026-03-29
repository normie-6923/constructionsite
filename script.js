document.addEventListener('DOMContentLoaded', () => {

    // 1. Backend Form Handling
    const form = document.getElementById('whatsappForm');
    const submitBtn = document.getElementById('submitBtn');
    const statusText = document.getElementById('formStatus');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const details = document.getElementById('details').value.trim();

        if (!name || !phone || !details) {
            alert('Please fill out all fields before sending.');
            return;
        }

        // Display loading state
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        statusText.style.display = 'none';

        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, phone, details })
            });

            const result = await response.json();

            if (response.ok) {
                statusText.textContent = "Thank you! Your details have been sent successfully.";
                statusText.style.color = "inherit";
                statusText.style.display = 'block';
                form.reset();
            } else {
                throw new Error(result.message || 'Unknown error');
            }
        } catch (error) {
            console.error(error);
            statusText.textContent = "Oops! Something went wrong. Please try again later.";
            statusText.style.color = "red";
            statusText.style.display = 'block';
        } finally {
            submitBtn.textContent = 'Send Details';
            submitBtn.disabled = false;
        }
    });

    // 2. Scroll Animation Setup
    const faders = document.querySelectorAll('.fade-in');
    
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

});
