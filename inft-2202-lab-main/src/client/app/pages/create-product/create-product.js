import tmplCreateProduct from './create-product.ejs';
import { ProductService } from '../../services/product.service.js';
import { validateProductForm } from '../../services/validate.js';
import { router } from '../../../index.js';

export default async function renderCreateProduct(id = null) {
    const data = await onInit(id);
    document.getElementById('app').innerHTML = tmplCreateProduct(data);
    onRender(data);
}

async function onInit(id) {
    const productService = new ProductService();

    if (id) {
        try {
            const product = await productService.getProduct(id);
            return {
                isEditing: true,
                product: product
            };
        } catch (error) {
            console.error('Error fetching product:', error);
            return {
                isEditing: false,
                product: null,
                error: 'Product not found'
            };
        }
    } else {
        return {
            isEditing: false,
            product: null
        };
    }
}

function onRender(data) {
    const productService = new ProductService();
    const form = document.getElementById("productForm");
    const messageContainer = document.getElementById('message');

    if (data.isEditing) {
        setupEditForm(form, data.product, productService);
    } else {
        setupAddForm(form, productService);
    }

    if (data.error) {
        showMessage(data.error, 'danger');
    }
}

function setupAddForm(form, productService) {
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
                await productService.createProduct(product);
                form.reset();
                resetErrorMessages(form);
                showMessage('Product added successfully', 'success');
                setTimeout(() => {
                    router.navigate('/list-animals');
                }, 1000);
            } catch (error) {
                showMessage(`Error: ${error.message} Name already exists`, 'danger');
            }
        }
    });
}

function setupEditForm(form, product, productService) {
    // Pre-fill the form with existing product data
    form.name.value = product.name;
    form.description.value = product.description;
    form.stock.value = product.stock;
    form.cost.value = product.price;

    form.addEventListener('submit', async function(event) {
        event.preventDefault();

        if (validateProductForm(form)) {
            const updatedProduct = {
                _id: product._id,
                name: form.name.value,
                description: form.description.value,
                stock: parseInt(form.stock.value),
                price: parseFloat(form.cost.value),
            };

            try {
                await productService.updateProduct(product._id, updatedProduct);
                showMessage('Product edited successfully', 'success');
                setTimeout(() => {
                    router.navigate('/list-animals');
                }, 1000);
            } catch (error) {
                showMessage(`Error: ${error.message} Name Already Exists`, 'danger');
            }
        }
    });
}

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
