export default class Product {
    constructor({ name, cost, stock, description }) {
        this.name = name;
        this.cost = parseFloat(cost).toFixed(2); // Ensures cost is a float with two decimal places
        this.stock = parseInt(stock, 10); // Converts stock to an integer
        this.description = description;
        this.createdAt = new Date().toISOString(); // Automatically sets the creation date
    }

    toString() {
        return `Product Name: ${this.name}, Cost: $${this.cost}, Stock: ${this.stock}, Description: ${this.description}, Created At: ${this.createdAt}`;
    }
}
