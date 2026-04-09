export default class ContactMessage {
    constructor({ name, phone, email, message }) {
        this.name = name;
        this.phone = phone;
        this.email = email;
        this.message = message;
        this.createdAt = new Date().toISOString(); // Automatically sets the creation date
    }

    toString() {
        return `Name: ${this.name}, Phone: ${this.phone}, Email: ${this.email}, Message: ${this.message}, Created At: ${this.createdAt}`;
    }
}
