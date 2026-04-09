function Product(name, cost, stock, description) {
    this.name = name;
    this.cost = cost;
    this.stock = stock;
    this.description = description;
}

Product.prototype.toString = function() {
    return `Product Name: ${this.name}, Cost: $${this.cost}, Stock: ${this.stock}, Description: ${this.description}`;
};
