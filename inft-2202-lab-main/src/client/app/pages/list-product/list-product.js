import tmplListProducts from './list-product.ejs';
import { ProductService } from '../../services/product.service.js';
import { router } from '../../../index.js';
import noImage from '../../../images/no_image.jpg';

export default async function renderListProducts() {
    const data = await onInit();
    document.getElementById('app').innerHTML = tmplListProducts(data);
    onRender(data);
}

async function onInit() {
    const hash = window.location.hash;
    const searchParams = new URLSearchParams(hash.includes('?') ? hash.split('?')[1] : '');
    const currentPage = parseInt(searchParams.get('page')) || 1;
    const perPage = parseInt(searchParams.get('perPage')) || 10;
    const productService = new ProductService();

    try {
        const result = await productService.listProducts(currentPage, perPage);
        return {
            products: result.records,
            pagination: result.pagination,
            currentPage,
            perPage
        };
    } catch (error) {
        console.error('Error fetching products:', error);
        return {
            products: [],
            pagination: { totalPages: 1, currentPage: 1 },
            currentPage: 1,
            perPage: 10
        };
    }
}

function onRender(data) {
    const productService = new ProductService();
    const productList = document.getElementById('product-list');
    const paginationContainer = document.getElementById('pagination');
    const perPageSelect = document.getElementById('perPageSelect');
    const spinner = document.getElementById('spinner');
    const messageContainer = document.getElementById('message');
    const deleteModal = document.getElementById('deleteModal');
    const confirmDeleteBtn = document.getElementById('confirmDelete');
    const itemsDropdown = document.getElementById('itemsDropdown');
    let productIdToDelete = null;

    displayProducts(data.products);
    displayPagination(data.pagination);
    setupEventListeners();

    function displayProducts(products) {
        productList.innerHTML = '';
        if (products.length === 0) {
            productList.innerHTML = '<h2 class="col-12 text-center">No products available.</h2>';
            itemsDropdown.classList.add('d-none');
        } else {
            itemsDropdown.classList.remove('d-none');
            products.forEach(product => {
                const productCard = createProductCard(product);
                productList.appendChild(productCard);
            });
        }
    }

    function createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'card mb-3 col-md-4';
        const isOwner = product.owner.bannerId === 1007090772;
        
        card.innerHTML = `
            <img src=${noImage} class="card-img-top" alt="Product Image">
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

            ul.appendChild(createPaginationItem('Previous', pagination.currentPage > 1, () => changePage(pagination.currentPage - 1)));

            for (let i = 1; i <= pagination.totalPages; i++) {
                ul.appendChild(createPaginationItem(i.toString(), true, () => changePage(i), i === pagination.currentPage));
            }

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
        data.currentPage = newPage;
        loadProducts();
    }

    async function loadProducts() {
        try {
            showSpinner();
            const result = await productService.listProducts(data.currentPage, data.perPage);
            hideSpinner();
            displayProducts(result.records);
            displayPagination(result.pagination);
            updateURL({ page: data.currentPage, perPage: data.perPage });
        } catch (error) {
            hideSpinner();
            showMessage(`Error: ${error.message}`, 'danger');
        }
    }

    function updateURL(params) {
        const url = new URL(window.location.href);
        const hash = url.hash.split('?')[0];  // Get the route part of the hash
        const searchParams = new URLSearchParams(url.hash.split('?')[1] || '');
        
        Object.keys(params).forEach(key => {
            if (params[key] !== null && params[key] !== undefined) {
                searchParams.set(key, params[key]);
            } else {
                searchParams.delete(key);
            }
        });

        const newHash = searchParams.toString() ? `${hash}?${searchParams.toString()}` : hash;
        window.history.replaceState({}, '', `${url.pathname}${newHash}`);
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
        router.navigate(`/edit-animal/${productId}`);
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

    function setupEventListeners() {
        perPageSelect.addEventListener('change', (event) => {
            data.perPage = parseInt(event.target.value);
            data.currentPage = 1;
            loadProducts();
        });

        confirmDeleteBtn.addEventListener('click', deleteProduct);

        window.onclick = function(event) {
            if (event.target == deleteModal) {
                $('#deleteModal').modal('hide');
            }
        };
    }
}
