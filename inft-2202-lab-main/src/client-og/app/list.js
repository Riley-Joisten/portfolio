import { ProductService } from './product.service.js';

function appendToUrl(params) {
    const url = new URL(window.location.href);
    const urlParams = new URLSearchParams(url.search);

    // Append new parameters to the existing URL
    Object.keys(params).forEach(key => {
        urlParams.set(key, params[key]);
    });

    // Update the URL in the browser without reloading the page
    window.history.replaceState(null, '', `${url.pathname}?${urlParams.toString()}`);
}

document.addEventListener('DOMContentLoaded', async () => {
    const productList = document.getElementById('product-list');
    const paginationContainer = document.getElementById('pagination');
    const perPageSelect = document.getElementById('perPageSelect');
    const spinner = document.getElementById('spinner');
    const messageContainer = document.getElementById('message');
    const deleteModal = document.getElementById('deleteModal');
    const confirmDeleteBtn = document.getElementById('confirmDelete');
    const itemsDropdown = document.getElementById('itemsDropdown');

    // Only proceed if the necessary elements exist
    if (!productList || !paginationContainer || !perPageSelect || !spinner || !messageContainer || !deleteModal || !confirmDeleteBtn || !itemsDropdown) {
        return;
    }

    const productService = new ProductService('http://localhost:3000');

    let currentPage = 1;
    let perPage = 10;
    let productIdToDelete = null;

    async function loadProducts() {
        try {
            showSpinner();
            const result = await productService.listProducts(currentPage, perPage);
            hideSpinner();
            displayProducts(result.records);
            displayPagination(result.pagination);
            appendToUrl({ page: currentPage, perPage });
            console.log(result);
        } catch (error) {
            hideSpinner();
            showMessage(`Error: ${error.message}`, 'danger');
        }
    }

    function displayProducts(products) {
        productList.innerHTML = '';
        if (products.length === 0) {
            productList.innerHTML = '<h2 class="col-12 text-center">No products available.</p>';
            itemsDropdown.classList.add('d-none');
            return;
        } else {
            itemsDropdown.classList.remove('d-none');
        }
        products.forEach(product => {
            const productCard = createProductCard(product);
            productList.appendChild(productCard);
        });
    }

    function createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'card mb-3 col-md-4';

        // Check if the bannerId matches the required value
        const isOwner = product.owner.bannerId === 1007090772;

        card.innerHTML = `
            <img src="images/no_image.jpeg" class="card-img-top" alt="Product Image">
            <div class="card-body">
                <h5 class="card-title">${product.name}</h5>
                <p class="card-text">Cost: $${product.price}</p>
                <p class="card-text">Stock: ${product.stock}</p>
                <p class="card-text">Description: ${product.description}</p>
                <p class="card-text">Listed By: ${product.owner.name}</p>
                <p class="card-text">Listed At: ${new Date(product.createdAt).toLocaleString()}</p>
                <button class="btn btn-primary"><i class="fas fa-cart-plus"></i> Add to cart</button>
                ${isOwner ? `
                    <button class="btn btn-danger delete-btn" data-id="${product._id}"><i class="fas fa-trash-alt"></i> Delete</button>
                    <button class="btn btn-secondary edit-btn" data-id="${product._id}"><i class="fas fa-edit"></i> Edit</button>
                ` : ''}
            </div>
        `;

        card.querySelector('.delete-btn')?.addEventListener('click', showDeleteModal);
        card.querySelector('.edit-btn')?.addEventListener('click', navigateToEdit);

        return card;
    }

    function displayPagination(pagination) {
        if (pagination.totalPages <= 1) {
            paginationContainer.classList.add('d-none');
        } else {
            paginationContainer.classList.remove('d-none');
            paginationContainer.innerHTML = '';
            const ul = document.createElement('ul');
            ul.className = 'pagination';
            console.log(pagination.currentPage);

            // Previous button
            ul.appendChild(createPaginationItem('Previous', pagination.currentPage > 1, () => changePage(pagination.currentPage - 1)));

            // Page numbers
            for (let i = 1; i <= pagination.totalPages; i++) {
                ul.appendChild(createPaginationItem(i.toString(), true, () => changePage(i), i === pagination.currentPage));
            }

            // Next button
            ul.appendChild(createPaginationItem('Next', pagination.currentPage < pagination.totalPages, () => changePage(pagination.currentPage + 1)));

            paginationContainer.appendChild(ul);
        }
    }

    function createPaginationItem(text, enabled, onClick, active = false) {
        const li = document.createElement('li');
        li.className = `page-item ${active ? 'active' : ''} ${enabled ? '' : 'disabled'}`;
        const a = document.createElement('a');
        a.className = 'page-link';
        a.href = '#';
        a.textContent = text;
        if (enabled) {
            a.addEventListener('click', (e) => {
                e.preventDefault();
                onClick();
            });
        }
        li.appendChild(a);
        return li;
    }

    function changePage(newPage) {
        currentPage = newPage;
        loadProducts();
    }

    function showDeleteModal(event) {
        productIdToDelete = event.target.dataset.id;
        $('#deleteModal').modal('show');
    }

    async function deleteProduct() {
        if (!productIdToDelete) return;

        try {
            showSpinner();
            await productService.deleteProduct(productIdToDelete);
            hideSpinner();
            showMessage('Product deleted successfully', 'success');
            loadProducts();
        } catch (error) {
            hideSpinner();
            showMessage(`Error: ${error.message} Item Not Found`, 'danger');
        } finally {
            $('#deleteModal').modal('hide');
        }
    }

    function navigateToEdit(event) {
        const productId = event.target.dataset.id;
        window.location.href = `add.html?id=${productId}`;
    }

    function showSpinner() {
        spinner.classList.remove('d-none');
        productList.classList.add('d-none');
    }

    function hideSpinner() {
        spinner.classList.add('d-none');
        productList.classList.remove('d-none');
    }

    function showMessage(message, type) {
        messageContainer.textContent = message;
        messageContainer.className = `alert alert-${type}`;
        messageContainer.classList.remove('d-none');
        setTimeout(() => {
            messageContainer.classList.add('d-none');
        }, 3000);
    }

    perPageSelect.addEventListener('change', (event) => {
        perPage = parseInt(event.target.value);
        currentPage = 1;
        loadProducts();
    });

    confirmDeleteBtn.addEventListener('click', deleteProduct);

    // Close modal when clicking outside of it
    window.onclick = function(event) {
        if (event.target == deleteModal) {
            $('#deleteModal').modal('hide');
        }
    }

    // Initial load
    try {
        const urlParams = new URLSearchParams(window.location.search);
        currentPage = parseInt(urlParams.get('page')) || 1;
        perPage = parseInt(urlParams.get('perPage')) || 10;
        loadProducts();
    } catch (error) {
        showMessage(`Error: ${error.message}`, 'danger');
    }
});
