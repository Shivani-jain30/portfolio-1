
const form = document.getElementById('contact');
const msg = document.getElementById('formsg');

form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if(name && email && message) {
        msg.textContent = 'Message sent successfully!';
        msg.style.color = 'green';
        form.reset();
    } else {
        msg.textContent = 'Please fill in all fields.';
        msg.style.color = 'red';
    }
});

