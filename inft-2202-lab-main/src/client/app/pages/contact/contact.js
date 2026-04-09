import tmplContact from './contact.ejs';
import ContactMessage from '../../models/ContactMessage.js';


export default async function renderContact() {
    const data = onInit();
    document.getElementById('app').innerHTML = tmplContact(data);
    onRender();
}

function onInit() {
    // Initialize any necessary data
    if (!localStorage.getItem('messages')) {
        localStorage.setItem('messages', JSON.stringify([]));
    }
    return {};
}

function onRender() {
    // Attach event listeners and any other DOM manipulations
    const formElement = document.getElementById('contact-form');
    formElement.addEventListener('submit', formSubmitHandler);
}

function formSubmitHandler(event) {
    event.preventDefault();

    const message = new ContactMessage({
        name: event.target.name.value,
        phone: event.target.phone.value,
        email: event.target.email.value,
        message: event.target.message.value,
    });

    const store = JSON.parse(localStorage.getItem('messages'));
    store.push(message);
    localStorage.setItem('messages', JSON.stringify(store));

    alert('Your message has been submitted!');
    event.target.reset(); // Clear the form after submission
}
