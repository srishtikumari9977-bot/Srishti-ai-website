// Form submission handler
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission

    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Simple validation (basic check)
    if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
    }

    // Simulate form submission (in a real app, send to server)
    const responseDiv = document.getElementById('form-response');
    responseDiv.style.display = 'block';
    responseDiv.style.color = 'green';
    responseDiv.textContent = 'Thank you for your message! We\'ll get back to you soon.';

    // Clear form
    document.getElementById('contact-form').reset();
});
