import { ProductService } from './product.service.js';
import { validateProductForm } from './validate.js';

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    if (id) {
        setupEditForm(id);
    }
});

async function setupEditForm(_id) {
    const productService = new ProductService('http://localhost:3000');
    
    const heading = document.querySelector('h1');
    heading.textContent = 'Edit Product';
    
    try {
        const product = await productService.getProduct(_id);
        const form = document.getElementById('productForm');
        form.name.value = product.name;
        form.description.value = product.description;
        form.cost.value = product.price;
        form.stock.value = product.stock;
        

        form.addEventListener('submit', function(event) {
            submitEditForm(event, product);
        });
    } catch (error) {
        console.error('Error setting up edit form:', error);
        showMessage(`Error: ${error.message} Item Not Found`, 'danger');
    }
}

async function submitEditForm(event, product) {
     
    const productService = new ProductService('http://localhost:3000');
    event.preventDefault();
    const form = event.target;

    if (validateProductForm(form)) {
        product.description = form.description.value;
        product.price = parseFloat(form.cost.value);
        product.stock = parseInt(form.stock.value);
        product.name = form.name.value;
        

        try {
            await productService.updateProduct(product._id, product);
            showMessage('Product edited successfully', 'success');
            setTimeout(() => {
                window.location.href = 'list.html';
            }, 1000);
        } catch (error) {
            console.error('Error updating product:', error);
            showMessage(`Error: ${error.message} Name Already Exists`, 'danger');
        }
    }
}

function showMessage(message, type) {
    const messageContainer = document.getElementById('message');
    messageContainer.textContent = message;
    messageContainer.className = `alert alert-${type}`;
    messageContainer.classList.remove('d-none');
    setTimeout(() => {
        messageContainer.classList.add('d-none');
    }, 3000);
}
