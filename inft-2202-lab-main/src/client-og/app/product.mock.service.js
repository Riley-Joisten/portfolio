function ProductService() {
    this.products = JSON.parse(localStorage.getItem('products')) || [];
}

ProductService.prototype.listProducts = function() {
    return this.products;
};

ProductService.prototype.findProduct = function(name) {
    return this.products.find(product => product.name === name);
};

ProductService.prototype.addProduct = function(product) {
    this.products.push(product);
    localStorage.setItem('products', JSON.stringify(this.products));
};

ProductService.prototype.editProduct = function(name, updatedProduct) {
    const index = this.products.findIndex(product => product.name === name);
    if (index !== -1) {
        this.products[index] = updatedProduct;
        localStorage.setItem('products', JSON.stringify(this.products));
    }
};

ProductService.prototype.deleteProduct = function(name) {
    this.products = this.products.filter(product => product.name !== name);
    localStorage.setItem('products', JSON.stringify(this.products));
};
