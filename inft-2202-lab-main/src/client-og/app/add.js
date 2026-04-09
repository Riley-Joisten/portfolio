import { ProductService } from './product.service.js';
import { validateProductForm } from './validate.js';

document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("productForm");
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    const productService = new ProductService('http://localhost:3000');

    if (id) {
        return; // Functionality will be handled in edit.js
    }

    form.addEventListener("submit", async function(event) {
        event.preventDefault();

        if (validateProductForm(form)) {
            const product = {
                name: form.name.value,
                description: form.description.value,
                stock: parseInt(form.stock.value),
                price: parseFloat(form.cost.value),
            };

            try {
                console.log(product);
                await productService.createProduct(product);
                form.reset();
                resetErrorMessages(form);
                showMessage('Product added successfully', 'success');
                setTimeout(() => {
                    window.location.href = 'list.html';
                }, 1000);
            } catch (error) {
                showMessage(`Error: ${error.message} Name already exists`, 'danger');
                
            }
        }
    });

    function resetErrorMessages(form) {
        const errorMessages = form.querySelectorAll('.text-danger');
        errorMessages.forEach((errorMessage) => {
            errorMessage.classList.add('d-none');
        });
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
});
