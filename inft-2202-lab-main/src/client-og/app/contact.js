document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    console.log('Name:', name);
    console.log('Phone:', phone);
    console.log('Email:', email);
    console.log('Message:', message);

    if (name && phone && email && message) {
        localStorage.setItem('contactMessage', JSON.stringify({ name, phone, email, message }));
        alert('Message saved!');
    } else {
        alert('Please fill in all fields.');
    }
});
